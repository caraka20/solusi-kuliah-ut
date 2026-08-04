import { SectionHeading } from "@/components/section-heading";
import { programGroups } from "@/data/programs";

export function ProgramsSection() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Program studi" title="Melayani berbagai jurusan UT." description="Pilih program studi saat konsultasi. Jurusan yang belum tercantum tetap bisa ditanyakan langsung melalui WhatsApp." align="center" />
        <div className="mt-10 grid auto-rows-fr gap-6 lg:grid-cols-3">
          {programGroups.map((group) => (
            <article key={group.faculty} className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-black leading-7 text-slate-950">{group.faculty}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.programs.map((program) => <span key={program} className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold leading-5 text-slate-700">{program}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
