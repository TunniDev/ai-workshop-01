import { redirect } from "next/navigation";

import { getCurrentUser } from "../../lib/session";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-gray-600">
          Welcome back, {user.name}. You are signed in as {user.email}.
        </p>
      </div>
    </main>
  );
}
