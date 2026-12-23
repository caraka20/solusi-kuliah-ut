import type {
  GradeService,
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

function getServiceLabel(
  testimonial: GradeTestimonial,
) {
  if (
    testimonial.service ===
    "Tuton"
  ) {
    return "Tuton";
  }

  if (
    typeof testimonial.session ===
    "number"
  ) {
    return `${testimonial.service} · Sesi ${testimonial.session}`;
  }

  return testimonial.service;
}

function getServiceBadgeClass(
  service: GradeService,
) {
  switch (
    service
  ) {
    case "Diskusi":
      return [
        "bg-brand-50",
        "text-brand-700",
        "ring-1",
        "ring-inset",
        "ring-brand-200",
      ].join(" ");

    case "Tugas":
      return [
        "bg-brand-50",
        "text-brand-700",
        "ring-1",
        "ring-inset",
        "ring-brand-200",
      ].join(" ");

    case "Tuton":
    default:
      return [
        "bg-brand-50",
        "text-brand-700",
        "ring-1",
        "ring-inset",
        "ring-brand-200",
      ].join(" ");
  }
}

function getServiceDescription(
  testimonial: GradeTestimonial,
) {
  if (
    testimonial.service ===
    "Tuton"
  ) {
    return `Semester ${testimonial.semester}`;
  }

  if (
    typeof testimonial.session ===
    "number"
  ) {
    return `Semester ${testimonial.semester} · Sesi ${testimonial.session}`;
  }

  return `Semester ${testimonial.semester}`;
}

export function GradeTranscriptCard({
  testimonial,
}: {
  testimonial:
    GradeTestimonial;
}) {
  const serviceLabel =
    getServiceLabel(
      testimonial,
    );

  const serviceDescription =
    getServiceDescription(
      testimonial,
    );

  const badgeClass =
    getServiceBadgeClass(
      testimonial.service,
    );

  return (
    <article className="min-w-0">
      {/* ================================= */}
      {/* INFO TESTIMONI */}
      {/* ================================= */}

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="min-w-0">
          <h3 className="truncate text-base font-black text-slate-950 sm:text-lg">
            {
              testimonial.program
            }
          </h3>

          <p className="mt-0.5 text-sm font-semibold text-slate-500">
            {
              serviceDescription
            }
          </p>
        </div>

        <span
          className={[
            "shrink-0 rounded-full px-3 py-1.5 text-xs font-black",
            badgeClass,
          ].join(" ")}
        >
          {
            serviceLabel
          }
        </span>
      </div>

      {/* ================================= */}
      {/* TRANSCRIPT SCREEN */}
      {/* ================================= */}

      <div className="grade-screen overflow-hidden rounded-[1.35rem] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80 sm:rounded-[1.7rem]">
        {/* HEADER */}

        <header className="flex h-[62px] items-center gap-5 bg-[linear-gradient(135deg,#2d5dab_0%,#164a91_100%)] px-5 text-white sm:h-[68px] sm:px-7">
          <BackIcon />

          <span className="text-[24px] font-normal leading-none tracking-[-0.02em] sm:text-[27px]">
            Nilai
          </span>
        </header>

        {/* ================================= */}
        {/* SUBJECT LIST */}
        {/* ================================= */}

        <div className="min-h-[470px] bg-white px-4 pb-8 pt-1 sm:min-h-[510px] sm:px-6 sm:pb-10">
          {testimonial.subjects.map(
            (
              subject,
              index,
            ) => {
              const subjectKey =
                [
                  testimonial.id,
                  subject.code ??
                    "",
                  subject.name,
                  index,
                ].join(
                  "-",
                );

              return (
                <div
                  key={
                    subjectKey
                  }
                  className="grid min-h-[64px] grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 border-b border-slate-100 last:border-b-0 sm:min-h-[70px] sm:gap-5"
                >
                  {/* MATA KULIAH */}

                  <p className="min-w-0 pr-1 text-[17px] font-normal leading-[1.28] tracking-[-0.025em] text-[#242424] sm:text-[19px]">
                    <span>
                      {
                        subject.name
                      }
                    </span>

                    {subject.code ? (
                      <>
                        {" "}

                        <span className="whitespace-nowrap">
                          {
                            subject.code
                          }
                        </span>
                      </>
                    ) : null}
                  </p>

                  {/* NILAI */}

                  <span
                    className="grid min-w-[62px] place-items-center rounded-full bg-[radial-gradient(circle_at_center,#ffffff_0%,#f7f8fb_72%,#f2f4f8_100%)] px-3 py-1.5 text-[17px] font-black leading-none text-[#161616] shadow-[0_5px_18px_rgba(15,23,42,0.04)] sm:min-w-[72px] sm:text-[19px]"
                    aria-label={`Nilai ${subject.name}: ${subject.grade}`}
                  >
                    {
                      subject.grade
                    }
                  </span>

                  <ChevronIcon />
                </div>
              );
            },
          )}
        </div>
      </div>
    </article>
  );
}