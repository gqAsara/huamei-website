// node --test scripts/test-news-buyer.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";
import "tsx/cjs";

const require = createRequire(import.meta.url);
const { buyerReference, displayablePhoto } = require("../src/lib/news.ts");
const image = {
  url: "/news-media/example.webp",
  sourceUrl: "https://huamei.io/news-media/example.webp",
  alt: "A drawer box with a fitted tray.",
  credit: "Huamei Packaging",
  license: "Huamei supplied",
};

test("Huamei photos require a matching source and credit", () => {
  assert.deepEqual(displayablePhoto(image), { url: image.url, alt: image.alt });
  for (const invalid of [
    { sourceUrl: "https://example.com/news-media/example.webp" },
    { sourceUrl: "https://huamei.io/news-media/other.webp" },
    { credit: "Unknown" },
    { alt: " " },
  ]) assert.equal(displayablePhoto({ ...image, ...invalid }), undefined);
});

test("buyer references stay on approved local pages and require a supplied image", () => {
  for (const section of ["blogs", "craft", "house", "industry", "work"]) {
    const href = "/" + section + "/example-one";
    const sourceUrl = "https://huamei.io" + href;
    assert.equal(buyerReference({ sourceUrl, image }).href, href);
    assert.equal(buyerReference({ sourceUrl, image: { ...image, license: "CC0" } }), null);
  }
  for (const sourceUrl of [
    "http://huamei.io/blogs/guide", "https://huamei.io.example/blogs/guide",
    "https://huamei.io/blogs/guide?extra=1", "https://huamei.io/blogs/a/b",
    "https://huamei.io/admin/geo", "https://huamei.io/work/../guide",
  ]) assert.equal(buyerReference({ sourceUrl, image }), null);
  assert.equal(buyerReference(null), null);
});
