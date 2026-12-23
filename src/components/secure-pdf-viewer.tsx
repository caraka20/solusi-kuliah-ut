"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

type Props = {
  file: string;
  title: string;
};

function WatermarkLayer() {
  const positions = [
    "14%",
    "32%",
    "50%",
    "68%",
    "86%",
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
    >
      {positions.map((top) => (
        <span
          key={top}
          className="absolute left-1/2 whitespace-nowrap text-[clamp(28px,6vw,72px)] font-black tracking-[0.08em] text-brand-700/15"
          style={{
            top,
            transform:
              "translate(-50%, -50%) rotate(-27deg)",
          }}
        >
          0851-7109-8392
        </span>
      ))}
    </div>
  );
}

export function SecurePdfViewer({
  file,
  title,
}: Props) {
  const [checking, setChecking] = useState(true);
  const [frameLoading, setFrameLoading] =
    useState(true);
  const [error, setError] = useState("");

  const viewerUrl = useMemo(
    () =>
      `${file}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`,
    [file],
  );

  useEffect(() => {
    let cancelled = false;

    async function checkDocument() {
      setChecking(true);
      setFrameLoading(true);
      setError("");

      try {
        const response = await fetch(file, {
          method: "HEAD",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "File PDF tidak ditemukan. Periksa nama file dan folder penyimpanan."
              : `PDF gagal diakses. Status ${response.status}.`,
          );
        }

        const contentType =
          response.headers.get("content-type") ?? "";

        if (
          !contentType
            .toLowerCase()
            .includes("application/pdf")
        ) {
          throw new Error(
            "Alamat tersebut tidak menghasilkan file PDF.",
          );
        }

        if (!cancelled) {
          setChecking(false);
        }
      } catch (reason) {
        console.error(
          "Pemeriksaan PDF gagal:",
          reason,
        );

        if (!cancelled) {
          setChecking(false);
          setFrameLoading(false);

          setError(
            reason instanceof Error
              ? reason.message
              : "PDF tidak dapat ditampilkan.",
          );
        }
      }
    }

    void checkDocument();

    return () => {
      cancelled = true;
    };
  }, [file]);

  return (
    <section
      className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm"
      onContextMenu={(event) =>
        event.preventDefault()
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4">
        <div>
          <h3 className="font-black text-slate-950">
            {title}
          </h3>

          <p className="mt-1 text-xs font-semibold text-slate-500">
            Dokumen ditampilkan sebagai pratinjau
          </p>
        </div>

        <span className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-black text-brand-700">
          Hanya preview
        </span>
      </div>

      {checking && !error && (
        <div className="grid min-h-[420px] place-items-center bg-white">
          <div className="text-center">
            <span className="mx-auto block h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-brand-700" />

            <p className="mt-4 font-bold text-slate-500">
              Memeriksa dokumen...
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="m-5 rounded-2xl border border-rose-200 bg-rose-50 p-5">
          <p className="font-black text-rose-700">
            PDF gagal ditampilkan
          </p>

          <p className="mt-2 break-words text-sm font-semibold leading-6 text-rose-600">
            {error}
          </p>

          <p className="mt-3 break-all text-xs font-semibold text-rose-500">
            Alamat: {file}
          </p>
        </div>
      )}

      {!checking && !error && (
        <div className="relative min-h-[560px] bg-slate-200">
          {frameLoading && (
            <div className="absolute inset-0 z-30 grid place-items-center bg-white">
              <div className="text-center">
                <span className="mx-auto block h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-brand-700" />

                <p className="mt-4 font-bold text-slate-500">
                  Memuat preview PDF...
                </p>
              </div>
            </div>
          )}

          <iframe
            key={viewerUrl}
            src={viewerUrl}
            title={`Preview PDF ${title}`}
            className="h-[72vh] min-h-[560px] w-full border-0 bg-white"
            onLoad={() =>
              setFrameLoading(false)
            }
          />

          {!frameLoading && <WatermarkLayer />}
        </div>
      )}

      <div className="border-t border-slate-200 bg-white px-5 py-4">
        <p className="text-xs font-semibold leading-5 text-slate-500">
          Identitas dan informasi sensitif pada dokumen
          wajib disamarkan sebelum ditampilkan.
        </p>
      </div>
    </section>
  );
}