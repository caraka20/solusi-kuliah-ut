"use client";

import { FormEvent, useState } from "react";
import { programs } from "@/data/programs";
import { services } from "@/data/services";
import { createWhatsAppUrl } from "@/lib/whatsapp";

const inputClass = "min-w-0 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100 sm:text-base";

export function ConsultationForm({ source = "FORM" }: { source?: string }) {
  const [service, setService] = useState(services[0].name);
  const [program, setProgram] = useState("");
  const [semester, setSemester] = useState("");
  const [deadline, setDeadline] = useState("");
  const [note, setNote] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = createWhatsAppUrl({ service, program, semester, deadline, note, source });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} className="grid min-w-0 gap-4 rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-xl shadow-slate-950/5 sm:p-7">
      <div>
        <p className="text-xl font-black text-slate-950">Konsultasi singkat</p>
        <p className="mt-1.5 text-sm leading-6 text-slate-500">Pilih kebutuhanmu. Detailnya otomatis dirangkai menjadi pesan WhatsApp.</p>
      </div>
      <label className="grid min-w-0 gap-2 text-sm font-bold text-slate-700">
        Layanan
        <select value={service} onChange={(event) => setService(event.target.value)} className={inputClass}>
          {services.map((item) => <option key={item.id}>{item.name}</option>)}
        </select>
      </label>
      <label className="grid min-w-0 gap-2 text-sm font-bold text-slate-700">
        Program studi
        <select value={program} onChange={(event) => setProgram(event.target.value)} className={inputClass}>
          <option value="">Pilih program studi</option>
          {programs.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <label className="grid min-w-0 gap-2 text-sm font-bold text-slate-700">
          Semester
          <select value={semester} onChange={(event) => setSemester(event.target.value)} className={inputClass}>
            <option value="">Pilih semester</option>
            {Array.from({ length: 8 }, (_, index) => String(index + 1)).map((item) => <option key={item} value={item}>Semester {item}</option>)}
          </select>
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-bold text-slate-700">
          Deadline
          <input type="date" value={deadline} onChange={(event) => setDeadline(event.target.value)} className={inputClass} />
        </label>
      </div>
      <label className="grid min-w-0 gap-2 text-sm font-bold text-slate-700">
        Catatan singkat
        <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={3} maxLength={500} placeholder="Contoh: 6 mata kuliah, periode 2026.1" className={`${inputClass} resize-none`} />
      </label>
      <button type="submit" className="min-h-14 rounded-2xl bg-emerald-600 px-5 py-4 font-extrabold text-white shadow-lg shadow-emerald-700/15 transition hover:bg-emerald-700">
        Chat WhatsApp
      </button>
    </form>
  );
}
