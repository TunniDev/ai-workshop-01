import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

import { prisma } from "../../../../lib/prisma";
import { getClientIp, rateLimit } from "../../../../lib/rate-limit";
import { isJsonPayloadTooLarge } from "../../../../lib/request";
import { createSession, setSessionCookie } from "../../../../lib/session";
import { loginSchema } from "../../../../lib/validations/auth";

export const runtime = "nodejs";

const DUMMY_PASSWORD_HASH =
  "$2b$12$sUJJrqLeUzO6.I12DFXsSe3Sr/cFRX1tYP4SMZFWbWqY37v/ARbZG";

export async function POST(request: Request) {
  try {
    if (isJsonPayloadTooLarge(request)) {
      return NextResponse.json({ error: "Request too large" }, { status: 413 });
    }

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid input",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const email = parsed.data.email.toLowerCase();
    const clientIp = getClientIp(request);
    const limit = rateLimit({
      key: `login:${clientIp}:${email}`,
      maxRequests: 5,
      windowMs: 15 * 60 * 1000,
    });

    if (!limit.success) {
      return NextResponse.json(
        { error: "Too many login attempts" },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfter) },
        },
      );
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
      },
    });

    const isPasswordValid = await bcrypt.compare(
      parsed.data.password,
      user?.password ?? DUMMY_PASSWORD_HASH,
    );

    if (!user || !isPasswordValid) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 },
      );
    }

    const session = await createSession(user.id);
    const response = NextResponse.json({
      message: "Login success",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });

    setSessionCookie(response, session.token, session.expiresAt);

    return response;
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    console.error("Login error:", error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
