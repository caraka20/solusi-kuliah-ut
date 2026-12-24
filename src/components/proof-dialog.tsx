"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

type ProofDialogProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  /** Lebar jendela, contoh: "w-[min(94vw,560px)]". */
  widthClassName: string;
  children: ReactNode;
};

/** Jendela untuk melihat satu bukti dalam ukuran penuh. */
export function ProofDialog({
  open,
  title,
  onClose,
  widthClassName,
  children,
}: ProofDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className={`proof-dialog m-auto max-h-[94dvh] overflow-hidden rounded-3xl bg-white p-0 backdrop:bg-slate-950/85 ${widthClassName}`}
    >
      {open && (
        <div className="flex max-h-[94dvh] flex-col">
          <div className="flex items-center justify-between gap-4 px-5 py-3">
            <p className="truncate font-bold text-slate-950">{title}</p>
            <button
              type="button"
              aria-label="Tutup"
              onClick={() => ref.current?.close()}
              className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full bg-mist text-navy transition hover:bg-navy hover:text-white"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
          <div className="min-h-0 overflow-y-auto">{children}</div>
        </div>
      )}
    </dialog>
  );
}
