import { programs } from "@/data/programs";

/** Pita berjalan berisi program studi. Berhenti saat disentuh kursor. */
export function ProgramMarquee() {
  return (
    <div className="marquee overflow-hidden border-b border-slate-300 py-5 text-slate-600">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {programs.map((program) => (
              <li
                key={program}
                className="flex items-center whitespace-nowrap text-base font-semibold sm:text-lg"
              >
                {program}
                <span
                  aria-hidden="true"
                  className="mx-7 h-1 w-1 rounded-full bg-slate-400"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
