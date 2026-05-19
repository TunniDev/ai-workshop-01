"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Unable to register. Please try again.");
        return;
      }

      router.push("/login");
    } catch {
      setError("Unable to register. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-slate-950">
      <div className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 lg:grid-cols-[1fr_480px]">
        <section className="hidden flex-col justify-between border-r border-slate-200 bg-[#10231f] px-10 py-10 text-white lg:flex">
          <Link href="/" className="text-sm font-semibold tracking-wide">
            Auth Workshop
          </Link>

          <div className="max-w-lg space-y-5">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-emerald-200">
              Start here
            </p>
            <h1 className="text-4xl font-semibold leading-tight">
              Create your workshop account.
            </h1>
            <p className="text-base leading-7 text-emerald-50/80">
              A clean baseline for email and password authentication.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-sm text-emerald-50/80">
            <div className="border-t border-emerald-200/25 pt-4">
              Zod
            </div>
            <div className="border-t border-emerald-200/25 pt-4">
              bcrypt
            </div>
            <div className="border-t border-emerald-200/25 pt-4">
              Prisma
            </div>
          </div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <Link href="/" className="text-sm font-semibold text-slate-900">
                Auth Workshop
              </Link>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="space-y-2">
                <p className="text-sm font-medium text-emerald-700">
                  Register
                </p>
                <h2 className="text-2xl font-semibold tracking-tight">
                  Create an account
                </h2>
                <p className="text-sm leading-6 text-slate-600">
                  Set up access with your name, email, and password.
                </p>
              </div>

              <form
                className="mt-8 space-y-5"
                method="post"
                onSubmit={handleSubmit}
              >
                <div className="space-y-2">
                  <label
                    className="block text-sm font-medium text-slate-800"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    disabled={isLoading}
                    className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-50"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label
                    className="block text-sm font-medium text-slate-800"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    disabled={isLoading}
                    className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-50"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label
                    className="block text-sm font-medium text-slate-800"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    disabled={isLoading}
                    className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-50"
                    minLength={8}
                    required
                  />
                </div>

                {error ? (
                  <div
                    className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                    role="alert"
                  >
                    {error}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex h-11 w-full items-center justify-center rounded-md bg-[#10231f] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#17352f] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isLoading ? "Creating account..." : "Create account"}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-600">
                Already registered?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-emerald-700 hover:text-emerald-900"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
