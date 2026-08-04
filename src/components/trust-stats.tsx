import { siteConfig } from "@/data/site";

export function TrustStats() {
  return (
    <section className="border-y border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-white/10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {siteConfig.stats.map((stat) => (
          <div key={stat.label} className="bg-slate-950 px-4 py-8 text-center">
            <p className="text-3xl font-black text-amber-300">{stat.value}</p>
            <p className="mt-2 text-sm font-semibold text-slate-300">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
