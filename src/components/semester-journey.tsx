import { SectionHeading } from "@/components/section-heading";

const stages = [
  ["Awal semester", "Kebutuhan, mata kuliah, bahan, dan jadwal dipetakan lebih dulu."],
  ["Sesi Tuton berjalan", "Progres diskusi dan jadwal penting direkap agar mudah dicek."],
  ["Periode tugas", "Struktur, bahan, dan catatan pengerjaan ditinjau sesuai instruksi."],
  ["Evaluasi dan revisi", "Revisi dilakukan sesuai ketentuan selama deadline masih tersedia."]
];

export function SemesterJourney() {
  return (
    <section id="alur" className="bg-slate-950 py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Alur pendampingan" title="Dari awal semester sampai tahap evaluasi." description="Proses dibuat bertahap agar progres lebih mudah dipantau dan konsultasi tidak hanya terjadi saat deadline sudah tinggal kenangan." tone="dark" />
        <div className="mt-10 grid auto-rows-fr gap-5 md:grid-cols-4">
          {stages.map(([title, body], index) => (
            <article key={title} className="relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-4xl font-black text-amber-300">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
