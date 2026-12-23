"use client";

import { useMemo, useState } from "react";

import { AutoCarousel } from "@/components/auto-carousel";
import { GradeTranscriptCard } from "@/components/grade-transcript-card";
import type { GradeTestimonial } from "@/lib/grade-testimonials";

/** Batas kartu yang ikut berjalan agar halaman tetap ringan. */
const maxCards = 12;

/** Ambil kartu secara merata supaya program studinya beragam. */
function pickSpread<T>(items: T[], limit: number) {
  if (items.length <= limit) return items;
  return Array.from(
    { length: limit },
    (_, index) => items[Math.floor((index * items.length) / limit)],
  );
}

const filterClass =
  "min-w-0 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-700 outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100";

type GradeTestimonialsClientProps = {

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

export function GradeTestimonialsClient({
  testimonials,
  programs,
}: GradeTestimonialsClientProps) {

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

  const cards = pickSpread(filtered, maxCards);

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

  function resetFilters() {
    setProgram("");
    setSemester("");
    setCourseQuery("");
  }

  return (
    <div className="min-w-0 overflow-hidden">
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

                  contoh yang
                  memuat mata kuliah{" "}

                  <strong className="text-brand-700">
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
                  Tersedia{" "}

                  <strong className="text-slate-800">
                    {
                      filtered.length
                    }
                  </strong>{" "}

                  contoh tampilan nilai.
                </>
              )}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={
                  resetFilters
                }
                className="self-start rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-extrabold text-slate-600 transition hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700 sm:self-auto"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>

      {cards.length > 0 && (
        <div className="mt-8">
          {filtered.length > cards.length && (
            <p className="mb-4 text-[15px] text-slate-600">
              {cards.length} contoh ditampilkan. Pakai filter untuk menemukan
              program studi atau mata kuliahmu.
            </p>
          )}
          <AutoCarousel
            key={`${program}|${semester}|${courseQuery}`}
            items={cards}
            label="Contoh tampilan nilai"
            itemClassName="w-[84vw] max-w-[480px]"
            secondsPerItem={11}
            minPerLoop={4}
            renderItem={(item) => <GradeTranscriptCard testimonial={item} />}
          />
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
            Contoh tidak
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
              className="mt-5 rounded-2xl bg-brand-700 px-5 py-3 font-extrabold text-white transition hover:bg-brand-800"
            >
              Tampilkan Semua
              Contoh
            </button>
          )}
        </div>
      )}
    </div>
  );
}