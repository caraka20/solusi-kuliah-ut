import { programs } from "@/data/programs";

/** Pita berjalan berisi program studi. Berhenti saat disentuh kursor. */
export function ProgramMarquee() {
  return (
    <div className="marquee relative z-10 -my-7 -rotate-[1.4deg] scale-[1.03] overflow-hidden bg-brand-700 py-4 text-white">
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
                className="flex items-center whitespace-nowrap text-lg font-bold sm:text-xl"
              >
                {program}
                <span
                  aria-hidden="true"
                  className="mx-6 h-2.5 w-2.5 rounded-full bg-sun"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
