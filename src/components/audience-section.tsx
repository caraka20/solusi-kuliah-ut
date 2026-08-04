import { SectionHeading } from "@/components/section-heading";

const audiences = [
  ["Kuliah sambil kerja", "Butuh alur pendampingan yang rapi agar jadwal kuliah tetap lebih terkendali."],
  ["Mengambil banyak mata kuliah", "Ingin memantau progres satu semester tanpa kehilangan jejak sesi dan deadline."],
  ["Sedang mengejar perbaikan nilai", "Membutuhkan review dan kesempatan revisi selama batas pengumpulan masih tersedia."],
  ["Sedang menyusun KARIL atau Metopen", "Perlu bantuan menata topik, struktur, referensi, dan catatan revisi secara bertahap."]
];

export function AudienceSection() {
  return (
    <section id="manfaat" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Cocok untuk siapa" title="Dirancang untuk ritme kuliah mahasiswa UT." description="Pilih layanan sesuai kondisi dan kebutuhanmu, bukan sekadar mengikuti paket yang paling besar." align="center" />
        <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map(([title, body], index) => (
            <article key={title} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-lg font-black text-teal-700">{index + 1}</div>
              <h3 className="mt-5 text-xl font-black leading-7 text-slate-950">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
