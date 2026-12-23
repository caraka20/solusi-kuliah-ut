"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import { AutoCarousel } from "@/components/auto-carousel";
import { ScreenshotCarousel } from "@/components/screenshot-carousel";
import { UasResultGallery } from "@/components/uas-result-gallery";
import type { ChatTestimonial } from "@/types/chat-testimonial";
import type { KarilResultEntry } from "@/types/karil-result";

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
  const [tab, setTab] = useState<TabId>(initialTab);

  const counts: Record<TabId, number | string> = {
    chat: chatTestimonials.length,
    uas: "Baru",
    karil: karilResults.length,
    metopen: metopenResults.length,
  };
  const submissions = tab === "metopen" ? metopenResults : karilResults;
  const submissionLabel =
    tab === "metopen" ? "Hasil Metode Penelitian" : "Hasil KARIL";

  return (
    <div className="min-w-0">
      <div className="flex min-w-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
            className={`min-h-11 shrink-0 rounded-full border px-4 transition ${
              tab === id
                ? "border-navy bg-navy text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-navy hover:text-navy"
            }`}
          >
            <span className="text-[15px] font-bold">{label}</span>
            <span className="ml-2 text-sm opacity-75">{counts[id]}</span>
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "uas" ? (
          <UasResultGallery />
        ) : tab === "chat" ? (
          chatTestimonials.length > 0 ? (
            <ScreenshotCarousel
              items={chatTestimonials}
              label="Chat pelanggan"
            />
          ) : (
            <EmptyProof label="Chat pelanggan" />
          )
        ) : submissions.length > 0 ? (
          <AutoCarousel
            key={tab}
            items={submissions}
            label={submissionLabel}
            itemClassName="w-[84vw] max-w-[640px]"
            secondsPerItem={14}
            minPerLoop={4}
            renderItem={(entry) => (
              <div className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <SubmissionCard entry={entry} />
              </div>
            )}
          />
        ) : (
          <EmptyProof label={submissionLabel} />
        )}
      </div>
    </div>
  );
}

function EmptyProof({ label }: { label: string }) {
  return (
    <p className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-slate-600">
      {label} belum tersedia.
    </p>
  );
}
