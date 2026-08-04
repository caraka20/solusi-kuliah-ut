import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { LegalDialogs } from "@/components/legal-dialogs";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-slate-950 pb-24 pt-14 text-white md:pb-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_.8fr_.8fr] lg:px-8">
        <div>
          <div className="inline-flex rounded-2xl bg-white p-3"><BrandMark compact /></div>
          <p className="mt-5 max-w-lg leading-7 text-slate-300">{siteConfig.slogan} Pendampingan Tuton, KARIL, dan Metode Penelitian dengan konsultasi langsung melalui WhatsApp.</p>
        </div>
        <div><h3 className="font-black">Kontak</h3><div className="mt-4 grid gap-3 text-sm text-slate-300"><a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp: {siteConfig.whatsappDisplay}</a><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><a href={siteConfig.tiktokUrl} target="_blank" rel="noreferrer">TikTok: {siteConfig.tiktokHandle}</a><span>{siteConfig.hours}</span></div></div>
        <div><h3 className="font-black">Navigasi</h3><div className="mt-4 grid gap-3 text-sm text-slate-300"><Link href="/">Beranda</Link><Link href="/tuton">Tuton</Link><Link href="/karil">KARIL</Link><Link href="/metode-penelitian">Metode Penelitian</Link><Link href="/testimoni">Testimoni</Link><Link href="/artikel">Artikel</Link></div></div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-5 border-t border-white/10 px-4 pt-8 sm:px-6 lg:px-8">
        <LegalDialogs />
        <p className="text-xs leading-6 text-slate-500">Layanan diposisikan sebagai pendampingan akademik, review, penyuntingan, dan bahan belajar. Mahasiswa tetap bertanggung jawab atas penggunaan serta pengumpulan sesuai ketentuan institusi.</p>
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} Solusi Kuliah UT.</p>
      </div>
    </footer>
  );
}
