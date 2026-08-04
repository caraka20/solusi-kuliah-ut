"use client";

import { useState } from "react";
import {
  LoaderCircle,
  LogOut,
} from "lucide-react";
import { useRouter } from "next/navigation";

export function AdminLogoutButton() {
  const router = useRouter();

  const [
    submitting,
    setSubmitting,
  ] = useState(false);

  async function handleLogout() {
    setSubmitting(true);

    try {
      await fetch(
        "/api/admin/logout",
        {
          method: "POST",
        },
      );

      router.replace(
        "/admin/login",
      );

      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={submitting}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {submitting ? (
        <LoaderCircle className="h-4 w-4 animate-spin" />
      ) : (
        <LogOut className="h-4 w-4" />
      )}

      <span>
        {submitting
          ? "Keluar..."
          : "Logout"}
      </span>
    </button>
  );
}