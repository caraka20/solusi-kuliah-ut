import type { Service } from "@/data/services";
import { formatRupiah } from "@/lib/format";
import { createWhatsAppUrl } from "@/lib/whatsapp";

type ServiceCardProps = {
  service: Service;
  featured?: boolean;
};

function CheckIcon({
  featured,
}: {
  featured: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={[
        "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
        featured
          ? "bg-teal-300/15 text-teal-200"
          : "bg-teal-50 text-teal-700",
      ].join(" ")}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="h-3.5 w-3.5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m5 10.5 3 3 7-7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 12h14m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ServiceCard({
  service,
  featured = false,
}: ServiceCardProps) {
  const href = createWhatsAppUrl({
    service: service.name,
    source: `PAKET-${service.id.toUpperCase()}`,
  });

  const saving =
    service.normalPrice - service.promoPrice;

  const discountPercentage = Math.round(
    (saving / service.normalPrice) * 100,
  );

  return (
    <article
      className={[
        "group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[2rem] border transition duration-300",
        featured
          ? "border-slate-800 bg-[linear-gradient(145deg,#071827_0%,#0b2535_48%,#0d3742_100%)] text-white shadow-[0_30px_80px_-35px_rgba(15,23,42,0.75)] hover:-translate-y-1"
          : "border-slate-200 bg-white text-slate-950 shadow-[0_20px_55px_-35px_rgba(15,23,42,0.32)] hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_28px_65px_-35px_rgba(13,148,136,0.3)]",
      ].join(" ")}
    >
      {featured && (
        <>
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#2dd4bf,#38bdf8,#fbbf24)]" />
        </>
      )}

      <div className="relative flex h-full flex-col p-5 sm:p-7 lg:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p
              className={[
                "text-xs font-black uppercase tracking-[0.18em]",
                featured
                  ? "text-teal-300"
                  : "text-teal-700",
              ].join(" ")}
            >
              {service.eyebrow}
            </p>

            {featured && (
              <p className="mt-2 text-sm font-semibold text-slate-400">
                Pendampingan paling lengkap
              </p>
            )}
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            {featured && (
              <span className="rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1.5 text-xs font-black text-teal-200">
                Paling diminati
              </span>
            )}

            {service.quota && (
              <span
                className={[
                  "rounded-full px-3 py-1.5 text-xs font-black",
                  featured
                    ? "bg-amber-300 text-slate-950"
                    : "bg-amber-100 text-amber-900",
                ].join(" ")}
              >
                Kuota {service.quota} pelanggan
              </span>
            )}
          </div>
        </div>

        <h3
          className={[
            "mt-5 break-words font-black leading-[1.12] tracking-[-0.03em]",
            featured
              ? "max-w-xl text-3xl sm:text-4xl lg:text-[2.7rem]"
              : "text-2xl sm:text-[1.7rem]",
          ].join(" ")}
        >
          {service.name}
        </h3>

        <p
          className={[
            "mt-4 leading-7",
            featured
              ? "max-w-2xl text-slate-300"
              : "text-slate-600",
          ].join(" ")}
        >
          {service.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {service.maxCredits && (
            <span
              className={[
                "rounded-full border px-3 py-1.5 text-xs font-extrabold",
                featured
                  ? "border-white/10 bg-white/5 text-slate-200"
                  : "border-slate-200 bg-slate-50 text-slate-600",
              ].join(" ")}
            >
              Hingga {service.maxCredits} SKS
            </span>
          )}

          <span
            className={[
              "rounded-full border px-3 py-1.5 text-xs font-extrabold",
              featured
                ? "border-white/10 bg-white/5 text-slate-200"
                : "border-slate-200 bg-slate-50 text-slate-600",
            ].join(" ")}
          >
            Free revisi sesuai ketentuan
          </span>

          {featured && (
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-extrabold text-slate-200">
              Konsultasi satu semester
            </span>
          )}
        </div>

        <div
          className={[
            "mt-7 rounded-[1.5rem] border p-5",
            featured
              ? "border-white/10 bg-white/[0.06]"
              : "border-slate-200 bg-slate-50/80",
          ].join(" ")}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={[
                "text-sm font-bold line-through",
                featured
                  ? "text-slate-500"
                  : "text-slate-400",
              ].join(" ")}
            >
              {formatRupiah(service.normalPrice)}
            </span>

            <span
              className={[
                "rounded-full px-2.5 py-1 text-xs font-black",
                featured
                  ? "bg-amber-300 text-slate-950"
                  : "bg-rose-50 text-rose-700",
              ].join(" ")}
            >
              Hemat {discountPercentage}%
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-end gap-x-3 gap-y-1">
            <span
              className={[
                "font-black tracking-[-0.04em]",
                featured
                  ? "text-4xl text-white sm:text-5xl"
                  : "text-3xl text-slate-950 sm:text-4xl",
              ].join(" ")}
            >
              {formatRupiah(service.promoPrice)}
            </span>
          </div>

          <p
            className={[
              "mt-2 text-sm font-semibold",
              featured
                ? "text-teal-200"
                : "text-teal-700",
            ].join(" ")}
          >
            Hemat {formatRupiah(saving)} dari harga normal
          </p>
        </div>

        <div className="mt-7">
          <p
            className={[
              "text-sm font-black uppercase tracking-[0.13em]",
              featured
                ? "text-slate-300"
                : "text-slate-700",
            ].join(" ")}
          >
            Yang kamu dapatkan
          </p>

          <ul
            className={[
              "mt-4 grid gap-3",
              featured
                ? "sm:grid-cols-2"
                : "grid-cols-1",
            ].join(" ")}
          >
            {service.features.map((feature) => (
              <li
                key={feature}
                className={[
                  "flex min-w-0 gap-3 rounded-2xl",
                  featured
                    ? "bg-white/[0.035] p-3.5"
                    : "py-1",
                ].join(" ")}
              >
                <CheckIcon featured={featured} />

                <span
                  className={[
                    "min-w-0 break-words text-sm leading-6",
                    featured
                      ? "text-slate-200"
                      : "text-slate-600",
                  ].join(" ")}
                >
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={[
            "mt-7 rounded-2xl border p-4",
            featured
              ? "border-white/10 bg-slate-950/20"
              : "border-teal-100 bg-teal-50/70",
          ].join(" ")}
        >
          <p
            className={[
              "text-xs font-black uppercase tracking-[0.13em]",
              featured
                ? "text-teal-300"
                : "text-teal-700",
            ].join(" ")}
          >
            Sistem pembayaran
          </p>

          <p
            className={[
              "mt-2 text-sm leading-6",
              featured
                ? "text-slate-300"
                : "text-slate-600",
            ].join(" ")}
          >
            {service.payment}
          </p>
        </div>

        <p
          className={[
            "mt-4 text-xs leading-5",
            featured
              ? "text-slate-400"
              : "text-slate-500",
          ].join(" ")}
        >
          {service.note}
        </p>

        <div className="mt-auto pt-7">
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className={[
              "group/button flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-center font-black transition duration-300",
              featured
                ? "bg-emerald-500 text-white shadow-[0_18px_35px_-18px_rgba(16,185,129,0.85)] hover:bg-emerald-400"
                : "bg-slate-950 text-white shadow-[0_18px_35px_-20px_rgba(15,23,42,0.7)] hover:bg-teal-700",
            ].join(" ")}
          >
            <span>Konsultasi Paket Ini</span>

            <span className="transition-transform duration-300 group-hover/button:translate-x-1">
              <ArrowIcon />
            </span>
          </a>

          <p
            className={[
              "mt-3 text-center text-xs font-semibold",
              featured
                ? "text-slate-500"
                : "text-slate-400",
            ].join(" ")}
          >
            Cek kebutuhan dan deadline sebelum memesan
          </p>
        </div>
      </div>
    </article>
  );
}