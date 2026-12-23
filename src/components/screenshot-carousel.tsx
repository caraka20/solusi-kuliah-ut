"use client";

import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { AutoCarousel } from "@/components/auto-carousel";

export type Screenshot = {
  id: string;
  image: string;
  label: string;
  width: number;
  height: number;
  caption?: string;
};

/** Screenshot yang berjalan otomatis. Klik gambarnya untuk membuka ukuran penuh. */
export function ScreenshotCarousel({
  items,
  label,
}: {
  items: Screenshot[];
  label: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Screenshot | null>(null);

  useEffect(() => {
    if (selected) dialogRef.current?.showModal();
  }, [selected]);

  return (
    <>
      <AutoCarousel
        items={items}
        label={label}
        itemClassName="w-[250px] sm:w-[290px]"
        paused={selected !== null}
        renderItem={(item, isCopy) => (
          <button
            type="button"
            tabIndex={isCopy ? -1 : undefined}
            onClick={() => setSelected(item)}
            className="group block w-full overflow-hidden rounded-3xl border border-slate-200 bg-white text-left transition hover:border-brand-400"
          >
            <span className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="min-w-0">
                <span className="block truncate text-[15px] font-bold text-slate-950">
                  {item.label}
                </span>
                {item.caption && (
                  <span className="block truncate text-sm text-slate-600">
                    {item.caption}
                  </span>
                )}
              </span>
              <Maximize2
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-navy"
              />
            </span>
            <Image
              src={item.image}
              alt={`Buka ${item.label}`}
              width={Math.max(item.width, 1)}
              height={Math.max(item.height, 1)}
              unoptimized
              className="h-[420px] w-full bg-slate-100 object-cover object-top sm:h-[480px]"
            />
          </button>
        )}
      />

      <dialog
        ref={dialogRef}
        aria-label={selected?.label}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[94dvh] w-[min(94vw,560px)] overflow-hidden rounded-3xl bg-white p-0 backdrop:bg-slate-950/85"
      >
        {selected && (
          <div className="flex max-h-[94dvh] flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-3">
              <p className="truncate font-bold text-slate-950">
                {selected.label}
              </p>
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => dialogRef.current?.close()}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mist text-navy transition hover:bg-navy hover:text-white"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 overflow-y-auto">
              <Image
                src={selected.image}
                alt={selected.label}
                width={Math.max(selected.width, 1)}
                height={Math.max(selected.height, 1)}
                unoptimized
                className="h-auto w-full"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
