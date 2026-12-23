"use client";

import dynamic from "next/dynamic";
import { ArrowRight, MessageCircle } from "lucide-react";
import {
  Component,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { tutonSessions } from "@/data/sessions";

const SessionScene = dynamic(() => import("@/components/session-scene"), {
  ssr: false,
});

type StagePackage = {
  title: string;
  price: string;
  href: string;
};

type HeroStageProps = {
  diskusi: StagePackage;
  tugas: StagePackage;
};

/** Kalau WebGL gagal di tengah jalan, papan 2D tetap dipakai. */
class SceneBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function canRender3D() {
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;

  if (
    connection?.saveData ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return false;
  }

  try {
    const context = document.createElement("canvas").getContext("webgl2");
    context?.getExtension("WEBGL_lose_context")?.loseContext();

    return Boolean(context);
  } catch {
    return false;
  }
}

export function HeroStage({ diskusi, tugas }: HeroStageProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(3);
  const [focused, setFocused] = useState<number | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  const session =
    tutonSessions.find((item) => item.number === selected) ?? tutonSessions[0];
  const plan = session.kind === "tugas" ? tugas : diskusi;

  useEffect(() => {
    if (!canRender3D()) {
      return;
    }

    // Tunggu halaman selesai tampil supaya 3D tidak memperlambat muatan awal.
    const start = () => setEnabled(true);

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }

    const id = setTimeout(start, 400);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!stage.current) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(stage.current);

    return () => observer.disconnect();
  }, []);

  const handleReady = useCallback(() => setReady(true), []);
  const handleError = useCallback(() => {
    setReady(false);
    setEnabled(false);
  }, []);

  return (
    <div>
      <div
        ref={stage}
        className="relative h-[340px] sm:h-[460px] lg:h-[520px]"
      >
        {enabled && (
          <div
            aria-hidden="true"
            className={[
              "absolute inset-0 transition-opacity duration-500 lg:-inset-x-10",
              ready ? "opacity-100" : "opacity-0",
            ].join(" ")}
          >
            <SceneBoundary onError={handleError}>
              <SessionScene
                sessions={tutonSessions}
                selected={selected}
                focused={focused}
                onSelect={setSelected}
                active={visible}
                onReady={handleReady}
              />
            </SceneBoundary>
          </div>
        )}

        {/* Papan 2D: tampil sebelum 3D siap, lalu tetap ada untuk keyboard dan pembaca layar. */}
        <div
          role="group"
          aria-label="Pilih sesi Tuton"
          className={
            ready
              ? "sr-only"
              : "absolute inset-x-0 top-1/2 mx-auto grid max-w-md -translate-y-1/2 grid-cols-4 gap-2.5"
          }
        >
          {tutonSessions.map((item) => {
            const active = item.number === selected;

            return (
              <button
                key={item.number}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(item.number)}
                onFocus={() => setFocused(item.number)}
                onBlur={() => setFocused(null)}
                className={[
                  "flex aspect-square cursor-pointer flex-col justify-between rounded-2xl p-3 text-left transition-colors",
                  active
                    ? "bg-slate-950 text-white"
                    : item.kind === "tugas"
                      ? "bg-sun text-slate-950"
                      : "bg-mist text-slate-950",
                ].join(" ")}
              >
                <span className="text-4xl font-extrabold leading-none">
                  {item.number}
                </span>
                <span className="text-[13px] font-bold">
                  {item.kind === "tugas" ? "Tugas" : "Diskusi"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative rounded-3xl bg-white p-4 text-slate-950 sm:flex sm:items-center sm:justify-between sm:gap-5 sm:p-5">
        <div aria-live="polite">
          <p className="text-sm font-medium text-slate-600">
            Sesi {session.number}, {session.label}
          </p>
          <p
            key={plan.title}
            className="animate-swap mt-0.5 flex flex-wrap items-baseline gap-x-3 text-2xl font-extrabold tracking-tight"
          >
            {plan.price}
            <span className="text-base font-semibold tracking-normal text-slate-600">
              {plan.title}
            </span>
          </p>
        </div>
        <a
          href={plan.href}
          target="_blank"
          rel="noreferrer"
          data-service={`Hero ${plan.title}`}
          className="group mt-4 flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-2xl bg-navy px-5 font-bold text-white transition hover:bg-slate-950 active:scale-[.98] sm:mt-0"
        >
          <MessageCircle className="h-5 w-5" />
          Tanya paket ini
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
      <p className="mt-3 text-center text-sm text-brand-50/85">
        Lagi di sesi berapa? Tekan angkanya untuk melihat paketnya.
      </p>
    </div>
  );
}
