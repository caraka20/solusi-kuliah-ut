"use client";

import { ReactNode, useState } from "react";

type LegalType = "terms" | "privacy" | "revision" | "refund";

const content: Record<LegalType, { title: string; body: ReactNode }> = {
  terms: {
    title: "Syarat & Ketentuan",
    body: <><p>Harga final, ruang lingkup, deadline, bahan, dan jadwal disepakati melalui WhatsApp sebelum pembayaran.</p><p>Mahasiswa tetap bertanggung jawab memahami, menyesuaikan, mengikuti TUWEB, mengisi kehadiran, menjaga akun, dan mengumpulkan pekerjaan sendiri.</p></>
  },
  privacy: {
    title: "Kebijakan Privasi",
    body: <><p>Identitas, dokumen, dan percakapan dijaga kerahasiaannya. Bukti yang dipublikasikan harus disamarkan dan tidak ditampilkan tanpa izin.</p><p>Data pada form digunakan untuk membuka percakapan WhatsApp dan tidak dipublikasikan.</p></>
  },
  revision: {
    title: "Kebijakan Revisi",
    body: <><p>Free revisi berlaku sampai deadline tugas, terutama jika nilai di bawah 80, serta mengikuti instruksi awal atau catatan tutor.</p><p>Perubahan topik, soal baru, atau permintaan di luar kesepakatan dapat dikenakan biaya tambahan.</p></>
  },
  refund: {
    title: "Kebijakan Refund",
    body: <><p>Refund 100% berlaku jika pekerjaan belum dimulai. Refund 50% dapat diajukan sesuai ketentuan apabila pekerjaan sudah dimulai namun melewati deadline yang disepakati, atau hasil di bawah 80 ketika revisi tidak lagi memungkinkan.</p><p>Kebijakan tidak berlaku jika bahan terlambat dikirim, instruksi berubah, atau informasi awal tidak lengkap.</p></>
  }
};

export function LegalDialogs() {
  const [active, setActive] = useState<LegalType | null>(null);
  return (
    <>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-400">
        {(Object.keys(content) as LegalType[]).map((key) => <button key={key} type="button" onClick={() => setActive(key)} className="hover:text-white">{content[key].title}</button>)}
      </div>
      {active && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/80 p-4" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <div className="max-h-[80vh] w-full max-w-xl overflow-auto rounded-3xl bg-white p-6 text-slate-800 shadow-2xl sm:p-8" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-4"><h2 className="text-2xl font-black text-slate-950">{content[active].title}</h2><button type="button" onClick={() => setActive(null)} className="rounded-full bg-slate-100 px-3 py-1.5 font-black">×</button></div>
            <div className="mt-5 grid gap-4 leading-7 text-slate-600">{content[active].body}</div>
          </div>
        </div>
      )}
    </>
  );
}
