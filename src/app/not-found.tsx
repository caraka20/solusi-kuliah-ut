import Link from "next/link";

import { pageTitle } from "@/components/service-page";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-7xl flex-col items-start justify-center px-4 py-16 sm:px-6 lg:px-8">
      <h1 className={`${pageTitle} max-w-3xl`}>Halaman tidak ditemukan.</h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
        Mungkin artikel sesi sudah dinonaktifkan atau alamatnya berubah.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex min-h-14 items-center rounded-2xl bg-navy px-6 font-bold text-white transition-colors hover:bg-slate-950"
      >
        Kembali ke beranda
      </Link>
    </section>
  );
}
