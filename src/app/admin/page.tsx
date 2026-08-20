import {
  cookies,
} from "next/headers";

import {
  redirect,
} from "next/navigation";

import {
  Database,
  GraduationCap,
  Images,
  ShieldCheck,
} from "lucide-react";

import {
  AdminLogoutButton,
} from "@/components/admin/admin-logout-button";

import {
  TestimonialManager,
} from "@/components/admin/testimonial-manager";

import {
  UasResultManager,
} from "@/components/admin/uas-result-manager";

import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

export const dynamic =
  "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies();

  const session = verifyAdminSessionToken(
    cookieStore.get(
      ADMIN_SESSION_COOKIE,
    )?.value,
  );

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-5 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-teal-700">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-black uppercase tracking-[0.14em]">Admin terverifikasi</span>
            </div>

            <h1 className="mt-3 text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl">
              Dashboard Bukti & Testimoni
            </h1>

            <p className="mt-2 text-slate-600">
              Login sebagai <strong>{session.username}</strong>.
            </p>
          </div>

          <AdminLogoutButton />
        </header>

        <section className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700">
              <Images className="h-6 w-6" />
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-950">Testimoni Chat</h2>
              <p className="mt-2 max-w-3xl leading-7 text-slate-600">
                Upload satu atau banyak screenshot chat sekaligus. Gambar dioptimalkan dan langsung disimpan ke database.
              </p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700">
                <Database className="h-4 w-4" />
                Tanpa redeploy
              </div>
            </div>
          </div>

          <div className="mt-8">
            <TestimonialManager />
          </div>
        </section>

        <section className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-700">
              <GraduationCap className="h-6 w-6" />
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-950">Hasil Nilai UAS</h2>
              <p className="mt-2 max-w-3xl leading-7 text-slate-600">
                Upload screenshot hasil UAS. Data masuk ke SQLite yang sama dan langsung tampil pada tab Nilai UAS di bagian bukti hasil.
              </p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700">
                <Database className="h-4 w-4" />
                Langsung tampil tanpa redeploy
              </div>
            </div>
          </div>

          <div className="mt-8">
            <UasResultManager />
          </div>
        </section>
      </div>
    </main>
  );
}
