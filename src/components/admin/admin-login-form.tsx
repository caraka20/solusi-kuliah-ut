"use client";

import {
  type FormEvent,
  useState,
} from "react";

import {
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  LogIn,
  UserRound,
} from "lucide-react";

import {
  useRouter,
} from "next/navigation";

import {
  showAdminError,
  showAdminSuccess,
} from "@/lib/admin-alert";

type LoginResponse = {
  ok?:
    boolean;

  message?:
    string;
};

export function AdminLoginForm() {
  const router =
    useRouter();

  const [
    username,
    setUsername,
  ] =
    useState("");

  const [
    password,
    setPassword,
  ] =
    useState("");

  const [
    showPassword,
    setShowPassword,
  ] =
    useState(
      false,
    );

  const [
    submitting,
    setSubmitting,
  ] =
    useState(
      false,
    );

  async function handleSubmit(
    event:
      FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (
      !username.trim() ||
      !password
    ) {
      await showAdminError(
        "Data belum lengkap",
        "Username dan password wajib diisi.",
      );

      return;
    }

    setSubmitting(
      true,
    );

    try {
      const response =
        await fetch(
          "/api/admin/login",
          {
            method:
              "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body:
              JSON.stringify({
                username:
                  username.trim(),

                password,
              }),
          },
        );

      const result =
        (await response.json()) as
          LoginResponse;

      if (
        !response.ok ||
        !result.ok
      ) {
        await showAdminError(
          "Login gagal",
          result.message ??
            "Username atau password tidak benar.",
        );

        return;
      }

      await showAdminSuccess(
        "Login berhasil",
        "Selamat datang kembali.",
      );

      router.replace(
        "/admin",
      );

      router.refresh();
    } catch {
      await showAdminError(
        "Server tidak dapat dihubungi",
        "Periksa koneksi atau coba beberapa saat lagi.",
      );
    } finally {
      setSubmitting(
        false,
      );
    }
  }

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="mt-8 space-y-5"
    >
      <div>
        <label
          htmlFor="admin-username"
          className="text-sm font-extrabold text-slate-700"
        >
          Username
        </label>

        <div className="mt-2 flex items-center rounded-2xl border border-slate-200 bg-white px-4 transition focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-100">
          <UserRound className="h-5 w-5 shrink-0 text-slate-400" />

          <input
            id="admin-username"
            name="username"
            type="text"
            autoComplete="username"
            value={
              username
            }
            onChange={(
              event,
            ) =>
              setUsername(
                event.target.value,
              )
            }
            className="min-h-14 w-full border-0 bg-transparent px-3 text-slate-950 outline-none"
            placeholder="Masukkan username"
            required
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="text-sm font-extrabold text-slate-700"
        >
          Password
        </label>

        <div className="mt-2 flex items-center rounded-2xl border border-slate-200 bg-white px-4 transition focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-100">
          <LockKeyhole className="h-5 w-5 shrink-0 text-slate-400" />

          <input
            id="admin-password"
            name="password"
            type={
              showPassword
                ? "text"
                : "password"
            }
            autoComplete="current-password"
            value={
              password
            }
            onChange={(
              event,
            ) =>
              setPassword(
                event.target.value,
              )
            }
            className="min-h-14 w-full border-0 bg-transparent px-3 text-slate-950 outline-none"
            placeholder="Masukkan password"
            required
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                (
                  currentValue,
                ) =>
                  !currentValue,
              )
            }
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-950"
            aria-label={
              showPassword
                ? "Sembunyikan password"
                : "Tampilkan password"
            }
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={
          submitting
        }
        className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-brand-700 px-5 py-3 font-black text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <LoaderCircle className="h-5 w-5 animate-spin" />
        ) : (
          <LogIn className="h-5 w-5" />
        )}

        <span>
          {submitting
            ? "Memeriksa..."
            : "Masuk ke Admin"}
        </span>
      </button>
    </form>
  );
}