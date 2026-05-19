import { redirect } from "next/navigation";

import { getCurrentUser } from "../../lib/session";
import { LogoutButton } from "./LogoutButton";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#f7f8f5] px-5 py-8 text-slate-950 sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 pb-5">
          <div>
            <p className="text-sm font-semibold text-emerald-700">
              Auth Workshop
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              Dashboard
            </h1>
          </div>
        </header>

        <section className="grid flex-1 items-center gap-6 py-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-8">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-emerald-700">
                Signed in
              </p>
              <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Welcome back, {user.name}.
              </h2>
              <p className="text-base leading-7 text-slate-600">
                Your account session is active and ready to use.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                  Status
                </p>
                <p className="mt-3 text-sm font-semibold text-emerald-700">
                  Active
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                  Session
                </p>
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  Protected
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                  Runtime
                </p>
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  Node.js
                </p>
              </div>
            </div>
          </div>

          <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-5">
              <div>
                <p className="text-sm font-medium text-emerald-700">
                  Account
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">
                  {user.name}
                </h3>
                <p className="mt-1 break-all text-sm text-slate-600">
                  {user.email}
                </p>
              </div>

              <div className="rounded-md bg-[#f7f8f5] p-4">
                <p className="text-sm font-medium text-slate-900">
                  Session secured
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Signing out will clear this browser session.
                </p>
              </div>

              <LogoutButton />
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
