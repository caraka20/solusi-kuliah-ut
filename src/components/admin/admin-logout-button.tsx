"use client";

import {
  useState,
} from "react";

import {
  LoaderCircle,
  LogOut,
} from "lucide-react";

import {
  useRouter,
} from "next/navigation";

import {
  closeAdminAlert,
  confirmAdmin,
  showAdminError,
  showAdminLoading,
  showAdminSuccess,
} from "@/lib/admin-alert";

export function AdminLogoutButton() {
  const router =
    useRouter();

  const [
    submitting,
    setSubmitting,
  ] =
    useState(
      false,
    );

  async function handleLogout() {
    const confirmed =
      await confirmAdmin({
        title:
          "Keluar dari dashboard?",

        text:
          "Sesi admin akan diakhiri. Kamu perlu login kembali untuk mengakses dashboard.",

        confirmText:
          "Ya, logout",

        cancelText:
          "Tetap di sini",

        icon:
          "question",

        destructive:
          true,
      });

    if (
      !confirmed
    ) {
      return;
    }

    setSubmitting(
      true,
    );

    try {
      showAdminLoading(
        "Mengakhiri sesi",
        "Tunggu sebentar...",
      );

      const response =
        await fetch(
          "/api/admin/logout",
          {
            method:
              "POST",
          },
        );

      closeAdminAlert();

      if (
        !response.ok
      ) {
        throw new Error(
          "Server gagal mengakhiri sesi admin.",
        );
      }

      await showAdminSuccess(
        "Logout berhasil",
        "Sesi admin telah diakhiri.",
      );

      router.replace(
        "/admin/login",
      );

      router.refresh();
    } catch (
      error
    ) {
      closeAdminAlert();

      await showAdminError(
        "Logout gagal",
        error instanceof
          Error
          ? error.message
          : "Tidak dapat mengakhiri sesi admin.",
      );
    } finally {
      setSubmitting(
        false,
      );
    }
  }

  return (
    <button
      type="button"
      onClick={() =>
        void handleLogout()
      }
      disabled={
        submitting
      }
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