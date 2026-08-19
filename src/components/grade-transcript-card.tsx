import type {
  GradeTestimonial,
} from "@/lib/grade-testimonials";

function BackIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-7 w-7 shrink-0 text-[#171717] sm:h-8 sm:w-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function GradeTranscriptCard({
  testimonial,
}: {
  testimonial:
    GradeTestimonial;
}) {
  return (
    <article className="min-w-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <h3 className="text-base font-black text-slate-950 sm:text-lg">
            {
              testimonial.program
            }
          </h3>

          <p className="mt-0.5 text-sm font-semibold text-slate-500">
            Semester{" "}
            {
              testimonial.semester
            }
          </p>
        </div>

        <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-black text-teal-700">
          Tuton
        </span>
      </div>

      <div className="grade-screen overflow-hidden rounded-[1.35rem] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80 sm:rounded-[1.7rem]">
        <header className="flex h-[74px] items-center gap-5 bg-[linear-gradient(135deg,#2d5dab_0%,#164a91_100%)] px-5 text-white sm:h-[86px] sm:px-7">
          <BackIcon />

          <span className="text-[30px] font-normal leading-none tracking-[-0.02em] sm:text-[36px]">
            Nilai
          </span>
        </header>

        <div className="min-h-[510px] bg-white px-4 pb-16 pt-1 sm:min-h-[620px] sm:px-6 sm:pb-24">
          {testimonial.subjects.map(
            (
              subject,
            ) => (
              <div
                key={`${testimonial.id}-${subject.name}-${subject.code ?? ""}`}
                className="grid min-h-[82px] grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 sm:min-h-[98px] sm:gap-5"
              >
                <p className="min-w-0 pr-1 text-[20px] font-normal leading-[1.28] tracking-[-0.025em] text-[#242424] sm:text-[28px]">
                  <span>
                    {
                      subject.name
                    }
                  </span>

                  {subject.code ? (
                    <span>
                      {" "}
                      {
                        subject.code
                      }
                    </span>
                  ) : null}
                </p>

                <span className="grid min-w-[62px] place-items-center rounded-full bg-[radial-gradient(circle_at_center,#ffffff_0%,#f7f8fb_72%,#f2f4f8_100%)] px-3 py-1.5 text-[21px] font-black leading-none text-[#161616] shadow-[0_5px_18px_rgba(15,23,42,0.04)] sm:min-w-[72px] sm:text-[25px]">
                  {
                    subject.grade
                  }
                </span>

                <ChevronIcon />
              </div>
            ),
          )}
        </div>
      </div>
    </article>
  );
}