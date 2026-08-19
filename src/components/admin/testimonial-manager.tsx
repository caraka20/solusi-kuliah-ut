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
  CheckCircle2,
  ImagePlus,
  Images,
  Loader2,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";

type SelectedImage = {
  key: string;
  file: File;
  preview: string;
};

type StoredTestimonial = {
  id: string;
  label: string;
  image: string;
  width: number;
  height: number;
  sizeBytes: number;
  createdAt: string;
};

const MAX_FILES =
  20;

const MAX_FILE_SIZE =
  10 * 1024 * 1024;

function formatBytes(
  value: number,
) {
  if (
    value <
    1024
  ) {
    return `${value} B`;
  }

  if (
    value <
    1024 * 1024
  ) {
    return `${(
      value /
      1024
    ).toFixed(1)} KB`;
  }

  return `${(
    value /
    1024 /
    1024
  ).toFixed(2)} MB`;
}

export function TestimonialManager() {
  const inputRef =
    useRef<HTMLInputElement>(
      null,
    );

  const [
    selected,
    setSelected,
  ] =
    useState<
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
    useState(false);

  const [
    loadingItems,
    setLoadingItems,
  ] =
    useState(true);

  const [
    deletingId,
    setDeletingId,
  ] =
    useState<
      string | null
    >(null);

  const [
    message,
    setMessage,
  ] =
    useState<
      string | null
    >(null);

  const [
    error,
    setError,
  ] =
    useState<
      string | null
    >(null);

  async function loadItems() {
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
      setError(
        loadError instanceof
          Error
          ? loadError.message
          : "Gagal mengambil testimoni.",
      );
    } finally {
      setLoadingItems(
        false,
      );
    }
  }

  useEffect(() => {
    void loadItems();
  }, []);

  useEffect(() => {
    return () => {
      for (
        const item
        of selected
      ) {
        URL.revokeObjectURL(
          item.preview,
        );
      }
    };
  }, [
    selected,
  ]);

  function addFiles(
    fileList:
      FileList |
      File[],
  ) {
    setError(null);
    setMessage(null);

    const incoming =
      Array.from(
        fileList,
      );

    const valid =
      incoming.filter(
        (
          file,
        ) => {
          if (
            ![
              "image/jpeg",
              "image/png",
              "image/webp",
            ].includes(
              file.type,
            )
          ) {
            return false;
          }

          return (
            file.size <=
            MAX_FILE_SIZE
          );
        },
      );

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
          of valid
        ) {
          const key =
            `${file.name}-${file.size}-${file.lastModified}`;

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
      event.dataTransfer
        .files,
    );
  }

  function removeSelected(
    key: string,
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

        if (found) {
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

  function clearSelected() {
    for (
      const item
      of selected
    ) {
      URL.revokeObjectURL(
        item.preview,
      );
    }

    setSelected([]);
  }

  async function handleSubmit(
    event:
      FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (
      selected.length ===
      0
    ) {
      setError(
        "Pilih minimal satu screenshot.",
      );

      return;
    }

    try {
      setLoading(
        true,
      );

      setError(null);
      setMessage(null);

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
        (await response.json()) as {
          message?:
            string;

          error?:
            string;

          uploaded?:
            unknown[];

          failed?:
            unknown[];
        };

      if (
        !response.ok
      ) {
        throw new Error(
          data.error ||
            "Upload gagal.",
        );
      }

      setMessage(
        data.message ||
          "Upload berhasil.",
      );

      setLabel("");

      clearSelected();

      await loadItems();
    } catch (
      uploadError
    ) {
      setError(
        uploadError instanceof
          Error
          ? uploadError.message
          : "Upload gagal.",
      );
    } finally {
      setLoading(
        false,
      );
    }
  }

  async function deleteItem(
    id: string,
  ) {
    const confirmed =
      window.confirm(
        "Hapus testimoni ini?",
      );

    if (
      !confirmed
    ) {
      return;
    }

    try {
      setDeletingId(
        id,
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
                  id,
                ],
              }),
          },
        );

      const data =
        (await response.json()) as {
          error?:
            string;
        };

      if (
        !response.ok
      ) {
        throw new Error(
          data.error ||
            "Gagal menghapus.",
        );
      }

      setItems(
        (
          current,
        ) =>
          current.filter(
            (
              item,
            ) =>
              item.id !==
              id,
          ),
      );
    } catch (
      deleteError
    ) {
      setError(
        deleteError instanceof
          Error
          ? deleteError.message
          : "Gagal menghapus.",
      );
    } finally {
      setDeletingId(
        null,
      );
    }
  }

  return (
    <div className="space-y-8">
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
                event.target
                  .value,
              )
            }
            placeholder="Contoh: Customer Manajemen"
            className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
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
          className="flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center transition hover:border-teal-400 hover:bg-teal-50"
        >
          <input
            ref={
              inputRef
            }
            type="file"
            multiple
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={
              handleInput
            }
          />

          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-teal-700 shadow-sm">
            <Images className="h-7 w-7" />
          </div>

          <p className="mt-4 font-black text-slate-950">
            Pilih atau drag
            screenshot ke sini
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Maksimal 20 gambar
            sekaligus · 10 MB per
            gambar
          </p>

          <span className="mt-4 rounded-xl bg-slate-950 px-4 py-2 text-sm font-black text-white">
            Pilih Gambar
          </span>
        </label>

        {selected.length >
          0 && (
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="font-black text-slate-950">
                {
                  selected.length
                }{" "}
                gambar dipilih
              </p>

              <button
                type="button"
                onClick={
                  clearSelected
                }
                className="text-sm font-black text-rose-600"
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
                    className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        item.preview
                      }
                      alt={
                        item.file
                          .name
                      }
                      className="aspect-[9/16] w-full object-cover object-top"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        removeSelected(
                          item.key,
                        )
                      }
                      className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-slate-950/80 text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>

                    <div className="p-3">
                      <p className="truncate text-xs font-bold text-slate-700">
                        {
                          item.file
                            .name
                        }
                      </p>

                      <p className="mt-1 text-[11px] text-slate-400">
                        {formatBytes(
                          item.file
                            .size,
                        )}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">
            {error}
          </div>
        )}

        {message && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />

            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={
            loading ||
            selected.length ===
              0
          }
          className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3.5 font-black text-white transition hover:bg-teal-800 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />

              Mengoptimalkan & Upload...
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

        <div className="rounded-xl bg-slate-50 p-4 text-xs leading-6 text-slate-500">
          PNG/JPG/WebP akan
          dioptimalkan oleh server
          menjadi WebP sebelum
          disimpan langsung ke
          database.
        </div>
      </form>

      <section className="border-t border-slate-200 pt-8">
        <div className="flex items-center gap-3">
          <ImagePlus className="h-5 w-5 text-teal-700" />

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
            <Loader2 className="h-6 w-6 animate-spin text-teal-700" />
          </div>
        ) : items.length ===
          0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
            Belum ada testimoni.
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
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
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
                        deleteItem(
                          item.id,
                        )
                      }
                      className="mt-3 inline-flex items-center gap-2 text-xs font-black text-rose-600 disabled:opacity-50"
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