"use client";

import { Pause, Play } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type ReactNode,
} from "react";

type AutoCarouselProps<T extends { id: string }> = {
  items: T[];
  label: string;
  /** Lebar satu kartu, contoh: "w-[260px] sm:w-[300px]". */
  itemClassName: string;
  /** Lama satu kartu melintas, dalam detik. */
  secondsPerItem?: number;
  /** Jumlah kartu minimal per putaran agar layar lebar tetap terisi. */
  minPerLoop?: number;
  /** Berhenti dari luar, misalnya saat gambar dibuka penuh. */
  paused?: boolean;
  /** `isCopy` bernilai true untuk salinan yang disembunyikan dari pembaca layar. */
  renderItem: (item: T, isCopy: boolean) => ReactNode;
};

/**
 * Deretan kartu yang berjalan sendiri tanpa putus.
 * Berhenti saat disentuh kursor, difokus lewat keyboard, atau di luar layar.
 */
export function AutoCarousel<T extends { id: string }>({
  items,
  label,
  itemClassName,
  secondsPerItem = 8,
  minPerLoop = 6,
  paused = false,
  renderItem,
}: AutoCarouselProps<T>) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  if (items.length === 0) return null;

  const repeat = Math.ceil(minPerLoop / items.length);
  const copies = Array.from({ length: repeat * 2 }, (_, index) => index);
  const duration = items.length * repeat * secondsPerItem;

  /** Saat berpindah dengan Tab, bawa kartu yang difokus ke tepi kiri. */
  function handleFocus(event: FocusEvent<HTMLDivElement>) {
    const track = trackRef.current;
    const card = event.target.closest<HTMLElement>("[data-card]");
    const animation = track?.getAnimations()[0];
    if (!track || !card || !animation) return;
    if (!event.target.matches(":focus-visible")) return;

    animation.currentTime =
      (card.offsetLeft / (track.scrollWidth / 2)) * duration * 1000;
  }

  return (
    <div role="region" aria-label={label} className="min-w-0">
      <div ref={viewportRef} className="carousel" onFocus={handleFocus}>
        <div
          ref={trackRef}
          className="carousel-track flex w-max"
          data-running={visible && !stopped && !paused}
          style={{ "--carousel-duration": `${duration}s` } as CSSProperties}
        >
          {copies.map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 || undefined}
              className="carousel-copy flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5"
            >
              {items.map((item) => (
                <li
                  key={item.id}
                  data-card
                  className={`shrink-0 ${itemClassName}`}
                >
                  {renderItem(item, copy > 0)}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mt-4 flex justify-center motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setStopped((value) => !value)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-slate-700 transition hover:border-navy hover:text-navy"
        >
          {stopped ? (
            <Play aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Pause aria-hidden="true" className="h-4 w-4" />
          )}
          <span className="text-sm font-bold">
            {stopped ? "Jalankan" : "Jeda"}
          </span>
        </button>
      </div>
    </div>
  );
}
