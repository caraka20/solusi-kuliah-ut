import { FileText } from "lucide-react";

import type { KarilResultEntry } from "@/types/karil-result";

type Props = {
  entry: KarilResultEntry;
};

type StatusRowProps = {
  label: string;
  children: React.ReactNode;
  green?: boolean;
};

function StatusRow({
  label,
  children,
  green = false,
}: StatusRowProps) {
  return (
    <div className="grid border-b border-[#d7d7d7] last:border-b-0 md:grid-cols-[30%_70%]">
      <div className="bg-[#f2f2f2] px-4 py-4 text-[16px] font-bold leading-6 text-[#303030] md:px-5 md:py-5 md:text-[18px]">
        {label}
      </div>

      <div
        className={[
          "px-4 py-4 text-[16px] leading-6 text-[#282828] md:px-5 md:py-5 md:text-[18px]",
          green ? "bg-[#d8f3d7]" : "bg-[#f4f4f4]",
        ].join(" ")}
      >
        {children}
      </div>
    </div>
  );
}

export function KarilSubmissionStatus({ entry }: Props) {
  return (
    <article className="w-full overflow-hidden bg-white [font-family:Arial,Helvetica,sans-serif]">
      <h3 className="mb-10 px-1 text-[30px] font-normal leading-tight text-[#343434] sm:text-[34px] md:mb-16 md:text-[42px]">
        Submission status
      </h3>

      <div className="border border-[#d7d7d7]">
        <StatusRow label="Attempt number">
          This is attempt {entry.attemptNumber} (
          {entry.maxAttempts} attempts allowed ).
        </StatusRow>

        <StatusRow label="Submission status" green>
          {entry.submissionStatus}
        </StatusRow>

        <StatusRow label="Grading status" green>
          {entry.gradingStatus}
        </StatusRow>

        <StatusRow label="Time remaining" green>
          {entry.timeRemaining}
        </StatusRow>

        <StatusRow label="Last modified">
          {entry.lastModified}
        </StatusRow>

        <div className="grid md:grid-cols-[30%_70%]">
          <div className="bg-white px-4 py-4 text-[16px] font-bold leading-6 text-[#303030] md:px-5 md:py-5 md:text-[18px]">
            File submissions
          </div>

          <div className="bg-white p-2 md:p-1">
            <div className="bg-[#f1f1f1] px-4 py-4 md:px-6 md:py-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <FileText
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 text-black"
                    strokeWidth={2}
                  />

                  <span className="break-words text-[16px] leading-6 text-[#303030] md:text-[18px]">
                    {entry.fileName}
                  </span>
                </div>

                <span className="shrink-0 text-[15px] leading-6 text-[#404040] md:text-[17px]">
                  {entry.fileDate}
                </span>
              </div>

              <div className="mt-4 space-y-2 pl-0 text-[16px] leading-6 text-[#383838] sm:pl-8 md:text-[18px]">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#1769e8]"
                  >
                    <span className="h-2.5 w-2.5 rotate-45 rounded-sm bg-white" />
                  </span>

                  <span>
                    DrillBit status: {entry.drillbitStatus}
                  </span>
                </div>

                <p>Paper ID: {entry.paperId}</p>

                <p>
                  Similarity Score : {entry.similarityScore}
                </p>

                <p>AI Score : {entry.aiScore}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}