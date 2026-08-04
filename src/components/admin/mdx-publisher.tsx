"use client";

import {
  type FormEvent,
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileCode2,
  LoaderCircle,
  UploadCloud,
  WandSparkles,
} from "lucide-react";

import {
  normalizeArticleFilename,
} from "@/lib/article-filename";

type PublisherAction =
  | "validate"
  | "queue"
  | "publish";

type QueueSummary = {
  total: number;
  draft: number;
  ready: number;
  publishing: number;
  published: number;
  failed: number;
};

type QueueItem = {
  id: string;
  filename: string;
  repositoryPath: string;
  status: string;
};

type PublisherResponse = {
  ok?: boolean;
  action?: PublisherAction;
  message?: string;

  errors?: string[];
  warnings?: string[];

  normalizedFilename?: string;
  repositoryPath?: string;

  commitSha?: string;
  articleUrl?: string;

  questionCount?: number;
  deploymentQueued?: boolean;

  queueItem?: QueueItem;
  summary?: QueueSummary;
};

function extractChatGptOutput(
  rawOutput: string,
): {
  filename: string;
  mdx: string;
} {
  const filenameMatch =
    rawOutput.match(
      /NAMA FILE:\s*`?([^`\n]+)`?/i,
    );

  const codeBlocks = [
    ...rawOutput.matchAll(
      /```(?:mdx|markdown)?\s*\n([\s\S]*?)```/gi,
    ),
  ]
    .map((match) =>
      match[1]?.trim() || "",
    )
    .filter(Boolean)
    .sort(
      (first, second) =>
        second.length -
        first.length,
    );

  let mdx =
    codeBlocks[0] || "";

  if (!mdx) {
    const frontmatterIndex =
      rawOutput.indexOf("---");

    if (
      frontmatterIndex >= 0
    ) {
      mdx = rawOutput
        .slice(frontmatterIndex)
        .trim();
    }
  }

  return {
    filename:
      filenameMatch?.[1]
        ?.trim() || "",

    mdx,
  };
}

export function MdxPublisher() {
  const [
    rawOutput,
    setRawOutput,
  ] = useState("");

  const [
    filename,
    setFilename,
  ] = useState("");

  const [
    mdx,
    setMdx,
  ] = useState("");

  const [
    replaceExisting,
    setReplaceExisting,
  ] = useState(false);

  const [
    loadingAction,
    setLoadingAction,
  ] = useState<
    PublisherAction | null
  >(null);

  const [
    result,
    setResult,
  ] = useState<
    PublisherResponse | null
  >(null);

  const filenamePreview =
    useMemo(() => {
      if (!filename.trim()) {
        return "";
      }

      return normalizeArticleFilename(
        filename,
      );
    }, [filename]);

  function normalizeFilenameField():
    string {
    const normalized =
      normalizeArticleFilename(
        filename,
      );

    if (normalized) {
      setFilename(normalized);
    }

    return normalized;
  }

  function handleExtract() {
    const extracted =
      extractChatGptOutput(
        rawOutput,
      );

    const normalizedFilename =
      normalizeArticleFilename(
        extracted.filename,
      );

    setFilename(
      normalizedFilename,
    );

    setMdx(
      extracted.mdx,
    );

    setResult(null);
  }

  async function sendRequest(
    action: PublisherAction,
  ) {
    const normalizedFilename =
      normalizeFilenameField();

    if (
      !normalizedFilename ||
      !mdx.trim()
    ) {
      setResult({
        ok: false,
        action,
        message:
          "Nama file dan isi MDX wajib diisi.",
      });

      return;
    }

    setLoadingAction(action);
    setResult(null);

    try {
      const endpoint =
        action === "queue"
          ? "/api/admin/queue"
          : "/api/admin/articles";

      const requestBody =
        action === "queue"
          ? {
              filename:
                normalizedFilename,

              mdx,
            }
          : {
              action,

              filename:
                normalizedFilename,

              mdx,

              replaceExisting,
            };

      const response =
        await fetch(endpoint, {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            requestBody,
          ),
        });

      const responseBody =
        (await response.json()) as
          PublisherResponse;

      if (
        responseBody
          .normalizedFilename
      ) {
        setFilename(
          responseBody
            .normalizedFilename,
        );
      }

      setResult({
        ...responseBody,
        action,
      });
    } catch {
      setResult({
        ok: false,
        action,

        message:
          "Tidak dapat menghubungi server admin.",
      });
    } finally {
      setLoadingAction(null);
    }
  }

  async function handleSubmit(
    event:
      FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    await sendRequest(
      "validate",
    );
  }

  async function handleSaveToQueue() {
    const confirmed =
      window.confirm(
        "Simpan artikel ini ke antrean publikasi?",
      );

    if (!confirmed) {
      return;
    }

    await sendRequest(
      "queue",
    );
  }

  async function handlePublish() {
    const confirmed =
      window.confirm(
        replaceExisting
          ? "Publikasikan dan timpa file yang sudah ada?"
          : "Publikasikan artikel ini langsung ke GitHub?",
      );

    if (!confirmed) {
      return;
    }

    await sendRequest(
      "publish",
    );
  }

  const isLoading =
    loadingAction !== null;

  return (
    <div className="space-y-6">
      <section className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-violet-100 text-violet-700">
            <WandSparkles className="h-5 w-5" />
          </div>

          <div>
            <h3 className="font-black text-slate-950">
              Tempel hasil ChatGPT
            </h3>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Tempel output yang berisi
              “NAMA FILE” dan code block
              MDX. Sistem akan
              memisahkannya otomatis.
            </p>
          </div>
        </div>

        <textarea
          value={rawOutput}
          onChange={(event) =>
            setRawOutput(
              event.target.value,
            )
          }
          placeholder={`NAMA FILE: D4 Komunikasi Organisasi FSIK4305

\`\`\`mdx
---
title: "..."
slug: "D4-komunikasi-organisasi-FSIK4305"
---
...
\`\`\``}
          spellCheck={false}
          className="mt-5 min-h-52 w-full resize-y rounded-2xl border border-slate-200 bg-white p-4 font-mono text-sm leading-6 text-slate-800 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
        />

        <button
          type="button"
          onClick={handleExtract}
          disabled={
            !rawOutput.trim() ||
            isLoading
          }
          className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-2 text-sm font-black text-white transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <WandSparkles className="h-4 w-4" />

          Pisahkan Otomatis
        </button>
      </section>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div>
          <label
            htmlFor="article-filename"
            className="text-sm font-black text-slate-700"
          >
            Identitas file artikel
          </label>

          <input
            id="article-filename"
            value={filename}
            onChange={(event) =>
              setFilename(
                event.target.value,
              )
            }
            onBlur={
              normalizeFilenameField
            }
            placeholder="D4 Komunikasi Organisasi FSIK4305"
            spellCheck={false}
            className="mt-2 min-h-14 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-950 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
            required
          />

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Masukkan kode aktivitas,
            nama mata kuliah, dan kode
            mata kuliah jika tersedia.
          </p>

          <p className="mt-1 text-sm leading-6 text-slate-500">
            Contoh tanpa kode:
            <code className="ml-1 rounded bg-slate-100 px-1.5 py-0.5">
              D4 Komunikasi Organisasi
            </code>
          </p>

          {filenamePreview && (
            <div className="mt-3 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3">
              <p className="text-xs font-black uppercase tracking-[0.12em] text-teal-700">
                Nama file otomatis
              </p>

              <p className="mt-1 break-all font-mono text-sm font-bold text-teal-900">
                {filenamePreview}
              </p>
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="article-mdx"
            className="text-sm font-black text-slate-700"
          >
            Isi MDX
          </label>

          <textarea
            id="article-mdx"
            value={mdx}
            onChange={(event) =>
              setMdx(
                event.target.value,
              )
            }
            placeholder="Tempel frontmatter dan isi MDX lengkap di sini."
            spellCheck={false}
            className="mt-2 min-h-[32rem] w-full resize-y rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-sm leading-6 text-slate-100 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
            required
          />
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <input
            type="checkbox"
            checked={
              replaceExisting
            }
            onChange={(event) =>
              setReplaceExisting(
                event.target.checked,
              )
            }
            className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700"
          />

          <span>
            <span className="block font-black text-slate-800">
              Timpa file jika sudah ada
            </span>

            <span className="mt-1 block text-sm leading-6 text-slate-500">
              Berlaku untuk tombol
              Publish Sekarang ketika
              memperbarui artikel yang
              sudah ada di GitHub.
            </span>
          </span>
        </label>

        <div className="grid gap-3 sm:grid-cols-3">
          <button
            type="submit"
            disabled={
              isLoading ||
              !filename.trim() ||
              !mdx.trim()
            }
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-teal-200 bg-teal-50 px-5 py-3 font-black text-teal-800 transition hover:bg-teal-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loadingAction ===
            "validate" ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
            ) : (
              <FileCheck2 className="h-5 w-5" />
            )}

            Validasi MDX
          </button>

          <button
            type="button"
            onClick={
              handleSaveToQueue
            }
            disabled={
              isLoading ||
              !filename.trim() ||
              !mdx.trim()
            }
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 font-black text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loadingAction ===
            "queue" ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
            ) : (
              <FileCode2 className="h-5 w-5" />
            )}

            Simpan ke Antrean
          </button>

          <button
            type="button"
            onClick={handlePublish}
            disabled={
              isLoading ||
              !filename.trim() ||
              !mdx.trim()
            }
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 font-black text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loadingAction ===
            "publish" ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
            ) : (
              <UploadCloud className="h-5 w-5" />
            )}

            Publish Sekarang
          </button>
        </div>
      </form>

      {result && (
        <section
          className={`rounded-[1.5rem] border p-5 ${
            result.ok
              ? "border-emerald-200 bg-emerald-50"
              : "border-red-200 bg-red-50"
          }`}
        >
          <div className="flex items-start gap-3">
            {result.ok ? (
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
            ) : (
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-red-700" />
            )}

            <div className="min-w-0 flex-1">
              <p
                className={`font-black ${
                  result.ok
                    ? "text-emerald-900"
                    : "text-red-900"
                }`}
              >
                {result.message ||
                  (result.ok
                    ? "Berhasil."
                    : "Terjadi kesalahan.")}
              </p>

              {result.normalizedFilename && (
                <p className="mt-2 break-all font-mono text-sm text-slate-600">
                  Nama file:{" "}
                  {
                    result.normalizedFilename
                  }
                </p>
              )}

              {result.repositoryPath && (
                <p className="mt-2 break-all font-mono text-sm text-slate-600">
                  {
                    result.repositoryPath
                  }
                </p>
              )}

              {result.queueItem && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="font-black text-amber-900">
                    Artikel masuk antrean
                  </p>

                  <p className="mt-2 break-all font-mono text-sm text-amber-800">
                    {
                      result.queueItem
                        .filename
                    }
                  </p>

                  <p className="mt-1 text-sm text-amber-800">
                    Status:{" "}
                    <strong>
                      {
                        result.queueItem
                          .status
                      }
                    </strong>
                  </p>
                </div>
              )}

              {result.summary && (
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  <div className="rounded-xl bg-white/70 p-3">
                    <p className="text-xs font-black uppercase text-slate-400">
                      Total
                    </p>

                    <p className="mt-1 text-xl font-black text-slate-950">
                      {
                        result.summary
                          .total
                      }
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/70 p-3">
                    <p className="text-xs font-black uppercase text-slate-400">
                      Siap
                    </p>

                    <p className="mt-1 text-xl font-black text-amber-700">
                      {
                        result.summary
                          .ready
                      }
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/70 p-3">
                    <p className="text-xs font-black uppercase text-slate-400">
                      Terbit
                    </p>

                    <p className="mt-1 text-xl font-black text-emerald-700">
                      {
                        result.summary
                          .published
                      }
                    </p>
                  </div>
                </div>
              )}

              {result.commitSha && (
                <p className="mt-3 text-sm text-slate-600">
                  Commit:{" "}
                  <code>
                    {result.commitSha.slice(
                      0,
                      10,
                    )}
                  </code>
                </p>
              )}

              {result.articleUrl && (
                <a
                  href={
                    result.articleUrl
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-black text-emerald-800 underline underline-offset-4"
                >
                  <ExternalLink className="h-4 w-4" />

                  Buka URL Artikel
                </a>
              )}

              {result.errors &&
                result.errors.length >
                  0 && (
                  <div className="mt-4">
                    <p className="font-black text-red-900">
                      Kesalahan
                    </p>

                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-red-800">
                      {result.errors.map(
                        (error) => (
                          <li key={error}>
                            {error}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                )}

              {result.warnings &&
                result.warnings
                  .length > 0 && (
                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <p className="font-black text-amber-900">
                      Peringatan
                    </p>

                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-amber-800">
                      {result.warnings.map(
                        (warning) => (
                          <li
                            key={warning}
                          >
                            {warning}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                )}
            </div>
          </div>
        </section>
      )}

      <aside className="rounded-[1.5rem] border border-blue-200 bg-blue-50 p-5">
        <div className="flex items-start gap-3">
          <FileCode2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />

          <p className="text-sm leading-6 text-blue-900">
            Gunakan Simpan ke Antrean
            untuk artikel biasa. Gunakan
            Publish Sekarang hanya untuk
            artikel mendesak karena tombol
            tersebut langsung membuat
            commit dan memicu deployment.
          </p>
        </div>
      </aside>
    </div>
  );
}