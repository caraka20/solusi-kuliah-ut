"use client";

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
  Images,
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

type SelectedImage = {
  key:
    string;

  file:
    File;

  preview:
    string;
};

type StoredTestimonial = {
  id:
    string;

  label:
    string;

  image:
    string;

  width:
    number;

  height:
    number;

  sizeBytes:
    number;

  createdAt:
    string;
};

type UploadResponse = {
  ok?:
    boolean;

  message?:
    string;

  error?:
    string;

  uploaded?: {
    id:
      string;

    label:
      string;

    image:
      string;

    width:
      number;

    height:
      number;

    sizeBytes:
      number;

    originalSizeBytes?:
      number;
  }[];

  failed?: {
    name:
      string;

    error:
      string;
  }[];
};

const MAX_FILES =
  20;

const MAX_FILE_SIZE =
  10 * 1024 * 1024;

function formatBytes(
  value:
    number,
) {
  if (
    value <
    1024
  ) {
    return `${value} B`;
  }

  if (
    value <
    1024 *
      1024
  ) {
    return `${(
      value /
      1024
    ).toFixed(
      1,
    )} KB`;
  }

  return `${(
    value /
    1024 /
    1024
  ).toFixed(
    2,
  )} MB`;
}

export function TestimonialManager() {
  const [
    selected,
    setSelected,
  ] =
    useState<
      SelectedImage[]
    >([]);

  const selectedRef =
    useRef<
      SelectedImage[]
    >([]);

  const [
    items,
    setItems,
  ] =
    useState<
      StoredTestimonial[]
    >([]);

  const [
    label,
    setLabel,
  ] =
    useState("");

  const [
    loading,
    setLoading,
  ] =
    useState(
      false,
    );

  const [
    loadingItems,
    setLoadingItems,
  ] =
    useState(
      true,
    );

  const [
    deletingId,
    setDeletingId,
  ] =
    useState<
      string | null
    >(
      null,
    );

  /**
   * Simpan versi terbaru selected
   * untuk cleanup saat component
   * benar-benar unmount.
   */
  useEffect(() => {
    selectedRef.current =
      selected;
  }, [
    selected,
  ]);

  useEffect(() => {
    return () => {
      for (
        const item
        of selectedRef.current
      ) {
        URL.revokeObjectURL(
          item.preview,
        );
      }
    };
  }, []);

  /**
   * =====================================
   * LOAD DATA
   * =====================================
   */

  async function loadItems({
    silent =
      false,
  }: {
    silent?:
      boolean;
  } = {}) {
    try {
      setLoadingItems(
        true,
      );

      const response =
        await fetch(
          "/api/admin/testimonials/chat",
          {
            cache:
              "no-store",
          },
        );

      const data =
        (await response.json()) as {
          items?:
            StoredTestimonial[];

          error?:
            string;
        };

      if (
        !response.ok
      ) {
        throw new Error(
          data.error ||
            "Gagal mengambil data.",
        );
      }

      setItems(
        data.items ||
          [],
      );
    } catch (
      loadError
    ) {
      if (
        !silent
      ) {
        await showAdminError(
          "Data gagal dimuat",
          loadError instanceof
            Error
            ? loadError.message
            : "Tidak dapat mengambil daftar testimoni.",
        );
      }
    } finally {
      setLoadingItems(
        false,
      );
    }
  }

  useEffect(() => {
    void loadItems();
  }, []);

  /**
   * =====================================
   * ADD FILES
   * =====================================
   */

  function addFiles(
    fileList:
      | FileList
      | File[],
  ) {
    const incoming =
      Array.from(
        fileList,
      );

    const invalidFiles =
      incoming.filter(
        (
          file,
        ) =>
          ![
            "image/jpeg",
            "image/png",
            "image/webp",
          ].includes(
            file.type,
          ) ||
          file.size >
            MAX_FILE_SIZE,
      );

    const validFiles =
      incoming.filter(
        (
          file,
        ) =>
          [
            "image/jpeg",
            "image/png",
            "image/webp",
          ].includes(
            file.type,
          ) &&
          file.size <=
            MAX_FILE_SIZE,
      );

    if (
      invalidFiles.length >
      0
    ) {
      void showAdminWarning(
        `${invalidFiles.length} file dilewati`,
        "Hanya PNG, JPG/JPEG, dan WebP maksimal 10 MB per gambar yang dapat diupload.",
      );
    }

    setSelected(
      (
        current,
      ) => {
        const existing =
          new Set(
            current.map(
              (
                item,
              ) =>
                item.key,
            ),
          );

        const additions:
          SelectedImage[] =
          [];

        for (
          const file
          of validFiles
        ) {
          const key =
            [
              file.name,
              file.size,
              file.lastModified,
            ].join(
              "-",
            );

          if (
            existing.has(
              key,
            )
          ) {
            continue;
          }

          if (
            current.length +
              additions.length >=
            MAX_FILES
          ) {
            break;
          }

          additions.push({
            key,

            file,

            preview:
              URL.createObjectURL(
                file,
              ),
          });
        }

        if (
          current.length +
            validFiles.length >
          MAX_FILES
        ) {
          void showAdminWarning(
            "Maksimal 20 gambar",
            "Sebagian gambar tidak ditambahkan karena batas bulk upload adalah 20 gambar.",
          );
        }

        return [
          ...current,
          ...additions,
        ];
      },
    );
  }

  function handleInput(
    event:
      ChangeEvent<HTMLInputElement>,
  ) {
    if (
      event.target.files
    ) {
      addFiles(
        event.target.files,
      );
    }

    event.target.value =
      "";
  }

  function handleDrop(
    event:
      DragEvent<HTMLLabelElement>,
  ) {
    event.preventDefault();

    addFiles(
      event.dataTransfer.files,
    );
  }

  /**
   * =====================================
   * REMOVE PREVIEW
   * =====================================
   */

  function removeSelected(
    key:
      string,
  ) {
    setSelected(
      (
        current,
      ) => {
        const found =
          current.find(
            (
              item,
            ) =>
              item.key ===
              key,
          );

        if (
          found
        ) {
          URL.revokeObjectURL(
            found.preview,
          );
        }

        return current.filter(
          (
            item,
          ) =>
            item.key !==
            key,
        );
      },
    );
  }

  function clearSelectedImmediately() {
    for (
      const item
      of selectedRef.current
    ) {
      URL.revokeObjectURL(
        item.preview,
      );
    }

    selectedRef.current =
      [];

    setSelected(
      [],
    );
  }

  async function handleClearSelected() {
    if (
      selected.length ===
      0
    ) {
      return;
    }

    const confirmed =
      await confirmAdmin({
        title:
          "Hapus semua pilihan?",

        text:
          `${selected.length} gambar akan dihapus dari daftar upload. Gambar yang sudah tersimpan di database tidak terpengaruh.`,

        confirmText:
          "Ya, hapus pilihan",

        cancelText:
          "Batal",

        icon:
          "warning",

        destructive:
          true,
      });

    if (
      confirmed
    ) {
      clearSelectedImmediately();
    }
  }

  /**
   * =====================================
   * UPLOAD
   * =====================================
   */

  async function handleSubmit(
    event:
      FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (
      selected.length ===
      0
    ) {
      await showAdminWarning(
        "Belum ada gambar",
        "Pilih minimal satu screenshot testimoni terlebih dahulu.",
      );

      return;
    }

    const totalSize =
      selected.reduce(
        (
          total,
          item,
        ) =>
          total +
          item.file.size,
        0,
      );

    const confirmed =
      await confirmAdmin({
        title:
          `Upload ${selected.length} testimoni?`,

        text:
          `Total ukuran awal ${formatBytes(
            totalSize,
          )}. Gambar akan dioptimalkan ke WebP sebelum disimpan ke database.`,

        confirmText:
          "Ya, upload",

        cancelText:
          "Periksa lagi",

        icon:
          "question",
      });

    if (
      !confirmed
    ) {
      return;
    }

    try {
      setLoading(
        true,
      );

      showAdminLoading(
        "Mengupload testimoni",
        "Gambar sedang dioptimalkan dan disimpan ke database. Jangan tutup halaman.",
      );

      const formData =
        new FormData();

      formData.append(
        "label",
        label.trim(),
      );

      for (
        const item
        of selected
      ) {
        formData.append(
          "files",
          item.file,
        );
      }

      const response =
        await fetch(
          "/api/admin/testimonials/chat",
          {
            method:
              "POST",

            body:
              formData,
          },
        );

      const data =
        (await response.json()) as
          UploadResponse;

      closeAdminAlert();

      if (
        !response.ok
      ) {
        throw new Error(
          data.error ||
            "Upload gagal.",
        );
      }

      const uploadedCount =
        data.uploaded?.length ??
        selected.length;

      const failedCount =
        data.failed?.length ??
        0;

      setLabel(
        "",
      );

      clearSelectedImmediately();

      await loadItems({
        silent:
          true,
      });

      if (
        failedCount >
        0
      ) {
        await showAdminWarning(
          `${uploadedCount} berhasil, ${failedCount} gagal`,
          "Gambar yang berhasil sudah masuk database. Periksa kembali file yang gagal.",
        );
      } else {
        await showAdminSuccess(
          `${uploadedCount} testimoni berhasil diupload`,
          "Testimoni baru sudah tersimpan dan siap tampil di website.",
        );
      }
    } catch (
      uploadError
    ) {
      closeAdminAlert();

      await showAdminError(
        "Upload gagal",
        uploadError instanceof
          Error
          ? uploadError.message
          : "Tidak dapat mengupload testimoni.",
      );
    } finally {
      setLoading(
        false,
      );
    }
  }

  /**
   * =====================================
   * DELETE STORED TESTIMONIAL
   * =====================================
   */

  async function deleteItem(
    item:
      StoredTestimonial,
  ) {
    const confirmed =
      await confirmAdmin({
        title:
          "Hapus testimoni?",

        text:
          `“${item.label}” akan dihapus permanen dari database dan tidak lagi tampil di website.`,

        confirmText:
          "Ya, hapus",

        cancelText:
          "Batal",

        icon:
          "warning",

        destructive:
          true,
      });

    if (
      !confirmed
    ) {
      return;
    }

    try {
      setDeletingId(
        item.id,
      );

      showAdminLoading(
        "Menghapus testimoni",
        "Sedang memperbarui database...",
      );

      const response =
        await fetch(
          "/api/admin/testimonials/chat",
          {
            method:
              "DELETE",

            headers: {
              "Content-Type":
                "application/json",
            },

            body:
              JSON.stringify({
                ids: [
                  item.id,
                ],
              }),
          },
        );

      const data =
        (await response.json()) as {
          ok?:
            boolean;

          deleted?:
            number;

          error?:
            string;

          message?:
            string;
        };

      closeAdminAlert();

      if (
        !response.ok
      ) {
        throw new Error(
          data.error ||
            "Gagal menghapus testimoni.",
        );
      }

      setItems(
        (
          current,
        ) =>
          current.filter(
            (
              storedItem,
            ) =>
              storedItem.id !==
              item.id,
          ),
      );

      await showAdminSuccess(
        "Testimoni dihapus",
        "Data sudah dihapus dari database.",
      );
    } catch (
      deleteError
    ) {
      closeAdminAlert();

      await showAdminError(
        "Gagal menghapus",
        deleteError instanceof
          Error
          ? deleteError.message
          : "Tidak dapat menghapus testimoni.",
      );
    } finally {
      setDeletingId(
        null,
      );
    }
  }

  return (
    <div className="space-y-8">
      {/* ================================= */}
      {/* UPLOAD FORM */}
      {/* ================================= */}

      <form
        onSubmit={
          handleSubmit
        }
        className="space-y-5"
      >
        <div>
          <label
            htmlFor="testimonial-label"
            className="text-sm font-black text-slate-800"
          >
            Label
          </label>

          <input
            id="testimonial-label"
            value={
              label
            }
            onChange={(
              event,
            ) =>
              setLabel(
                event.target.value,
              )
            }
            placeholder="Contoh: Customer Manajemen"
            maxLength={
              100
            }
            className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 px-4 text-slate-950 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />

          <p className="mt-2 text-xs leading-5 text-slate-500">
            Opsional. Jika upload
            banyak gambar, sistem
            menambahkan nomor otomatis.
          </p>
        </div>

        <label
          onDrop={
            handleDrop
          }
          onDragOver={(
            event,
          ) =>
            event.preventDefault()
          }
          className="flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center transition hover:border-brand-400 hover:bg-brand-50"
        >
          <input
            type="file"
            multiple
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={
              handleInput
            }
          />

          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm">
            <Images className="h-7 w-7" />
          </div>

          <p className="mt-4 font-black text-slate-950">
            Pilih atau drag
            screenshot ke sini
          </p>

          <p className="mt-2 text-sm text-slate-500">
            PNG, JPG, atau WebP ·
            maksimal 20 gambar ·
            10 MB per gambar
          </p>

          <span className="mt-4 rounded-xl bg-slate-950 px-4 py-2 text-sm font-black text-white">
            Pilih Gambar
          </span>
        </label>

        {/* ================================= */}
        {/* SELECTED PREVIEW */}
        {/* ================================= */}

        {selected.length >
          0 && (
          <div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-black text-slate-950">
                  {
                    selected.length
                  }{" "}
                  gambar dipilih
                </p>

                <p className="mt-1 text-xs font-semibold text-slate-400">
                  Total{" "}
                  {formatBytes(
                    selected.reduce(
                      (
                        total,
                        item,
                      ) =>
                        total +
                        item.file
                          .size,
                      0,
                    ),
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  void handleClearSelected()
                }
                className="text-sm font-black text-rose-600 transition hover:text-rose-700"
              >
                Hapus Semua
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {selected.map(
                (
                  item,
                ) => (
                  <div
                    key={
                      item.key
                    }
                    className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        item.preview
                      }
                      alt={
                        item.file.name
                      }
                      className="aspect-[9/16] w-full bg-slate-100 object-cover object-top"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        removeSelected(
                          item.key,
                        )
                      }
                      aria-label={`Hapus ${item.file.name} dari pilihan`}
                      className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-slate-950/80 text-white shadow-lg transition hover:bg-rose-600"
                    >
                      <X className="h-4 w-4" />
                    </button>

                    <div className="p-3">
                      <p className="truncate text-xs font-bold text-slate-700">
                        {
                          item.file.name
                        }
                      </p>

                      <p className="mt-1 text-[11px] text-slate-400">
                        {formatBytes(
                          item.file.size,
                        )}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={
            loading ||
            selected.length ===
              0
          }
          className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 font-black text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />

              Memproses...
            </>
          ) : (
            <>
              <UploadCloud className="h-5 w-5" />

              Upload{" "}
              {
                selected.length
              }{" "}
              Testimoni
            </>
          )}
        </button>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-500">
          Gambar akan dioptimalkan
          menjadi WebP sebelum
          disimpan langsung ke
          database. File asli tidak
          disimpan.
        </div>
      </form>

      {/* ================================= */}
      {/* STORED TESTIMONIAL */}
      {/* ================================= */}

      <section className="border-t border-slate-200 pt-8">
        <div className="flex items-center gap-3">
          <ImagePlus className="h-5 w-5 text-brand-700" />

          <h3 className="text-xl font-black text-slate-950">
            Testimoni Tersimpan
          </h3>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-500">
            {
              items.length
            }
          </span>
        </div>

        {loadingItems ? (
          <div className="grid min-h-40 place-items-center">
            <div className="text-center">
              <Loader2 className="mx-auto h-6 w-6 animate-spin text-brand-700" />

              <p className="mt-3 text-sm font-semibold text-slate-400">
                Memuat testimoni...
              </p>
            </div>
          </div>
        ) : items.length ===
          0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <Images className="mx-auto h-8 w-8 text-slate-300" />

            <p className="mt-3 text-sm font-bold text-slate-600">
              Belum ada testimoni
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Screenshot yang diupload
              akan tampil di sini.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {items.map(
              (
                item,
              ) => (
                <article
                  key={
                    item.id
                  }
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      item.image
                    }
                    alt={
                      item.label
                    }
                    loading="lazy"
                    className="aspect-[9/16] w-full bg-slate-100 object-cover object-top"
                  />

                  <div className="p-3">
                    <p className="truncate text-sm font-black text-slate-900">
                      {
                        item.label
                      }
                    </p>

                    <p className="mt-1 text-[11px] text-slate-400">
                      {
                        item.width
                      }
                      ×
                      {
                        item.height
                      }{" "}
                      ·{" "}
                      {formatBytes(
                        item.sizeBytes,
                      )}
                    </p>

                    <button
                      type="button"
                      disabled={
                        deletingId ===
                        item.id
                      }
                      onClick={() =>
                        void deleteItem(
                          item,
                        )
                      }
                      className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-lg px-2 text-xs font-black text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deletingId ===
                      item.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}

                      Hapus
                    </button>
                  </div>
                </article>
              ),
            )}
          </div>
        )}
      </section>
    </div>
  );
}