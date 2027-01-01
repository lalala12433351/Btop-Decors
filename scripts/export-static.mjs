/**
 * Builds the site as plain files in `out/`, ready to upload to the public_html folder of a cPanel host.
 * Run with `npm run build:static`. NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY must be set, or the forms can't send.
 */
import { execFileSync } from "node:child_process";
import { copyFile, mkdir, readdir, readFile, rm } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import nextEnv from "@next/env";
import sharp from "sharp";

nextEnv.loadEnvConfig(process.cwd());
if (!process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY) {
  console.warn("\nWARNING: NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is missing, so the enquiry forms in this build can't send.\n");
}

await rm("out", { recursive: true, force: true });
execFileSync("npx", ["next", "build", "--webpack"], { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } });

// Make every resized image that the pages mention.
const files = await readdir("out", { recursive: true });
const wanted = new Set();
for (const file of files.filter((f) => /\.(html|js|txt)$/.test(f))) {
  const text = await readFile(path.join("out", file), "utf8");
  for (const [url] of text.matchAll(/\/_img\/[\w./-]+-\d+\.webp/g)) wanted.add(url);
}

// Galleries switch photos in the browser, so those photos aren't all in the HTML: cover every photo at every width.
const widths = [64, 128, 256, 384, 640, 828, 1200, 1920, 2560]; // same as in next.config.ts
const photos = (await readdir("public", { recursive: true })).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
const made = new Set();

async function resize(photo) {
  const base = `/_img/${photo.split(path.sep).join("/").replace(/\.\w+$/, "")}`;
  const source = path.join("public", photo);
  const { width: original } = await sharp(source).metadata();
  await mkdir(path.dirname(path.join("out", base)), { recursive: true });
  let largest; // widths above the photo's own reuse its largest copy
  for (const width of widths) {
    const url = `${base}-${width}.webp`;
    const target = path.join("out", url);
    if (largest) await copyFile(largest, target);
    else await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toFile(target);
    if (width >= original) largest ??= target;
    made.add(url);
  }
}

// A few photos at a time: quick, without filling up memory.
const queue = [...photos];
const workers = Math.min(4, availableParallelism());
await Promise.all(
  Array.from({ length: workers }, async () => {
    for (let photo = queue.pop(); photo; photo = queue.pop()) await resize(photo);
  }),
);

const missing = [...wanted].filter((url) => !made.has(url));
if (missing.length) throw new Error(`Images the pages need were not made:\n${missing.join("\n")}`);

await copyFile("hosting/htaccess", "out/.htaccess");
console.log(`\nDone: ${made.size} images made. Upload the contents of out/ (with the hidden .htaccess) to public_html.`);
