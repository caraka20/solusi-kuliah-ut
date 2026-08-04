import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/data/site";

const points = [
  ["Tim alumni UT", "Memahami ritme Tuton, KARIL, Metode Penelitian, dan pola kebutuhan mahasiswa UT."],
  ["Proses terkoordinasi", "Pesanan, progres, bahan, dan revisi dikomunikasikan melalui satu jalur WhatsApp."],
  ["Bukti yang bisa dicek", "Bukti nilai, revisi, hasil akhir, dan testimoni ditampilkan setelah identitas disamarkan."],
  ["Buka setiap hari", siteConfig.hours],
  ["Privasi dijaga", "Dokumen dan percakapan tidak dipublikasikan tanpa izin."],
  ["Harga dikonsultasikan", "Harga final menyesuaikan jumlah mata kuliah, kesulitan, bahan, dan deadline."]
];

export function WhyUs() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Kenapa memilih kami" title="Pengalaman, bukti, dan proses yang jelas." description={`Solusi Kuliah UT telah melayani sejak ${siteConfig.since} dan didukung tim alumni UT.`} />
        <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {points.map(([title, body], index) => (
            <article key={title} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 font-black text-teal-700">{String(index + 1).padStart(2, "0")}</div>
              <h3 className="mt-5 text-xl font-black leading-7 text-slate-950">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
