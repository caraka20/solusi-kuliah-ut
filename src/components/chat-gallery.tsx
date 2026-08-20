"use client";

import Image from "next/image";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type UIEvent,
} from "react";

import type {
  ChatTestimonial,
} from "@/types/chat-testimonial";

type ChatGalleryProps = {
  items:
    ChatTestimonial[];
};

function ArrowLeftIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5 sm:h-6 sm:w-6"
    >
      <path
        d="m15 5-7 7 7 7"
        stroke="currentColor"
        strokeWidth="2.3"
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
      className="h-5 w-5 sm:h-6 sm:w-6"
    >
      <path
        d="m9 5 7 7-7 7"
        stroke="currentColor"
        strokeWidth="2.3"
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
    >
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
    >
      <path
        d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
    >
      <path
        d="M7 18.5 3.5 21v-5A8 8 0 1 1 7 18.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChatGallery({
  items,
}: ChatGalleryProps) {
  const sliderRef =
    useRef<HTMLDivElement>(
      null,
    );

  const animationRef =
    useRef<number | null>(
      null,
    );

  const scrollRafRef =
    useRef<number | null>(
      null,
    );

  const originalStyleRef =
    useRef<{
      scrollSnapType:
        string;

      scrollBehavior:
        string;
    } | null>(
      null,
    );

  const [
    activeIndex,
    setActiveIndex,
  ] =
    useState(
      0,
    );

  const [
    canScrollLeft,
    setCanScrollLeft,
  ] =
    useState(
      false,
    );

  const [
    canScrollRight,
    setCanScrollRight,
  ] =
    useState(
      false,
    );

  const [
    selectedImage,
    setSelectedImage,
  ] =
    useState<
      ChatTestimonial | undefined
    >();

  const totalItems =
    items.length;

  /**
   * =====================================
   * RESTORE SCROLL SETTINGS
   * =====================================
   */

  function restoreScrollSettings() {
    const container =
      sliderRef.current;

    const original =
      originalStyleRef.current;

    if (
      !container ||
      !original
    ) {
      return;
    }

    container.style.scrollSnapType =
      original.scrollSnapType;

    container.style.scrollBehavior =
      original.scrollBehavior;

    originalStyleRef.current =
      null;
  }

  /**
   * =====================================
   * CANCEL ANIMATION
   * =====================================
   */

  function cancelAnimation() {
    if (
      animationRef.current !==
      null
    ) {
      cancelAnimationFrame(
        animationRef.current,
      );

      animationRef.current =
        null;
    }

    restoreScrollSettings();
  }

  /**
   * =====================================
   * DISABLE SNAP TEMPORARILY
   * =====================================
   *
   * Ini bagian penting.
   *
   * Native scroll-snap tidak boleh
   * bertarung dengan animation frame.
   */

  function disableSnapDuringAnimation(
    container:
      HTMLDivElement,
  ) {
    if (
      originalStyleRef.current ===
      null
    ) {
      originalStyleRef.current = {
        scrollSnapType:
          container.style
            .scrollSnapType,

        scrollBehavior:
          container.style
            .scrollBehavior,
      };
    }

    container.style.scrollSnapType =
      "none";

    container.style.scrollBehavior =
      "auto";
  }

  /**
   * =====================================
   * SMOOTH EASING
   * =====================================
   */

  function easeInOutCubic(
    value:
      number,
  ) {
    if (
      value <
      0.5
    ) {
      return (
        4 *
        value *
        value *
        value
      );
    }

    return (
      1 -
      Math.pow(
        -2 *
          value +
          2,
        3,
      ) /
        2
    );
  }

  /**
   * =====================================
   * SMOOTH PROGRAMMATIC SCROLL
   * =====================================
   */

  function animateScrollTo(
    container:
      HTMLDivElement,

    requestedLeft:
      number,
  ) {
    cancelAnimation();

    const maxLeft =
      Math.max(
        0,

        container.scrollWidth -
          container.clientWidth,
      );

    const targetLeft =
      Math.max(
        0,

        Math.min(
          requestedLeft,
          maxLeft,
        ),
      );

    const startLeft =
      container.scrollLeft;

    const distance =
      targetLeft -
      startLeft;

    if (
      Math.abs(
        distance,
      ) <
      2
    ) {
      return;
    }

    disableSnapDuringAnimation(
      container,
    );

    /**
     * Sedikit lebih panjang
     * agar gerakan tidak terasa
     * seperti dilempar.
     */
    const duration =
      Math.min(
        760,

        Math.max(
          540,

          Math.abs(
            distance,
          ) *
            0.75,
        ),
      );

    const startedAt =
      performance.now();

    function frame(
      now:
        number,
    ) {
      const elapsed =
        now -
        startedAt;

      const progress =
        Math.min(
          elapsed /
            duration,
          1,
        );

      const eased =
        easeInOutCubic(
          progress,
        );

      container.scrollLeft =
        startLeft +
        distance *
          eased;

      if (
        progress <
        1
      ) {
        animationRef.current =
          requestAnimationFrame(
            frame,
          );

        return;
      }

      container.scrollLeft =
        targetLeft;

      animationRef.current =
        null;

      /**
       * Tunggu satu frame sebelum
       * snap dikembalikan supaya
       * browser tidak melakukan
       * koreksi posisi mendadak.
       */
      requestAnimationFrame(
        () => {
          restoreScrollSettings();

          updateScrollState(
            container,
          );
        },
      );
    }

    animationRef.current =
      requestAnimationFrame(
        frame,
      );
  }

  /**
   * =====================================
   * CARD TARGET
   * =====================================
   */

  function getCardTargetLeft(
    container:
      HTMLDivElement,

    index:
      number,
  ) {
    const card =
      container.children[
        index
      ] as
        | HTMLElement
        | undefined;

    if (!card) {
      return null;
    }

    const containerRect =
      container
        .getBoundingClientRect();

    const cardRect =
      card
        .getBoundingClientRect();

    return (
      container.scrollLeft +
      cardRect.left -
      containerRect.left
    );
  }

  /**
   * =====================================
   * STATE DARI POSISI SCROLL
   * =====================================
   */

  function updateScrollState(
    container:
      HTMLDivElement,
  ) {
    const maxLeft =
      Math.max(
        0,

        container.scrollWidth -
          container.clientWidth,
      );

    setCanScrollLeft(
      container.scrollLeft >
        4,
    );

    setCanScrollRight(
      container.scrollLeft <
        maxLeft -
          4,
    );

    const cards =
      Array.from(
        container.children,
      ) as HTMLElement[];

    if (
      cards.length ===
      0
    ) {
      return;
    }

    const containerLeft =
      container
        .getBoundingClientRect()
        .left;

    let nearest =
      0;

    let nearestDistance =
      Number
        .POSITIVE_INFINITY;

    cards.forEach(
      (
        card,
        index,
      ) => {
        const cardLeft =
          card
            .getBoundingClientRect()
            .left;

        const distance =
          Math.abs(
            cardLeft -
              containerLeft,
          );

        if (
          distance <
          nearestDistance
        ) {
          nearestDistance =
            distance;

          nearest =
            index;
        }
      },
    );

    setActiveIndex(
      nearest,
    );
  }

  function handleScroll(
    event:
      UIEvent<HTMLDivElement>,
  ) {
    const container =
      event.currentTarget;

    if (
      scrollRafRef.current !==
      null
    ) {
      return;
    }

    scrollRafRef.current =
      requestAnimationFrame(
        () => {
          updateScrollState(
            container,
          );

          scrollRafRef.current =
            null;
        },
      );
  }

  /**
   * =====================================
   * NAVIGATION
   * =====================================
   */

  function goToCard(
    index:
      number,
  ) {
    const container =
      sliderRef.current;

    if (
      !container ||
      totalItems ===
        0
    ) {
      return;
    }

    const targetIndex =
      Math.max(
        0,

        Math.min(
          index,
          totalItems -
            1,
        ),
      );

    const targetLeft =
      getCardTargetLeft(
        container,
        targetIndex,
      );

    if (
      targetLeft ===
      null
    ) {
      return;
    }

    animateScrollTo(
      container,
      targetLeft,
    );
  }

  function goPrevious() {
    goToCard(
      activeIndex -
        1,
    );
  }

  function goNext() {
    goToCard(
      activeIndex +
        1,
    );
  }

  function handleKeyDown(
    event:
      KeyboardEvent<HTMLDivElement>,
  ) {
    if (
      event.key ===
      "ArrowLeft"
    ) {
      event.preventDefault();

      goPrevious();
    }

    if (
      event.key ===
      "ArrowRight"
    ) {
      event.preventDefault();

      goNext();
    }
  }

  /**
   * =====================================
   * RESIZE
   * =====================================
   */

  useEffect(() => {
    const container =
      sliderRef.current;

    if (!container) {
      return;
    }

    const update =
      () =>
        updateScrollState(
          container,
        );

    const initialFrame =
      requestAnimationFrame(
        update,
      );

    const observer =
      new ResizeObserver(
        update,
      );

    observer.observe(
      container,
    );

    return () => {
      cancelAnimationFrame(
        initialFrame,
      );

      observer.disconnect();

      cancelAnimation();

      if (
        scrollRafRef.current !==
        null
      ) {
        cancelAnimationFrame(
          scrollRafRef.current,
        );
      }
    };
  }, [
    totalItems,
  ]);

  if (
    totalItems ===
    0
  ) {
    return (
      <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
          <MessageIcon />
        </div>

        <h3 className="mt-5 text-xl font-black text-slate-950">
          Chat pelanggan belum tersedia
        </h3>

        <p className="mx-auto mt-2 max-w-md leading-7 text-slate-600">
          Screenshot percakapan pelanggan akan tampil di bagian ini.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="w-full min-w-0">
        {/* HEADER */}

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <MessageIcon />

              Percakapan Pelanggan
            </div>

            <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-slate-500">
              Swipe, scroll horizontal, atau gunakan panah untuk melihat percakapan lainnya.
            </p>
          </div>

          <span className="self-start rounded-full bg-slate-100 px-3 py-1.5 text-xs font-black text-slate-600 sm:self-auto">
            {totalItems} bukti
          </span>
        </div>

        {/* GALLERY */}

        <div className="relative">
          {canScrollLeft && (
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-20 bg-gradient-to-r from-white via-white/70 to-transparent md:block" />
          )}

          {canScrollRight && (
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-20 bg-gradient-to-l from-white via-white/70 to-transparent md:block" />
          )}

          {/* LEFT */}

          <button
            type="button"
            disabled={
              !canScrollLeft
            }
            aria-label="Chat sebelumnya"
            onClick={
              goPrevious
            }
            className={[
              "absolute left-2 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-xl backdrop-blur-md transition-[opacity,transform,border-color,color] duration-300 sm:left-3 sm:h-12 sm:w-12 lg:h-14 lg:w-14",

              canScrollLeft
                ? "opacity-100 hover:scale-105 hover:border-teal-300 hover:text-teal-700"
                : "pointer-events-none opacity-0",
            ].join(
              " ",
            )}
          >
            <ArrowLeftIcon />
          </button>

          {/* RIGHT */}

          <button
            type="button"
            disabled={
              !canScrollRight
            }
            aria-label="Chat berikutnya"
            onClick={
              goNext
            }
            className={[
              "absolute right-2 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-xl backdrop-blur-md transition-[opacity,transform,border-color,color] duration-300 sm:right-3 sm:h-12 sm:w-12 lg:h-14 lg:w-14",

              canScrollRight
                ? "opacity-100 hover:scale-105 hover:border-teal-300 hover:text-teal-700"
                : "pointer-events-none opacity-0",
            ].join(
              " ",
            )}
          >
            <ArrowRightIcon />
          </button>

          {/* SCROLLER */}

          <div
            ref={
              sliderRef
            }
            onScroll={
              handleScroll
            }
            onKeyDown={
              handleKeyDown
            }
            onPointerDown={
              cancelAnimation
            }
            onTouchStart={
              cancelAnimation
            }
            onWheel={
              cancelAnimation
            }
            tabIndex={
              0
            }
            role="region"
            aria-label="Galeri chat pelanggan"
            className={[
              "flex w-full items-start gap-4 overflow-x-auto overscroll-x-contain pb-4 outline-none",

              /**
               * Mobile snap lebih kuat.
               * Desktop lebih fleksibel.
               */
              "snap-x snap-mandatory md:snap-proximity",

              "md:gap-5",

              /**
               * MOBILE:
               * scrollbar disembunyikan
               * supaya full-width bersih.
               */
              "[scrollbar-width:none]",

              "[&::-webkit-scrollbar]:hidden",

              /**
               * Desktop cursor memberi
               * petunjuk bahwa galeri
               * bisa discroll.
               */
              "md:cursor-grab",
              "md:active:cursor-grabbing",
            ].join(
              " ",
            )}
          >
            {items.map(
              (
                item,
                index,
              ) => (
                <article
                  key={
                    item.id
                  }
                  className={[
                    "min-w-0 shrink-0 snap-start",

                    /**
                     * MOBILE
                     *
                     * Benar-benar 100%.
                     * Tidak ada padding
                     * luar yang membuat
                     * card mengecil.
                     */
                    "basis-full",

                    /**
                     * TABLET
                     */
                    "md:basis-[calc((100%-1.25rem)/2)]",

                    /**
                     * DESKTOP
                     */
                    "xl:basis-[calc((100%-2.5rem)/3)]",

                    /**
                     * LARGE DESKTOP
                     */
                    "2xl:basis-[calc((100%-3.75rem)/4)]",
                  ].join(
                    " ",
                  )}
                >
                  <div className="overflow-hidden rounded-[1.35rem] border border-slate-200 bg-white shadow-[0_20px_55px_-36px_rgba(15,23,42,.38)] transition duration-300 hover:border-teal-200 md:rounded-[1.65rem]">
                    {/* TOP */}

                    <div className="flex min-h-12 items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-3 py-2.5 sm:px-4 sm:py-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex shrink-0 items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-rose-400" />

                          <span className="h-2 w-2 rounded-full bg-amber-400" />

                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        </div>

                        <span className="truncate text-xs font-black text-slate-600">
                          {
                            item.label
                          }
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedImage(
                            item,
                          )
                        }
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-black text-slate-600 shadow-sm ring-1 ring-slate-200"
                      >
                        <ExpandIcon />

                        <span className="hidden lg:inline">
                          Lihat
                        </span>
                      </button>
                    </div>

                    {/* IMAGE */}

                    <div className="flex w-full items-start justify-center bg-[#e9edef]">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedImage(
                            item,
                          )
                        }
                        className="group block w-full"
                      >
                        <Image
                          src={
                            item.image
                          }
                          alt={
                            item.label
                          }
                          width={
                            Math.max(
                              item.width,
                              1,
                            )
                          }
                          height={
                            Math.max(
                              item.height,
                              1,
                            )
                          }
                          unoptimized
                          priority={
                            index <
                            4
                          }
                          className={[
                            /**
                             * MOBILE
                             *
                             * Screenshot memenuhi
                             * lebar card.
                             */
                            "block h-auto w-full",

                            /**
                             * DESKTOP
                             *
                             * Screenshot terlalu
                             * panjang tidak membuat
                             * seluruh section absurd.
                             */
                            "md:mx-auto",
                            "md:h-auto",
                            "md:w-auto",
                            "md:max-h-[620px]",
                            "md:max-w-full",

                            "xl:max-h-[680px]",

                            "object-contain",

                            "transition-transform",
                            "duration-500",
                            "ease-out",

                            "group-hover:scale-[1.01]",
                          ].join(
                            " ",
                          )}
                          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, (max-width: 1535px) 33vw, 25vw"
                        />
                      </button>
                    </div>

                    {/* FOOTER */}

                    <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4">
                      <div>
                        <p className="text-sm font-black text-slate-950">
                          Chat pelanggan
                        </p>

                        <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                          Klik untuk memperbesar
                        </p>
                      </div>

                      <span className="shrink-0 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-black text-teal-700">
                        {index +
                          1}
                        /
                        {
                          totalItems
                        }
                      </span>
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>

        {/* MOBILE DOTS */}

        {totalItems >
          1 && (
          <div className="mt-2 flex items-center justify-center gap-2 md:hidden">
            {items.map(
              (
                item,
                index,
              ) => (
                <button
                  key={
                    item.id
                  }
                  type="button"
                  onClick={() =>
                    goToCard(
                      index,
                    )
                  }
                  className={[
                    "h-2 rounded-full transition-all duration-300",

                    index ===
                    activeIndex
                      ? "w-7 bg-teal-700"
                      : "w-2 bg-slate-300",
                  ].join(
                    " ",
                  )}
                  aria-label={`Buka chat ${index + 1}`}
                />
              ),
            )}
          </div>
        )}
      </div>

      {/* FULLSCREEN */}

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-slate-950/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() =>
            setSelectedImage(
              undefined,
            )
          }
        >
          <div className="flex min-h-16 items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
            <p className="truncate font-black text-white">
              {
                selectedImage
                  .label
              }
            </p>

            <button
              type="button"
              onClick={() =>
                setSelectedImage(
                  undefined,
                )
              }
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-black text-slate-950"
            >
              <CloseIcon />

              Tutup
            </button>
          </div>

          <div
            className="min-h-0 flex-1 overflow-auto p-3 sm:p-6"
            onClick={(
              event,
            ) =>
              event
                .stopPropagation()
            }
          >
            <div className="mx-auto flex min-h-full w-full items-center justify-center">
              <Image
                src={
                  selectedImage
                    .image
                }
                alt={
                  selectedImage
                    .label
                }
                width={
                  Math.max(
                    selectedImage
                      .width,
                    1,
                  )
                }
                height={
                  Math.max(
                    selectedImage
                      .height,
                    1,
                  )
                }
                unoptimized
                priority
                className="h-auto w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}