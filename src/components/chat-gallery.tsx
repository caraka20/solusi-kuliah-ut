"use client";

import Image from "next/image";
import {
  useRef,
  useState,
  type KeyboardEvent,
  type UIEvent,
} from "react";

import type { ChatTestimonial } from "@/types/chat-testimonial";

type ChatGalleryProps = {
  items: ChatTestimonial[];
};

function ArrowLeftIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="m15 5-7 7 7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="m9 5 7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChatGallery({
  items,
}: ChatGalleryProps) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const [selectedImage, setSelectedImage] = useState<
    ChatTestimonial | undefined
  >();

  const totalItems = items.length;

  function scrollToItem(index: number) {
    const container = sliderRef.current;

    if (!container || totalItems === 0) {
      return;
    }

    const targetIndex = Math.max(
      0,
      Math.min(index, totalItems - 1),
    );

    const target = container.children[
      targetIndex
    ] as HTMLElement | undefined;

    if (!target) {
      return;
    }

    container.scrollTo({
      left: target.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(targetIndex);
  }

  function handleScroll(
    event: UIEvent<HTMLDivElement>,
  ) {
    const container = event.currentTarget;

    const cards = Array.from(
      container.children,
    ) as HTMLElement[];

    if (cards.length === 0) {
      return;
    }

    const containerCenter =
      container.scrollLeft +
      container.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance =
      Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const cardCenter =
        card.offsetLeft + card.offsetWidth / 2;

      const distance = Math.abs(
        cardCenter - containerCenter,
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== activeIndex) {
      setActiveIndex(closestIndex);
    }
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLDivElement>,
  ) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToItem(activeIndex - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToItem(activeIndex + 1);
    }
  }

  if (totalItems === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <h3 className="text-lg font-black text-slate-950">
          Chat pelanggan belum tersedia
        </h3>

        <p className="mx-auto mt-2 max-w-md leading-7 text-slate-600">
          Masukkan screenshot ke folder
          public/testimonials/chat.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="w-full min-w-0">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-slate-800">
              Percakapan pelanggan
            </p>

            <p className="mt-1 text-sm font-semibold leading-6 text-slate-500">
              Geser untuk melihat pengalaman pelanggan
              lainnya.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="mr-1 min-w-[60px] text-center text-sm font-extrabold tabular-nums text-slate-500">
              {activeIndex + 1} / {totalItems}
            </span>

            <button
              type="button"
              aria-label="Lihat chat sebelumnya"
              disabled={activeIndex === 0}
              onClick={() =>
                scrollToItem(activeIndex - 1)
              }
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeftIcon />
            </button>

            <button
              type="button"
              aria-label="Lihat chat berikutnya"
              disabled={
                activeIndex === totalItems - 1
              }
              onClick={() =>
                scrollToItem(activeIndex + 1)
              }
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="w-full min-w-0 overflow-hidden">
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-label="Galeri chat pelanggan"
            className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-smooth pb-5 outline-none [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, index) => (
              <article
                key={item.id}
                className="w-full min-w-full max-w-full shrink-0 snap-start sm:min-w-[calc((100%-1.5rem)/2)] sm:max-w-[calc((100%-1.5rem)/2)] xl:min-w-[calc((100%-3rem)/3)] xl:max-w-[calc((100%-3rem)/3)] [scroll-snap-stop:always]"
                aria-label={`${item.label}, ${
                  index + 1
                } dari ${totalItems}`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImage(item)
                  }
                  className="group block w-full text-left"
                  aria-label={`Perbesar ${item.label}`}
                >
                  <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_50px_-30px_rgba(15,23,42,.4)] transition duration-300 group-hover:-translate-y-1 group-hover:border-teal-200 group-hover:shadow-[0_28px_60px_-30px_rgba(13,148,136,.35)]">
                    <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      </div>

                      <span className="text-xs font-extrabold text-slate-500">
                        {item.label}
                      </span>
                    </div>

                    <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#e9edef]">
                      <Image
                        src={item.image}
                        alt={item.label}
                        fill
                        className="object-contain transition duration-300 group-hover:scale-[1.015]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      />
                    </div>

                    <div className="flex items-center justify-between px-5 py-4">
                      <div>
                        <p className="text-sm font-black text-slate-950">
                          Percakapan pelanggan
                        </p>

                        <p className="mt-1 text-xs font-semibold text-slate-500">
                          Klik untuk memperbesar
                        </p>
                      </div>

                      <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-extrabold text-teal-700">
                        {index + 1} / {totalItems}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>

        {totalItems > 1 && (
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-teal-700 transition-[width] duration-300 ease-out"
              style={{
                width: `${
                  ((activeIndex + 1) / totalItems) *
                  100
                }%`,
              }}
            />
          </div>
        )}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau chat pelanggan"
          onClick={() =>
            setSelectedImage(undefined)
          }
        >
          <button
            type="button"
            onClick={() =>
              setSelectedImage(undefined)
            }
            className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-black text-slate-950 shadow-lg transition hover:bg-slate-100 sm:right-6 sm:top-6"
          >
            <CloseIcon />
            <span>Tutup</span>
          </button>

          <div
            className="relative h-[88vh] w-full max-w-5xl"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <Image
              src={selectedImage.image}
              alt={selectedImage.label}
              fill
              priority
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </>
  );
}