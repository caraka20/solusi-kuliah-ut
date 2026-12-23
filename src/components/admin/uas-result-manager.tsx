"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";

import {
  ImagePlus,
  Loader2,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";

import {
  closeAdminAlert,
  confirmAdmin,
  showAdminError,
  showAdminLoading,
  showAdminSuccess,
  showAdminWarning,
} from "@/lib/admin-alert";

import type {
  UasResult,
} from "@/types/uas-result";

type SelectedImage = {
  key: string;
  file: File;
  preview: string;
};

const MAX_FILES = 20;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

function formatBytes(value: number) {
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
  return `${(value / 1024 / 1024).toFixed(2)} MB`;
}

export function UasResultManager() {
  const [selected, setSelected] = useState<SelectedImage[]>([]);
  const selectedRef = useRef<SelectedImage[]>([]);
  const [items, setItems] = useState<UasResult[]>([]);
  const [label, setLabel] = useState("");
  const [program, setProgram] = useState("");
  const [period, setPeriod] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingItems, setLoadingItems] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);

  useEffect(() => {
    return () => {
      for (const item of selectedRef.current) {
        URL.revokeObjectURL(item.preview);
      }
    };
  }, []);

  async function loadItems(silent = false) {
    try {
      setLoadingItems(true);

      const response = await fetch(
        "/api/admin/testimonials/uas",
        { cache: "no-store" },
      );

      const data = (await response.json()) as {
        items?: UasResult[];
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Gagal mengambil data UAS.");
      }

      setItems(data.items || []);
    } catch (error) {
      if (!silent) {
        await showAdminError(
          "Data UAS gagal dimuat",
          error instanceof Error
            ? error.message
            : "Tidak dapat mengambil daftar hasil UAS.",
        );
      }
    } finally {
      setLoadingItems(false);
    }
  }

  useEffect(() => {
    void loadItems();
  }, []);

  function addFiles(files: FileList | File[]) {
    const incoming = Array.from(files);
    const valid = incoming.filter(
      (file) =>
        ["image/jpeg", "image/png", "image/webp"].includes(file.type) &&
        file.size <= MAX_FILE_SIZE,
    );

    if (valid.length !== incoming.length) {
      void showAdminWarning(
        "Sebagian file dilewati",
        "Hanya PNG, JPG/JPEG, dan WebP maksimal 10 MB per gambar yang dapat diupload.",
      );
    }

    setSelected((current) => {
      const existing = new Set(current.map((item) => item.key));
      const additions: SelectedImage[] = [];

      for (const file of valid) {
        const key = [file.name, file.size, file.lastModified].join("-");
        if (existing.has(key)) continue;
        if (current.length + additions.length >= MAX_FILES) break;

        additions.push({
          key,
          file,
          preview: URL.createObjectURL(file),
        });
      }

      return [...current, ...additions];
    });
  }

  function handleInput(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) addFiles(event.target.files);
    event.target.value = "";
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    addFiles(event.dataTransfer.files);
  }

  function removeSelected(key: string) {
    setSelected((current) => {
      const found = current.find((item) => item.key === key);
      if (found) URL.revokeObjectURL(found.preview);
      return current.filter((item) => item.key !== key);
    });
  }

  function clearSelected() {
    for (const item of selectedRef.current) {
      URL.revokeObjectURL(item.preview);
    }
    selectedRef.current = [];
    setSelected([]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (selected.length === 0) {
      await showAdminWarning(
        "Belum ada gambar",
        "Pilih minimal satu screenshot hasil nilai UAS.",
      );
      return;
    }

    const totalSize = selected.reduce(
      (total, item) => total + item.file.size,
      0,
    );

    const confirmed = await confirmAdmin({
      title: `Upload ${selected.length} hasil UAS?`,
      text: `Total ukuran awal ${formatBytes(totalSize)}. Gambar akan dioptimalkan ke WebP lalu disimpan ke database.`,
      confirmText: "Ya, upload",
      cancelText: "Periksa lagi",
      icon: "question",
    });

    if (!confirmed) return;

    try {
      setLoading(true);
      showAdminLoading(
        "Mengupload hasil UAS",
        "Gambar sedang dioptimalkan dan disimpan. Jangan tutup halaman.",
      );

      const formData = new FormData();
      formData.append("label", label.trim());
      formData.append("program", program.trim());
      formData.append("period", period.trim());

      for (const item of selected) {
        formData.append("files", item.file);
      }

      const response = await fetch(
        "/api/admin/testimonials/uas",
        {
          method: "POST",
          body: formData,
        },
      );

      const data = (await response.json()) as {
        error?: string;
        uploaded?: { id: string }[];
        failed?: { name: string; error: string }[];
      };

      closeAdminAlert();

      if (!response.ok) {
        throw new Error(data.error || "Upload gagal.");
      }

      const uploadedCount = data.uploaded?.length ?? selected.length;
      const failedCount = data.failed?.length ?? 0;

      setLabel("");
      setProgram("");
      setPeriod("");
      clearSelected();
      await loadItems(true);

      if (failedCount > 0) {
        await showAdminWarning(
          `${uploadedCount} berhasil, ${failedCount} gagal`,
          "Gambar yang berhasil sudah masuk database.",
        );
      } else {
        await showAdminSuccess(
          `${uploadedCount} hasil UAS berhasil diupload`,
          "Hasil UAS langsung tersedia untuk calon customer tanpa redeploy.",
        );
      }
    } catch (error) {
      closeAdminAlert();
      await showAdminError(
        "Upload UAS gagal",
        error instanceof Error
          ? error.message
          : "Tidak dapat mengupload hasil UAS.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function deleteItem(item: UasResult) {
    const confirmed = await confirmAdmin({
      title: "Hapus hasil UAS?",
      text: `“${item.label}” akan dihapus permanen dari database.`,
      confirmText: "Ya, hapus",
      cancelText: "Batal",
      icon: "warning",
      destructive: true,
    });

    if (!confirmed) return;

    try {
      setDeletingId(item.id);
      showAdminLoading("Menghapus hasil UAS", "Sedang memperbarui database...");

      const response = await fetch(
        "/api/admin/testimonials/uas",
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ids: [item.id] }),
        },
      );

      const data = (await response.json()) as {
        error?: string;
      };

      closeAdminAlert();

      if (!response.ok) {
        throw new Error(data.error || "Gagal menghapus hasil UAS.");
      }

      setItems((current) => current.filter((stored) => stored.id !== item.id));
      await showAdminSuccess("Hasil UAS dihapus", "Data sudah dihapus dari database.");
    } catch (error) {
      closeAdminAlert();
      await showAdminError(
        "Gagal menghapus",
        error instanceof Error
          ? error.message
          : "Tidak dapat menghapus hasil UAS.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <label className="grid gap-2">
            <span className="text-sm font-black text-slate-700">Judul / Label</span>
            <input
              value={label}
              onChange={(event) => setLabel(event.target.value)}
              placeholder="Contoh: Hasil UAS Customer"
              maxLength={120}
              className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-black text-slate-700">Program Studi</span>
            <input
              value={program}
              onChange={(event) => setProgram(event.target.value)}
              placeholder="Contoh: S1 Manajemen"
              maxLength={120}
              className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-black text-slate-700">Periode</span>
            <input
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
              placeholder="Contoh: 2025/2026 Genap"
              maxLength={80}
              className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>
        </div>

        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold leading-6 text-amber-900">
          Gunakan bukti hasil yang benar-benar sah. Samarkan NIM, nama lengkap, email, atau data pribadi mahasiswa jika tidak ada izin untuk menampilkannya.
        </div>

        <label
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          className="mt-5 flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed border-slate-300 bg-white px-6 py-8 text-center transition hover:border-brand-400 hover:bg-brand-50/40"
        >
          <UploadCloud className="h-10 w-10 text-brand-700" />
          <p className="mt-3 font-black text-slate-950">Pilih atau tarik screenshot hasil UAS</p>
          <p className="mt-1 text-sm font-semibold text-slate-500">PNG, JPG, JPEG, WebP · maksimal 10 MB per gambar · maksimal 20 gambar</p>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple
            onChange={handleInput}
            className="sr-only"
          />
        </label>

        {selected.length > 0 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {selected.map((item) => (
              <div key={item.key} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="relative aspect-[16/10] bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.preview} alt={item.file.name} className="h-full w-full object-contain" />
                  <button
                    type="button"
                    onClick={() => removeSelected(item.key)}
                    className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-slate-950/80 text-white"
                    aria-label="Hapus pilihan"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-3">
                  <p className="truncate text-sm font-black text-slate-800">{item.file.name}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">{formatBytes(item.file.size)}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || selected.length === 0}
          className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-brand-700 px-5 py-3 font-black text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
          Upload Hasil UAS
        </button>
      </form>

      <div>
        <h3 className="text-xl font-black text-slate-950">Hasil UAS Tersimpan</h3>
        <p className="mt-1 text-sm font-semibold text-slate-500">{items.length} gambar tersimpan di database.</p>

        {loadingItems ? (
          <div className="mt-5 flex min-h-32 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50">
            <Loader2 className="h-6 w-6 animate-spin text-brand-700" />
          </div>
        ) : items.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
            <p className="font-bold text-slate-500">Belum ada hasil UAS.</p>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[16/10] bg-slate-100">
                  <Image src={item.image} alt={item.label} fill className="object-contain" sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
                <div className="p-4">
                  <p className="font-black text-slate-950">{item.label}</p>
                  {item.program && <p className="mt-1 text-sm font-semibold text-slate-600">{item.program}</p>}
                  {item.period && <p className="mt-1 text-xs font-semibold text-slate-500">{item.period}</p>}
                  <button
                    type="button"
                    disabled={deletingId === item.id}
                    onClick={() => void deleteItem(item)}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-black text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
                  >
                    {deletingId === item.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
