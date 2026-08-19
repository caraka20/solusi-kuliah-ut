"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type UIEvent,
} from "react";

import {
  GradeTranscriptCard,
} from "@/components/grade-transcript-card";

import type {
  GradeTestimonial,
} from "@/lib/grade-testimonials";

const filterClass =
  "min-w-0 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-700 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100";

type GradeTestimonialsClientProps = {
  compact?: boolean;

  testimonials:
    GradeTestimonial[];

  programs:
    readonly string[];
};

function normalizeText(
  value:
    | string
    | number
    | null
    | undefined,
) {
  return String(
    value ?? "",
  )
    .toLocaleLowerCase(
      "id-ID",
    )
    .normalize(
      "NFD",
    )
    .replace(
      /[\u0300-\u036f]/g,
      "",
    )
    .trim();
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
    >
      <path
        d="m21 21-4.35-4.35m2.35-5.15a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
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
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4"
    >
      <path
        d="m7 7 10 10M17 7 7 17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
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

export function GradeTestimonialsClient({
  compact = false,
  testimonials,
  programs,
}: GradeTestimonialsClientProps) {
  const sliderRef =
    useRef<HTMLDivElement>(
      null,
    );

  const [
    program,
    setProgram,
  ] =
    useState("");

  const [
    semester,
    setSemester,
  ] =
    useState("");

  const [
    courseQuery,
    setCourseQuery,
  ] =
    useState("");

  const [
    activeIndex,
    setActiveIndex,
  ] =
    useState(0);

  const filtered =
    useMemo(
      () => {
        const normalizedCourseQuery =
          normalizeText(
            courseQuery,
          );

        return testimonials.filter(
          (
            item,
          ) => {
            const matchesProgram =
              !program ||
              item.program ===
                program;

            const matchesSemester =
              !semester ||
              String(
                item.semester,
              ) ===
                semester;

            const matchesCourse =
              !normalizedCourseQuery ||
              item.subjects.some(
                (
                  subject,
                ) => {
                  const searchableText =
                    normalizeText(
                      `${subject.name} ${subject.code ?? ""}`,
                    );

                  return searchableText.includes(
                    normalizedCourseQuery,
                  );
                },
              );

            return (
              matchesProgram &&
              matchesSemester &&
              matchesCourse
            );
          },
        );
      },
      [
        testimonials,
        program,
        semester,
        courseQuery,
      ],
    );

  const displayedTestimonials =
    compact
      ? filtered.slice(
          0,
          1,
        )
      : filtered;

  const totalSlides =
    displayedTestimonials.length;

  const hasActiveFilters =
    Boolean(
      program,
    ) ||
    Boolean(
      semester,
    ) ||
    Boolean(
      courseQuery.trim(),
    );

  useEffect(() => {
    setActiveIndex(
      0,
    );

    const animationFrame =
      requestAnimationFrame(
        () => {
          sliderRef.current?.scrollTo(
            {
              left: 0,

              behavior:
                "auto",
            },
          );
        },
      );

    return () => {
      cancelAnimationFrame(
        animationFrame,
      );
    };
  }, [
    program,
    semester,
    courseQuery,
    compact,
  ]);

  function scrollToSlide(
    index: number,
  ) {
    const container =
      sliderRef.current;

    if (
      !container ||
      totalSlides ===
        0
    ) {
      return;
    }

    const targetIndex =
      Math.max(
        0,

        Math.min(
          index,
          totalSlides -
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

    targetSlide.scrollIntoView(
      {
        behavior:
          "smooth",

        block:
          "nearest",

        inline:
          "start",
      },
    );

    setActiveIndex(
      targetIndex,
    );
  }

  function handleSliderScroll(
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
      activeIndex
    ) {
      setActiveIndex(
        closestIndex,
      );
    }
  }

  function handleSliderKeyDown(
    event:
      KeyboardEvent<HTMLDivElement>,
  ) {
    if (
      event.key ===
      "ArrowLeft"
    ) {
      event.preventDefault();

      scrollToSlide(
        activeIndex -
          1,
      );
    }

    if (
      event.key ===
      "ArrowRight"
    ) {
      event.preventDefault();

      scrollToSlide(
        activeIndex +
          1,
      );
    }
  }

  function resetFilters() {
    setProgram("");
    setSemester("");
    setCourseQuery("");
    setActiveIndex(
      0,
    );
  }

  return (
    <div className="min-w-0 overflow-hidden">
      {!compact && (
        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid min-w-0 gap-3 md:grid-cols-3">
            {/* SEARCH */}
            <div className="relative min-w-0">
              <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
                <SearchIcon />
              </div>

              <input
                type="search"
                value={
                  courseQuery
                }
                onChange={(
                  event,
                ) =>
                  setCourseQuery(
                    event.target
                      .value,
                  )
                }
                placeholder="Cari mata kuliah..."
                aria-label="Cari berdasarkan mata kuliah"
                className={`${filterClass} pl-12 pr-11`}
              />

              {courseQuery && (
                <button
                  type="button"
                  onClick={() =>
                    setCourseQuery(
                      "",
                    )
                  }
                  aria-label="Hapus pencarian mata kuliah"
                  className="absolute inset-y-0 right-3 my-auto grid h-8 w-8 place-items-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <CloseIcon />
                </button>
              )}
            </div>

            {/* PROGRAM STUDI */}
            <select
              value={
                program
              }
              onChange={(
                event,
              ) =>
                setProgram(
                  event.target
                    .value,
                )
              }
              className={
                filterClass
              }
              aria-label="Filter program studi"
            >
              <option value="">
                Semua program studi
              </option>

              {programs.map(
                (
                  item,
                ) => (
                  <option
                    key={
                      item
                    }
                    value={
                      item
                    }
                  >
                    {item}
                  </option>
                ),
              )}
            </select>

            {/* SEMESTER */}
            <select
              value={
                semester
              }
              onChange={(
                event,
              ) =>
                setSemester(
                  event.target
                    .value,
                )
              }
              className={
                filterClass
              }
              aria-label="Filter semester"
            >
              <option value="">
                Semua semester
              </option>

              {Array.from(
                {
                  length: 8,
                },
                (
                  _,
                  index,
                ) =>
                  index + 1,
              ).map(
                (
                  item,
                ) => (
                  <option
                    key={
                      item
                    }
                    value={String(
                      item,
                    )}
                  >
                    Semester{" "}
                    {
                      item
                    }
                  </option>
                ),
              )}
            </select>
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p
              className="text-sm font-semibold leading-6 text-slate-500"
              aria-live="polite"
            >
              {courseQuery.trim() ? (
                <>
                  Ditemukan{" "}

                  <strong className="text-slate-800">
                    {
                      filtered.length
                    }
                  </strong>{" "}

                  testimoni yang
                  memuat mata kuliah{" "}

                  <strong className="text-teal-700">
                    “
                    {
                      courseQuery.trim()
                    }
                    ”
                  </strong>
                  .
                </>
              ) : (
                <>
                  Menampilkan{" "}

                  <strong className="text-slate-800">
                    {
                      filtered.length
                    }
                  </strong>{" "}

                  testimoni nilai.
                </>
              )}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={
                  resetFilters
                }
                className="self-start rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-extrabold text-slate-600 transition hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700 sm:self-auto"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>
      )}

      {/* SLIDER */}
      {totalSlides >
        0 && (
        <div
          className={
            compact
              ? "mx-auto mt-8 w-full max-w-xl"
              : "mt-8 w-full min-w-0"
          }
        >
          {!compact && (
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-slate-800">
                  Testimoni nilai
                </p>

                <p className="mt-1 text-sm font-semibold leading-6 text-slate-500">
                  Geser ke samping
                  untuk melihat
                  semester lainnya.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="mr-1 min-w-[58px] text-center text-sm font-extrabold tabular-nums text-slate-500">
                  {activeIndex +
                    1}{" "}
                  /{" "}
                  {
                    totalSlides
                  }
                </span>

                <button
                  type="button"
                  aria-label="Lihat semester sebelumnya"
                  disabled={
                    activeIndex ===
                    0
                  }
                  onClick={() =>
                    scrollToSlide(
                      activeIndex -
                        1,
                    )
                  }
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeftIcon />
                </button>

                <button
                  type="button"
                  aria-label="Lihat semester berikutnya"
                  disabled={
                    activeIndex ===
                    totalSlides -
                      1
                  }
                  onClick={() =>
                    scrollToSlide(
                      activeIndex +
                        1,
                    )
                  }
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowRightIcon />
                </button>
              </div>
            </div>
          )}

          <div className="w-full min-w-0 overflow-hidden">
            <div
              ref={
                sliderRef
              }
              onScroll={
                handleSliderScroll
              }
              onKeyDown={
                handleSliderKeyDown
              }
              tabIndex={
                0
              }
              role="region"
              aria-label="Galeri testimoni nilai"
              className={[
                "flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth pb-4 outline-none",

                "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",

                compact
                  ? "gap-0"
                  : "gap-5",
              ].join(
                " ",
              )}
            >
              {displayedTestimonials.map(
                (
                  item,
                  index,
                ) => (
                  <div
                    key={
                      item.id
                    }
                    className="w-full min-w-full max-w-full shrink-0 snap-start [scroll-snap-stop:always]"
                    aria-label={`Semester ${item.semester}, ${index + 1} dari ${totalSlides}`}
                  >
                    <GradeTranscriptCard
                      testimonial={
                        item
                      }
                    />
                  </div>
                ),
              )}
            </div>
          </div>

          {!compact &&
            totalSlides >
              1 && (
              <>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-teal-700 transition-[width] duration-300 ease-out"
                    style={{
                      width: `${
                        ((activeIndex +
                          1) /
                          totalSlides) *
                        100
                      }%`,
                    }}
                  />
                </div>

                <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
                  <button
                    type="button"
                    aria-label="Semester sebelumnya"
                    disabled={
                      activeIndex ===
                      0
                    }
                    onClick={() =>
                      scrollToSlide(
                        activeIndex -
                          1,
                      )
                    }
                    className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeftIcon />
                  </button>

                  <span className="min-w-[70px] text-center text-sm font-extrabold tabular-nums text-slate-500">
                    {activeIndex +
                      1}{" "}
                    /{" "}
                    {
                      totalSlides
                    }
                  </span>

                  <button
                    type="button"
                    aria-label="Semester berikutnya"
                    disabled={
                      activeIndex ===
                      totalSlides -
                        1
                    }
                    onClick={() =>
                      scrollToSlide(
                        activeIndex +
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
        </div>
      )}

      {/* EMPTY STATE */}
      {filtered.length ===
        0 && (
        <div className="mt-8 rounded-[1.75rem] border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-slate-100 text-slate-400">
            <SearchIcon />
          </div>

          <h3 className="mt-5 text-lg font-black text-slate-950">
            Testimoni tidak
            ditemukan
          </h3>

          <p className="mx-auto mt-2 max-w-md leading-7 text-slate-600">
            Belum ada data yang
            cocok dengan program
            studi, semester, atau
            nama mata kuliah
            tersebut.
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={
                resetFilters
              }
              className="mt-5 rounded-2xl bg-teal-700 px-5 py-3 font-extrabold text-white transition hover:bg-teal-800"
            >
              Tampilkan Semua
              Testimoni
            </button>
          )}
        </div>
      )}
    </div>
  );
}