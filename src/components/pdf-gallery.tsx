"use client";

import { useState } from "react";

import { SecurePdfViewer } from "@/components/secure-pdf-viewer";

const documents = [
  {
    id: "tuton",
    title: "Contoh Tuton",
    tab: "Tuton",
    file: "/api/contoh-hasil/tuton/tuton-manajemen-01",
  },
  {
    id: "karil",
    title: "Contoh KARIL",
    tab: "KARIL",
    file: "/api/contoh-hasil/karil/karil-manajemen-01",
  },
  {
    id: "metopen",
    title: "Contoh Metode Penelitian",
    tab: "Metode Penelitian",
    file: "/api/contoh-hasil/metopen/metopen-manajemen-01",
  },
] as const;

type DocumentItem =
  (typeof documents)[number];

export function PdfGallery() {
  /*
   * KARIL dijadikan default karena PDF KARIL
   * yang saat ini sudah tersedia.
   */
  const [active, setActive] =
    useState<DocumentItem>(documents[1]);

  return (
    <div className="min-w-0">
      <div className="mb-8 flex gap-6 border-b border-slate-300 sm:gap-9">
        {documents.map((document) => {
          const isActive =
            active.id === document.id;

          return (
            <button
              key={document.id}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                setActive(document)
              }
              className={[
                "-mb-px min-h-12 cursor-pointer border-b-2 text-[15px] font-bold transition-colors sm:text-base",
                isActive
                  ? "border-navy text-navy"
                  : "border-transparent text-slate-600 hover:text-navy",
              ].join(" ")}
            >
              {document.tab}
            </button>
          );
        })}
      </div>

      <SecurePdfViewer
        key={active.id}
        file={active.file}
        title={active.title}
      />

      <p className="mt-4 text-sm leading-6 text-slate-500">
        Cuplikan dilindungi watermark dan ditampilkan
        hanya sebagai gambaran kualitas serta struktur
        dokumen.
      </p>
    </div>
  );
}