import { getKarilResults } from "@/lib/karil-results";

import { KarilSubmissionStatus } from "./KarilSubmissionStatus";

export async function KarilResultsSection() {
  const entries = await getKarilResults();

  if (entries.length === 0) {
    return null;
  }

  return (
    <section
      id="hasil-karil"
      className="overflow-hidden bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-teal-700">
            Hasil akhir KARIL
          </p>

          <h2 className="text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">
            Bukti penyelesaian Artikel Ilmiah
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            Lihat status pengumpulan, hasil pemeriksaan
            similarity, serta detail dokumen Artikel Ilmiah.
          </p>
        </div>

        <div className="space-y-20 md:space-y-28">
          {entries.map((entry) => (
            <KarilSubmissionStatus
              key={entry.id}
              entry={entry}
            />
          ))}
        </div>
      </div>
    </section>
  );
}