export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light"
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className={`min-w-0 ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`mb-3 text-xs font-extrabold uppercase tracking-[0.16em] sm:text-sm sm:tracking-[0.18em] ${dark ? "text-teal-300" : "text-teal-700"}`}>{eyebrow}</p>
      <h2 className={`break-words text-[1.85rem] font-black leading-[1.15] tracking-tight sm:text-4xl ${dark ? "text-white" : "text-slate-950"}`}>{title}</h2>
      {description && <p className={`mt-4 text-base leading-7 sm:text-lg sm:leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>{description}</p>}
    </div>
  );
}
