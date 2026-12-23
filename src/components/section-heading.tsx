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
      <p className={`mb-3 font-semibold ${dark ? "text-brand-300" : "text-brand-700"}`}>{eyebrow}</p>
      <h2 className={`break-words text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-5xl ${dark ? "text-white" : "text-slate-950"}`}>{title}</h2>
      {description && <p className={`mt-4 text-base leading-7 sm:text-lg sm:leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>{description}</p>}
    </div>
  );
}
