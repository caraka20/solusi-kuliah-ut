import { SectionHeading } from "@/components/section-heading";

const steps = [
  ["Pilih layanan", "Tentukan Tuton, KARIL, Metode Penelitian, atau paket satuan."],
  ["Kirim detail", "Sertakan program studi, semester, bahan, dan deadline melalui WhatsApp."],
  ["Terima estimasi", "Admin memeriksa kelengkapan, kapasitas, harga, dan jadwal."],
  ["Mulai pendampingan", "Progres dan revisi berjalan sesuai kesepakatan awal."]
];

export function HowToOrder() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Cara pesan" title="Empat langkah sederhana untuk mulai konsultasi." description="Kirim kebutuhanmu melalui WhatsApp, lalu admin membantu memeriksa paket dan jadwal yang paling sesuai." />
        <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, body], index) => (
            <article key={title} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-4xl font-black text-teal-700">{index + 1}</p>
              <h3 className="mt-5 text-xl font-black text-slate-950">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
