"use client";

import { useState } from "react";

import { SecurePdfViewer } from "@/components/secure-pdf-viewer";

const documents = [
  {
    id: "tuton",
    title: "Contoh Tuton",
    file: "/api/contoh-hasil/tuton/tuton-manajemen-01",
  },
  {
    id: "karil",
    title: "Contoh KARIL",
    file: "/api/contoh-hasil/karil/karil-manajemen-01",
  },
  {
    id: "metopen",
    title: "Contoh Metode Penelitian",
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
      <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {documents.map((document) => {
          const isActive =
            active.id === document.id;

          return (
            <button
              key={document.id}
              type="button"
              onClick={() =>
                setActive(document)
              }
              className={[
                "shrink-0 rounded-full border px-5 py-3 text-sm font-bold transition",
                isActive
                  ? "border-brand-700 bg-brand-700 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-700",
              ].join(" ")}
            >
              {document.title}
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