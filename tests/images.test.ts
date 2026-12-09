// Every picture on the site is labelled (9 Dec 2026): a visitor must never take an AI image or a concept render for a
// photo of the finished building or real members. This checks every image path the code refers to: the file exists
// in public/, and it is labelled as an AI image or a concept render (logos, payment marks and dated real photos excepted).
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { imageKind } from "@/components/ui/ai-image";

const ROOT = path.resolve(__dirname, "..");
const LOCALE_DIRS = /[\\/]src[\\/]app[\\/](bcl|ceb|es|fil|ja|ko|pt|ru|zh)[\\/]/;
const walk = (dir: string): string[] => readdirSync(dir).flatMap((e) => {
  const p = path.join(dir, e);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const sources = walk(path.join(ROOT, "src")).filter((f) => /\.(ts|tsx)$/.test(f) && !LOCALE_DIRS.test(f));
const refs = new Map<string, string>();
for (const file of sources) {
  for (const m of readFileSync(file, "utf8").matchAll(/["'`](\/images\/[^"'`]+\.(?:webp|jpe?g|png|avif))["'`]/g)) {
    // Paths built from a template (`2F ${name}.webp`) are checked through the folders they live in, not as files.
    if (!m[1].includes("${") && !refs.has(m[1])) refs.set(m[1], path.relative(ROOT, file));
  }
}
const UNLABELLED_OK = [/^\/images\/brand\//, /^\/images\/payments\//, /^\/images\/facilities\/photos\//];

describe("site images", () => {
  it("finds the image references", () => expect(refs.size).toBeGreaterThan(20));

  it("every referenced image exists in public/", () => {
    const missing = [...refs].filter(([src]) => !existsSync(path.join(ROOT, "public", src))).map(([src, file]) => `${src} (${file})`);
    expect(missing).toEqual([]);
  });

  it("every content image carries an AI or concept-render label", () => {
    const unlabelled = [...refs]
      .filter(([src]) => !UNLABELLED_OK.some((r) => r.test(src)) && imageKind(src) === null)
      .map(([src, file]) => `${src} (${file})`);
    expect(unlabelled).toEqual([]);
  });
});
