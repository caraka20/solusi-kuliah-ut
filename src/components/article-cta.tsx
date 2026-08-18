import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import {
  createWhatsAppUrl,
} from "@/lib/whatsapp";

type ArticleCTAProps = {
  articleTitle: string;
  courseName: string;
  courseCode: string;
  activityLabel: string;
};

export function ArticleCTA({
  articleTitle,
  courseName,
  courseCode,
  activityLabel,
}: ArticleCTAProps) {
  const service = [
    courseName,
    courseCode,
    activityLabel,
  ]
    .filter(Boolean)
    .join(" · ");

  const href =
    createWhatsAppUrl({
      intro:
        `Halo Admin Solusi Kuliah UT, saya ingin melanjutkan pembahasan untuk artikel "${articleTitle}".`,

      service,

      omitEmptyFields:
        true,
    });

  return (
    <aside className="not-prose mt-6 overflow-hidden rounded-[1.75rem] border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 shadow-sm">
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-emerald-700">
          <MessageCircle className="h-4 w-4" />
          Pembahasan lanjutan
        </div>

        <h2 className="mt-4 max-w-2xl text-2xl font-black leading-tight tracking-[-0.035em] text-slate-950 sm:text-3xl">
          Masih ada soal berikutnya?
        </h2>

        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          Kamu dapat melanjutkan pembahasan sesuai soal,
          mata kuliah, dan instruksi Tuton yang sedang
          dikerjakan.
        </p>

        <div className="mt-5 grid gap-2 text-sm font-semibold text-slate-700 sm:grid-cols-3">
          <div className="flex items-center gap-2 rounded-xl bg-white/80 px-3 py-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            Sesuai soal
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white/80 px-3 py-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            Lebih terstruktur
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white/80 px-3 py-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            Disesuaikan Tuton
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-emerald-100 bg-white p-4">
          <p className="text-sm font-black leading-6 text-slate-950">
            {articleTitle}
          </p>

          <p className="mt-1 text-xs font-semibold leading-5 text-slate-500">
            {service}
          </p>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-4 text-center font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md sm:w-auto"
        >
          Lanjutkan via WhatsApp
          <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </aside>
  );
}