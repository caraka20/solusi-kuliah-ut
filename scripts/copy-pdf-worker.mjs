import { copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");

const source = resolve(
  root,
  "node_modules/pdfjs-dist/build/pdf.worker.min.mjs",
);

const target = resolve(
  root,
  "public/pdf.worker.min.mjs",
);

await mkdir(dirname(target), {
  recursive: true,
});

await copyFile(source, target);

console.log(
  "PDF.js worker copied to public/pdf.worker.min.mjs",
);