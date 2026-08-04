import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((entries, value, index, values) => {
    if (!value.startsWith("--")) return entries;

    const key = value.slice(2);
    const next = values[index + 1];
    entries.push([key, next && !next.startsWith("--") ? next : "true"]);
    return entries;
  }, []),
);

const required = ["slug", "semester", "period"];
const missing = required.filter((key) => !args[key]);

if (missing.length > 0) {
  console.error(`Argumen wajib belum lengkap: ${missing.join(", ")}`);
  console.error(
    "Contoh: npm run testimonial:add -- --slug manajemen --semester 2 --period 2026.1",
  );
  process.exit(1);
}

const semester = Number(args.semester);
if (!Number.isInteger(semester) || semester < 1 || semester > 8) {
  console.error("Semester harus berupa angka 1 sampai 8.");
  process.exit(1);
}

if (!/^\d{4}\.[12]$/.test(args.period)) {
  console.error("Periode harus memakai format tahun.term, misalnya 2026.1 atau 2025.2.");
  process.exit(1);
}

const filePath = path.join(
  process.cwd(),
  "content",
  "testimoni-nilai",
  `${args.slug}.mdx`,
);

if (!fs.existsSync(filePath)) {
  console.error(`File program studi tidak ditemukan: ${filePath}`);
  console.error(
    `Buat dahulu dengan: npm run testimonial:new -- --slug ${args.slug} --program "Nama Program Studi"`,
  );
  process.exit(1);
}

const source = fs.readFileSync(filePath, "utf8");
const parsed = matter(source);
const entries = Array.isArray(parsed.data.entries) ? parsed.data.entries : [];

const duplicate = entries.some(
  (entry) =>
    entry &&
    typeof entry === "object" &&
    entry.period === args.period &&
    Number(entry.semester) === semester,
);

if (duplicate) {
  console.error(
    `Data semester ${semester} periode ${args.period} sudah ada di ${args.slug}.mdx.`,
  );
  process.exit(1);
}

entries.push({
  period: args.period,
  semester,
  published: false,
  subjects: [
    {
      name: "Nama Mata Kuliah",
      code: "101",
      grade: null,
    },
    {
      name: "Pendidikan Agama Islam",
      code: "118",
      grade: null,
    },
  ],
});

const nextData = {
  ...parsed.data,
  entries,
};

const output = matter.stringify(parsed.content.trim(), nextData);
fs.writeFileSync(filePath, output, "utf8");

console.log(
  `Template semester ${semester} periode ${args.period} ditambahkan ke ${filePath}`,
);
console.log("Isi mata kuliah dan nilai, lalu ubah published menjadi true.");
