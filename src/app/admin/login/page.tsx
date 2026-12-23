import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";

import {
  AdminLoginForm,
} from "@/components/admin/admin-login-form";

import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Login",
};

export const dynamic =
  "force-dynamic";

export default async function AdminLoginPage() {
  const cookieStore =
    await cookies();

  const session =
    verifyAdminSessionToken(
      cookieStore.get(
        ADMIN_SESSION_COOKIE,
      )?.value,
    );

  if (session) {
    redirect("/admin");
  }

  return (
    <main className="min-h-[calc(100vh-8rem)] bg-slate-950 px-4 py-12">
      <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-md items-center">
        <section className="w-full rounded-[2rem] border border-white/10 bg-white p-6 shadow-2xl sm:p-8">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <ShieldCheck className="h-7 w-7" />
          </div>

          <p className="mt-6 text-xs font-black uppercase tracking-[0.16em] text-brand-700">
            Solusi Kuliah UT
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-[-0.04em] text-slate-950">
            Login Admin
          </h1>

          <p className="mt-3 leading-7 text-slate-600">
            Masuk untuk mengelola dan
            menerbitkan artikel MDX.
          </p>

          <AdminLoginForm />
        </section>
      </div>
    </main>
  );
}