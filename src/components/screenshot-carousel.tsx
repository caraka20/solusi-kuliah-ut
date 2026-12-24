"use client";

import Image from "next/image";
import { useState } from "react";

import { DepthCarousel } from "@/components/depth-carousel";
import { ProofDialog } from "@/components/proof-dialog";

export type Screenshot = {
  id: string;
  image: string;
  label: string;
  width: number;
  height: number;
  caption?: string;
};

/** Screenshot di dalam HP 3D. Klik HP di depan untuk membuka ukuran penuh. */
export function ScreenshotCarousel({
  items,
  label,
}: {
  items: Screenshot[];
  label: string;
}) {
  const [selected, setSelected] = useState<Screenshot | null>(null);

  return (
    <>
      <DepthCarousel
        items={items}
        label={label}
        getTitle={(item) => item.label}
        getCaption={(item) => item.caption}
        itemClassName="w-[220px] sm:w-[256px]"
        radiusClassName="rounded-[2rem]"
        edgeClassName="bg-slate-700"
        paused={selected !== null}
        onOpen={setSelected}
        renderItem={(item) => (
          <div className="bg-slate-950 p-1.5">
            <Image
              src={item.image}
              alt={item.label}
              width={Math.max(item.width, 1)}
              height={Math.max(item.height, 1)}
              unoptimized
              draggable={false}
              className="aspect-[1080/2341] w-full rounded-[1.65rem] bg-slate-800 object-cover object-top"
            />
          </div>
        )}
      />

      <ProofDialog
        open={selected !== null}
        title={selected?.label ?? ""}
        onClose={() => setSelected(null)}
        widthClassName="w-[min(94vw,560px)]"
      >
        {selected && (
          <Image
            src={selected.image}
            alt={selected.label}
            width={Math.max(selected.width, 1)}
            height={Math.max(selected.height, 1)}
            unoptimized
            className="h-auto w-full"
          />
        )}
      </ProofDialog>
    </>
  );
}
