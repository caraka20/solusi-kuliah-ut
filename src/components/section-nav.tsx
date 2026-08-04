import Link from "next/link";

const links = [
  ["Beranda", "#beranda"],
  ["Layanan", "#layanan"],
  ["Manfaat", "#manfaat"],
  ["Alur", "#alur"],
  ["Testimoni", "#testimoni"],
  ["FAQ", "#faq"]
] as const;

export function SectionNav() {
  return (
    <div className="sticky top-[72px] z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl sm:top-20">
      <nav className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8" aria-label="Navigasi bagian halaman">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="shrink-0 rounded-full px-4 py-2 text-sm font-extrabold text-slate-600 transition hover:bg-teal-50 hover:text-teal-700">
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
