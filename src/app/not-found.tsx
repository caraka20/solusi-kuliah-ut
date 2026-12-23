import Link from "next/link";

export default function NotFound() {
  return <section className="grid min-h-[60vh] place-items-center bg-slate-50 px-4 text-center"><div><p className="text-sm font-extrabold uppercase tracking-widest text-brand-700">404</p><h1 className="mt-3 text-4xl font-black text-slate-950">Halaman tidak ditemukan.</h1><p className="mt-4 text-slate-600">Mungkin artikel sesi sudah dinonaktifkan atau URL-nya berubah.</p><Link href="/" className="mt-7 inline-flex rounded-2xl bg-slate-950 px-5 py-3 font-extrabold text-white">Kembali ke Beranda</Link></div></section>;
}
