import Image from "next/image";
import Link from "next/link";
import { ConsultationForm } from "@/components/consultation-form";
import { siteConfig } from "@/data/site";

const benefits = ["Harga transparan", "Revisi sesuai syarat", "Privasi dijaga", "Buka setiap hari"];

export function Hero() {
  return (
    <section id="beranda" className="w-full overflow-hidden bg-[radial-gradient(circle_at_top_left,#dff7f4_0,transparent_38%),linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)]">
      <div className="mx-auto grid w-full max-w-7xl min-w-0 items-center gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:px-8 lg:py-24">
        <div className="min-w-0">
          <span className="inline-flex max-w-full items-center rounded-full border border-teal-200 bg-teal-50 px-3.5 py-2 text-center text-xs font-extrabold leading-5 text-teal-800 sm:px-4 sm:text-sm">
            Didukung tim alumni UT • Berpengalaman sejak {siteConfig.since}
          </span>
          <h1 className="mt-5 max-w-4xl break-words text-[2.15rem] font-black leading-[1.08] tracking-[-0.035em] text-slate-950 sm:mt-6 sm:text-5xl lg:text-6xl">
            Pendampingan kuliah UT yang lebih <span className="text-teal-700">terarah</span> dan mudah dipantau.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            Tuton lengkap satu semester, KARIL, dan Metode Penelitian dengan konsultasi ramah, proses rapi, serta bukti hasil yang bisa kamu cek.
          </p>
          <p className="mt-4 text-lg font-extrabold leading-7 text-slate-900 sm:text-xl">{siteConfig.slogan}</p>
          <div className="mt-7 grid w-full gap-3 min-[430px]:grid-cols-2 sm:mt-8 sm:flex sm:flex-wrap">
            <Link href="#konsultasi" className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-emerald-600 px-5 py-3.5 text-center font-extrabold text-white shadow-lg shadow-emerald-700/15 transition hover:bg-emerald-700 sm:px-6">
              Chat WhatsApp
            </Link>
            <Link href="/tuton" className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-center font-extrabold text-slate-800 transition hover:border-teal-500 hover:text-teal-700 sm:px-6">
              Lihat Paket Tuton
            </Link>
          </div>
          <div className="mt-7 grid max-w-2xl grid-cols-1 gap-3 min-[390px]:grid-cols-2 sm:mt-9 sm:grid-cols-4">
            {benefits.map((item) => (
              <div key={item} className="flex min-h-[64px] items-center rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-bold leading-5 text-slate-700 shadow-sm">
                <span className="mr-2 text-teal-700">✓</span>{item}
              </div>
            ))}
          </div>
          <div className="relative mx-auto mt-8 max-w-lg lg:mt-10 lg:max-w-xl">
            <Image src="/illustrations/hero-academic.svg" alt="Ilustrasi pendampingan kuliah UT" width={720} height={440} className="h-auto w-full" priority />
          </div>
        </div>
        <div id="konsultasi" className="min-w-0 scroll-mt-36">
          <ConsultationForm source="HERO-FORM" />
        </div>
      </div>
    </section>
  );
}
