import {
  cookies,
} from "next/headers";

import {
  redirect,
} from "next/navigation";

import {
  FileCode2,
  ShieldCheck,
} from "lucide-react";

import {
  AdminLogoutButton,
} from "@/components/admin/admin-logout-button";

import {
  MdxPublisher,
} from "@/components/admin/mdx-publisher";

import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

export const dynamic =
  "force-dynamic";

export default async function AdminPage() {
  const cookieStore =
    await cookies();

  const session =
    verifyAdminSessionToken(
      cookieStore.get(
        ADMIN_SESSION_COOKIE,
      )?.value,
    );

  if (!session) {
    redirect(
      "/admin/login",
    );
  }

  return (
    <main className="min-h-[calc(100vh-8rem)] bg-slate-100 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-5 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-teal-700">
              <ShieldCheck className="h-5 w-5" />

              <span className="text-xs font-black uppercase tracking-[0.14em]">
                Admin terverifikasi
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-black tracking-[-0.04em] text-slate-950">
              Dashboard Artikel
            </h1>

            <p className="mt-2 text-slate-600">
              Login sebagai{" "}
              <strong>
                {
                  session.username
                }
              </strong>
              .
            </p>
          </div>

          <AdminLogoutButton />
        </header>

        <section className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-700">
              <FileCode2 className="h-6 w-6" />
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-950">
                Penerbit MDX
              </h2>

              <p className="mt-2 max-w-3xl leading-7 text-slate-600">
                Tempel hasil ChatGPT,
                validasi struktur artikel,
                lalu publikasikan langsung
                ke GitHub. File disimpan
                berdasarkan periode dan
                kode aktivitas.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <MdxPublisher />
          </div>
        </section>
      </div>
    </main>
  );
}