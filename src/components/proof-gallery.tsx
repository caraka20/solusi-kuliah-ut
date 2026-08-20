"use client";

import Image from "next/image";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type UIEvent,
} from "react";

import {
  ChatGallery,
} from "@/components/chat-gallery";

import {
  UasResultGallery,
} from "@/components/uas-result-gallery";

import type {
  ChatTestimonial,
} from "@/types/chat-testimonial";

import type {
  KarilResultEntry,
} from "@/types/karil-result";

/*
 * Chat pelanggan sengaja diletakkan
 * paling kiri dan menjadi tab pertama.
 *
 * Desain KARIL dan Metopen tetap
 * memakai desain Submission Status lama.
 */
const tabs = [
  [
    "chat",
    "Chat Pelanggan",
  ],

  [
    "uas",
    "Nilai UAS",
  ],

  [
    "karil",
    "KARIL",
  ],

  [
    "metopen",
    "Metode Penelitian",
  ],
] as const;

type TabId =
  (typeof tabs)[number][0];

type ProofGalleryProps = {
  karilResults:
    KarilResultEntry[];

  metopenResults?:
    KarilResultEntry[];

  chatTestimonials?:
    ChatTestimonial[];

  initialTab?:
    TabId;
};

type StatusRowProps = {
  label:
    string;

  children:
    ReactNode;

  green?:
    boolean;
};

function FileIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-6 w-6 shrink-0 text-black"
    >
      <path
        d="M6 2.75h8l4 4v14.5H6V2.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      <path
        d="M14 2.75v4h4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      <path
        d="M9 12h6M9 15.5h6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DrillbitIcon() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-7 w-7 shrink-0 overflow-hidden rounded-sm bg-white"
    >
      <Image
        src="/images/drillbit-logo.png"
        alt=""
        fill
        className="object-contain"
        sizes="28px"
      />
    </span>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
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
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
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

/*
 * INI DESAIN LAMA.
 * Jangan diganti dengan card modern.
 */
function StatusRow({
  label,
  children,
  green = false,
}: StatusRowProps) {
  return (
    <div className="grid grid-cols-[38%_62%] border-b border-[#d4d4d4] md:grid-cols-[30%_70%]">
      <div className="flex items-center bg-[#eeeeee] px-3 py-4 text-[13px] font-bold leading-[1.45] text-[#303030] sm:px-5 sm:text-[16px] md:py-[18px] md:text-[17px]">
        {label}
      </div>

      <div
        className={[
          "min-w-0 px-3 py-4 text-[13px] font-normal leading-[1.5] text-[#282828] sm:px-5 sm:text-[16px] md:py-[18px] md:text-[17px]",

          green
            ? "bg-[#d1efcf]"
            : "bg-[#f4f4f4]",
        ].join(" ")}
      >
        {children}
      </div>
    </div>
  );
}

/*
 * DESAIN ASLI KARIL + METOPEN.
 *
 * Keduanya tetap menggunakan
 * tampilan Submission Status.
 */
function SubmissionCard({
  entry,
}: {
  entry:
    KarilResultEntry;
}) {
  return (
    <article className="w-full min-w-0 overflow-hidden bg-white [font-family:Arial,Helvetica,sans-serif] [font-synthesis:none] [-webkit-font-smoothing:antialiased]">
      {/* TITLE */}
      <div className="px-4 pb-8 pt-7 sm:px-7 sm:pb-12 sm:pt-9 md:px-9 md:pb-16">
        <h3 className="text-[28px] font-normal leading-[1.2] tracking-[-0.02em] text-[#333333] sm:text-[34px] md:text-[40px]">
          Submission status
        </h3>
      </div>

      {/* TABLE */}
      <div className="border border-[#d4d4d4] bg-white">
        <StatusRow label="Attempt number">
          This is attempt{" "}
          {entry.attemptNumber} (
          {entry.maxAttempts}{" "}
          attempts allowed ).
        </StatusRow>

        <StatusRow
          label="Submission status"
          green
        >
          {entry.submissionStatus}
        </StatusRow>

        <StatusRow
          label="Grading status"
          green
        >
          {entry.gradingStatus}
        </StatusRow>

        <StatusRow
          label="Time remaining"
          green
        >
          {entry.timeRemaining}
        </StatusRow>

        <StatusRow label="Last modified">
          {entry.lastModified}
        </StatusRow>

        {/* FILE SUBMISSION */}
        <div className="grid grid-cols-[38%_62%] md:grid-cols-[30%_70%]">
          <div className="bg-white px-3 py-4 text-[13px] font-bold leading-[1.45] text-[#303030] sm:px-5 sm:text-[16px] md:py-[18px] md:text-[17px]">
            File submissions
          </div>

          <div className="min-w-0 bg-white p-1">
            <div className="min-w-0 bg-[#eeeeee] px-3 py-4 sm:px-5 md:py-[18px]">
              <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-5">
                <div className="flex min-w-0 items-start gap-3">
                  <FileIcon />

                  <span className="min-w-0 break-words text-[13px] font-normal leading-[1.5] text-[#303030] sm:text-[16px] md:text-[17px]">
                    {entry.fileName}
                  </span>
                </div>

                <span className="shrink-0 text-[12px] font-normal leading-[1.5] text-[#404040] sm:text-[15px] md:text-[16px]">
                  {entry.fileDate}
                </span>
              </div>

              {/* DRILLBIT */}
              <div className="mt-4 space-y-2 text-[13px] font-normal leading-[1.5] text-[#383838] sm:pl-8 sm:text-[16px] md:text-[17px]">
                <div className="flex items-center gap-3">
                  <DrillbitIcon />

                  <span>
                    DrillBit status:{" "}
                    {entry.drillbitStatus}
                  </span>
                </div>

                <p>
                  Paper ID:{" "}
                  {entry.paperId}
                </p>

                <p>
                  Similarity Score :{" "}
                  {entry.similarityScore}
                </p>

                <p>
                  AI Score :{" "}
                  {entry.aiScore}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProofGallery({
  karilResults,
  metopenResults = [],
  chatTestimonials = [],
  initialTab = "chat",
}: ProofGalleryProps) {
  const submissionSliderRef =
    useRef<HTMLDivElement>(
      null,
    );

  const [
    tab,
    setTab,
  ] =
    useState<TabId>(
      initialTab,
    );

  const [
    activeSubmissionIndex,
    setActiveSubmissionIndex,
  ] =
    useState(0);

  const isSubmissionTab =
    tab === "karil" ||
    tab === "metopen";

  const submissionResults =
    tab === "metopen"
      ? metopenResults
      : karilResults;

  const totalSubmissions =
    submissionResults.length;

  const submissionTitle =
    tab === "metopen"
      ? "Hasil Metode Penelitian"
      : "Hasil akhir KARIL";

  const submissionShortName =
    tab === "metopen"
      ? "Metode Penelitian"
      : "KARIL";

  useEffect(() => {
    setTab(
      initialTab,
    );
  }, [
    initialTab,
  ]);

  useEffect(() => {
    if (
      !isSubmissionTab
    ) {
      return;
    }

    setActiveSubmissionIndex(
      0,
    );

    const animationFrame =
      requestAnimationFrame(
        () => {
          submissionSliderRef
            .current
            ?.scrollTo({
              left:
                0,

              behavior:
                "auto",
            });
        },
      );

    return () => {
      cancelAnimationFrame(
        animationFrame,
      );
    };
  }, [
    tab,
    isSubmissionTab,
    karilResults.length,
    metopenResults.length,
  ]);

  function handleTabChange(
    nextTab: TabId,
  ) {
    setTab(
      nextTab,
    );

    setActiveSubmissionIndex(
      0,
    );
  }

  function scrollToSubmission(
    index: number,
  ) {
    const container =
      submissionSliderRef.current;

    if (
      !container ||
      totalSubmissions ===
        0
    ) {
      return;
    }

    const targetIndex =
      Math.max(
        0,

        Math.min(
          index,
          totalSubmissions -
            1,
        ),
      );

    const targetSlide =
      container.children[
        targetIndex
      ] as
        | HTMLElement
        | undefined;

    if (
      !targetSlide
    ) {
      return;
    }

    container.scrollTo({
      left:
        targetSlide.offsetLeft,

      behavior:
        "smooth",
    });

    setActiveSubmissionIndex(
      targetIndex,
    );
  }

  function handleSubmissionScroll(
    event:
      UIEvent<HTMLDivElement>,
  ) {
    const container =
      event.currentTarget;

    const slides =
      Array.from(
        container.children,
      ) as HTMLElement[];

    if (
      slides.length ===
      0
    ) {
      return;
    }

    const containerCenter =
      container.scrollLeft +
      container.clientWidth /
        2;

    let closestIndex =
      0;

    let closestDistance =
      Number.POSITIVE_INFINITY;

    slides.forEach(
      (
        slide,
        index,
      ) => {
        const slideCenter =
          slide.offsetLeft +
          slide.offsetWidth /
            2;

        const distance =
          Math.abs(
            slideCenter -
              containerCenter,
          );

        if (
          distance <
          closestDistance
        ) {
          closestDistance =
            distance;

          closestIndex =
            index;
        }
      },
    );

    if (
      closestIndex !==
      activeSubmissionIndex
    ) {
      setActiveSubmissionIndex(
        closestIndex,
      );
    }
  }

  function handleSubmissionKeyDown(
    event:
      KeyboardEvent<HTMLDivElement>,
  ) {
    if (
      event.key ===
      "ArrowLeft"
    ) {
      event.preventDefault();

      scrollToSubmission(
        activeSubmissionIndex -
          1,
      );
    }

    if (
      event.key ===
      "ArrowRight"
    ) {
      event.preventDefault();

      scrollToSubmission(
        activeSubmissionIndex +
          1,
      );
    }
  }

  return (
    <div className="min-w-0 overflow-hidden">
      {/* ================================= */}
      {/* TAB */}
      {/* ================================= */}

      <div className="flex min-w-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map(
          ([
            id,
            label,
          ]) => (
            <button
              key={id}
              type="button"
              onClick={() =>
                handleTabChange(
                  id,
                )
              }
              className={[
                "shrink-0 rounded-full px-4 py-2.5 text-sm font-extrabold transition duration-300",

                tab === id
                  ? "bg-teal-700 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-teal-400 hover:bg-teal-50 hover:text-teal-700",
              ].join(
                " ",
              )}
            >
              {label}

              <span
                className={[
                  "ml-2 rounded-full px-2 py-0.5 text-[10px] font-black",

                  tab === id
                    ? "bg-white/15 text-white"
                    : "bg-slate-100 text-slate-500",
                ].join(
                  " ",
                )}
              >
                {id ===
                "chat"
                  ? chatTestimonials.length
                  : id ===
                      "uas"
                    ? "Baru"
                    : id ===
                        "karil"
                      ? karilResults.length
                      : metopenResults.length}
              </span>
            </button>
          ),
        )}
      </div>

      {/* ================================= */}
      {/* CHAT PELANGGAN */}
      {/* ================================= */}

      {tab === "chat" && (
        <div className="mt-8">
          <ChatGallery
            items={
              chatTestimonials
            }
          />
        </div>
      )}

      {/* ================================= */}
      {/* NILAI UAS */}
      {/* ================================= */}

      {tab === "uas" && (
        <div className="mt-8">
          <UasResultGallery />
        </div>
      )}

      {/* ================================= */}
      {/* KARIL / METOPEN */}
      {/* DESAIN LAMA DIKEMBALIKAN */}
      {/* ================================= */}

      {isSubmissionTab && (
        <div className="mt-8 w-full min-w-0">
          {totalSubmissions >
          0 ? (
            <>
              {/* HEADER CONTROL */}

              <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-slate-800">
                    {
                      submissionTitle
                    }
                  </p>

                  <p className="mt-1 text-sm font-semibold leading-6 text-slate-500">
                    Geser ke samping
                    untuk melihat
                    hasil lainnya.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="mr-1 min-w-[60px] text-center text-sm font-extrabold tabular-nums text-slate-500">
                    {activeSubmissionIndex +
                      1}{" "}
                    /{" "}
                    {
                      totalSubmissions
                    }
                  </span>

                  {/* PREVIOUS */}

                  <button
                    type="button"
                    aria-label={`Lihat hasil ${submissionShortName} sebelumnya`}
                    disabled={
                      activeSubmissionIndex ===
                      0
                    }
                    onClick={() =>
                      scrollToSubmission(
                        activeSubmissionIndex -
                          1,
                      )
                    }
                    className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-slate-700"
                  >
                    <ArrowLeftIcon />
                  </button>

                  {/* NEXT */}

                  <button
                    type="button"
                    aria-label={`Lihat hasil ${submissionShortName} berikutnya`}
                    disabled={
                      activeSubmissionIndex ===
                      totalSubmissions -
                        1
                    }
                    onClick={() =>
                      scrollToSubmission(
                        activeSubmissionIndex +
                          1,
                      )
                    }
                    className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-slate-700"
                  >
                    <ArrowRightIcon />
                  </button>
                </div>
              </div>

              {/* SLIDER */}

              <div className="w-full min-w-0 overflow-hidden">
                <div
                  ref={
                    submissionSliderRef
                  }
                  onScroll={
                    handleSubmissionScroll
                  }
                  onKeyDown={
                    handleSubmissionKeyDown
                  }
                  tabIndex={
                    0
                  }
                  role="region"
                  aria-label={`Galeri hasil ${submissionShortName}`}
                  className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-smooth pb-4 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {submissionResults.map(
                    (
                      entry,
                      index,
                    ) => (
                      <div
                        key={
                          entry.id
                        }
                        className="w-full min-w-full max-w-full shrink-0 snap-start [scroll-snap-stop:always]"
                        aria-label={`Hasil ${submissionShortName} ${
                          index +
                          1
                        } dari ${totalSubmissions}`}
                      >
                        <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">
                          <SubmissionCard
                            entry={
                              entry
                            }
                          />
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>

              {/* PROGRESS */}

              {totalSubmissions >
                1 && (
                <>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-teal-700 transition-[width] duration-300 ease-out"
                      style={{
                        width: `${
                          ((activeSubmissionIndex +
                            1) /
                            totalSubmissions) *
                          100
                        }%`,
                      }}
                    />
                  </div>

                  {/* MOBILE NAV */}

                  <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
                    <button
                      type="button"
                      aria-label="Sebelumnya"
                      disabled={
                        activeSubmissionIndex ===
                        0
                      }
                      onClick={() =>
                        scrollToSubmission(
                          activeSubmissionIndex -
                            1,
                        )
                      }
                      className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowLeftIcon />
                    </button>

                    <span className="min-w-[68px] text-center text-sm font-extrabold tabular-nums text-slate-500">
                      {activeSubmissionIndex +
                        1}{" "}
                      /{" "}
                      {
                        totalSubmissions
                      }
                    </span>

                    <button
                      type="button"
                      aria-label="Berikutnya"
                      disabled={
                        activeSubmissionIndex ===
                        totalSubmissions -
                          1
                      }
                      onClick={() =>
                        scrollToSubmission(
                          activeSubmissionIndex +
                            1,
                        )
                      }
                      className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowRightIcon />
                    </button>
                  </div>
                </>
              )}
            </>
          ) : (
            /* EMPTY */
            <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <h3 className="text-lg font-black text-slate-950">
                Hasil{" "}
                {
                  submissionShortName
                }{" "}
                belum tersedia
              </h3>

              <p className="mx-auto mt-2 max-w-md leading-7 text-slate-600">
                Bukti hasil akan
                tampil otomatis
                ketika data sudah
                tersedia.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}