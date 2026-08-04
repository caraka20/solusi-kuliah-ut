import { createWhatsAppUrl } from "@/lib/whatsapp";

type ArticleCTAProps = {
  articleTitle: string;
  courseName: string;
  courseCode: string;
  activityLabel: string;
};

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.45L3.5 20.5l1.4-4.25A8.5 8.5 0 1 1 20.5 11.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      <path
        d="M8.2 7.7c.25-.35.55-.35.8-.35h.45c.2 0 .4.05.55.45l.75 1.8c.1.3.05.5-.1.7l-.55.7c-.15.2-.1.4.05.65.45.75 1.05 1.4 1.8 1.9.65.45 1.2.7 1.55.85.25.1.45.05.6-.15l.85-1c.2-.25.45-.25.7-.15l1.65.8c.3.15.5.25.55.45.05.2.05 1.1-.45 1.65-.45.55-1.25 1-2.15 1.05-1.15.05-2.55-.4-4.15-1.45-2.1-1.4-3.45-3.45-3.85-4.05-.4-.6-1.05-1.9-1.05-3.1 0-1.15.6-1.75 1-2.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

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

  const href = createWhatsAppUrl({
    intro: `Halo Admin Solusi Kuliah UT, saya ingin memesan pembahasan lanjutan artikel "${articleTitle}".`,
    service,
    omitEmptyFields: true,
  });

  return (
    <aside className="not-prose mt-6 overflow-hidden rounded-[2rem] border border-emerald-200 bg-[linear-gradient(135deg,#ecfdf5_0%,#ffffff_100%)] p-6 shadow-sm sm:p-8">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-700">
        Pembahasan lanjutan
      </p>

      <h2 className="mt-3 text-2xl font-black leading-tight tracking-[-0.03em] text-slate-950">
        Butuh jawaban untuk pertanyaan berikutnya?
      </h2>

      <p className="mt-4 max-w-2xl leading-7 text-slate-600">
        Pesan pembahasan yang lebih lengkap, terstruktur, dan
        disesuaikan dengan instruksi mata kuliah serta deadline.
      </p>

      <div className="mt-5 rounded-2xl border border-white bg-white/80 p-4 shadow-sm">
        <p className="font-black leading-6 text-slate-950">
          {articleTitle}
        </p>

        <p className="mt-1 text-sm font-semibold text-slate-500">
          {service}
        </p>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-4 text-center font-black text-white shadow-sm transition hover:bg-emerald-700 sm:w-auto"
      >
        <WhatsAppIcon />
        <span>Pesan via WhatsApp</span>
      </a>
    </aside>
  );
}