import fs from "node:fs";
import path from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((entries, value, index, values) => {
    if (!value.startsWith("--")) return entries;

    const key = value.slice(2);
    const next = values[index + 1];
    entries.push([key, next && !next.startsWith("--") ? next : "true"]);
    return entries;
  }, []),
);

const required = ["slug", "program"];
const missing = required.filter((key) => !args[key]);

if (missing.length > 0) {
  console.error(`Argumen wajib belum lengkap: ${missing.join(", ")}`);
  console.error(
    'Contoh: npm run testimonial:new -- --slug manajemen --program "S1 Manajemen"',
  );
  process.exit(1);
}

if (!/^[a-z0-9-]+$/.test(args.slug)) {
  console.error("Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.");
  process.exit(1);
}

const outputDirectory = path.join(process.cwd(), "content", "testimoni-nilai");
const outputPath = path.join(outputDirectory, `${args.slug}.mdx`);

if (fs.existsSync(outputPath)) {
  console.error(`File sudah ada: ${outputPath}`);
  process.exit(1);
}

fs.mkdirSync(outputDirectory, { recursive: true });

const content = `---
id: "${args.slug}"
program: "${args.program}"
published: true
entries: []
---
`;

fs.writeFileSync(outputPath, content, "utf8");
console.log(`File program studi dibuat: ${outputPath}`);
console.log(
  `Tambahkan data pertama dengan: npm run testimonial:add -- --slug ${args.slug} --semester 1 --period 2026.1`,
);
