import { MessageCircle } from "lucide-react";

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
    <aside className="mt-6 rounded-3xl bg-navy px-6 py-9 text-white sm:px-12 sm:py-12">
      <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.03em]">
        Masih ada soal berikutnya?
      </h2>
      <p className="mt-3 max-w-[60ch] leading-7 text-brand-50/90">
        Kamu dapat melanjutkan pembahasan sesuai soal, mata kuliah, dan
        instruksi Tuton yang sedang dikerjakan.
      </p>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-sun px-6 font-bold text-slate-950 transition-colors hover:bg-white sm:w-auto"
      >
        <MessageCircle aria-hidden="true" className="h-5 w-5" />
        Lanjutkan via WhatsApp
      </a>
    </aside>
  );
}
