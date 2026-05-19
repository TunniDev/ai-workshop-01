"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogout() {
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        setError("Unable to sign out. Please try again.");
        return;
      }

      router.push("/login");
      router.refresh();
    } catch {
      setError("Unable to sign out. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      {error ? (
        <div
          className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
          role="alert"
        >
          {error}
        </div>
      ) : null}

      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoading}
        className="flex h-11 w-full items-center justify-center rounded-md bg-[#10231f] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#17352f] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
      >
        {isLoading ? "Signing out..." : "Sign out"}
      </button>
    </div>
  );
}
