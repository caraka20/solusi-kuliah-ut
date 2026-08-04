import { createWhatsAppUrl } from "@/lib/whatsapp";

export function ArticleCTA({ service = "Diskusi Tuton" }: { service?: string }) {
  const href = createWhatsAppUrl({ service, source: "ARTIKEL-MDX" });
  return (
    <aside className="my-8 rounded-3xl border border-teal-200 bg-teal-50 p-6 not-prose">
      <p className="text-sm font-extrabold uppercase tracking-wider text-teal-700">Butuh pendampingan lanjutan?</p>
      <h3 className="mt-2 text-xl font-black text-slate-950">Konsultasikan mata kuliah dan deadline melalui WhatsApp.</h3>
      <p className="mt-3 leading-7 text-slate-600">Artikel menampilkan panduan, konsep, dan cuplikan pembahasan. Hasil tetap perlu dipahami dan disesuaikan oleh mahasiswa.</p>
      <a href={href} target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-2xl bg-emerald-600 px-5 py-3 font-extrabold text-white">Chat WhatsApp</a>
    </aside>
  );
}
