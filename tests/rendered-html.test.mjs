import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const homePages = [
  { language: "en", file: "index.html" },
  { language: "hu", file: "hu/index.html" },
];

for (const { language, file } of homePages) {
  test(`exports the ${language} home page with production metadata`, async () => {
    const url = new URL(`../dist/client/${file}`, import.meta.url);
    const html = await readFile(url, "utf8");

    assert.match(html, new RegExp(`<html\\b[^>]*\\blang="${language}"`, "i"));
    assert.match(html, /<title>Sheralan Consulting\s*\|[^<]+<\/title>/i);
    assert.match(html, /<h1\b[^>]*>[^<]+<\/h1>/i);
    assert.doesNotMatch(html, /<meta\b[^>]*\bname=["']codex-preview["']/i);
  });
}
