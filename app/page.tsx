import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Next Prisma Auth Demo
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Register a new account or sign in with an existing one.
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            href="/register"
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white"
          >
            Register
          </Link>
          <Link
            href="/login"
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium"
          >
            Login
          </Link>
        </div>
      </div>
    </main>
  );
}
