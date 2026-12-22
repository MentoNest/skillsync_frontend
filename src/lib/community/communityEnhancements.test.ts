import assert from "node:assert/strict";
import { describe, it } from "node:test";
// @ts-expect-error -- Node type-stripping requires .ts extension
import { sortDiscussions } from "./sortDiscussions.ts";
import {
  isRichTextEmpty,
  normalizeLinkUrl,
  richTextToPlainText,
  sanitizeRichTextHtml,
  serializeRichText,
// @ts-expect-error -- Node type-stripping requires .ts extension
} from "./richText.ts";

describe("sortDiscussions", () => {
  const sample = [
    {
      id: "1",
      likes: 10,
      replies: 2,
      trending: false,
      dateTime: "2026-12-20T10:00:00Z",
    },
    {
      id: "2",
      likes: 5,
      replies: 15,
      trending: false,
      dateTime: "2026-12-22T10:00:00Z",
    },
    {
      id: "3",
      likes: 30,
      replies: 4,
      trending: true,
      dateTime: "2026-12-21T10:00:00Z",
    },
  ];

  it("sorts by trending with trending items and engagement first", () => {
    const result = sortDiscussions(sample, "trending").map((d) => d.id);
    assert.deepEqual(result, ["3", "2", "1"]);
  });

  it("sorts by latest timestamp descending", () => {
    const result = sortDiscussions(sample, "latest").map((d) => d.id);
    assert.deepEqual(result, ["2", "3", "1"]);
  });

  it("sorts by most-replies descending", () => {
    const result = sortDiscussions(sample, "most-replies").map((d) => d.id);
    assert.deepEqual(result, ["2", "3", "1"]);
  });

  it("sorts by most-liked descending", () => {
    const result = sortDiscussions(sample, "most-liked").map((d) => d.id);
    assert.deepEqual(result, ["3", "1", "2"]);
  });

  it("does not mutate the original array", () => {
    const originalOrder = sample.map((d) => d.id);
    sortDiscussions(sample, "most-liked");
    assert.deepEqual(
      sample.map((d) => d.id),
      originalOrder,
    );
  });
});

describe("richText utilities", () => {
  it("detects empty rich text even when wrapper tags exist", () => {
    assert.equal(isRichTextEmpty(""), true);
    assert.equal(isRichTextEmpty("<p><br></p>"), true);
    assert.equal(isRichTextEmpty("<p>&nbsp;  </p>"), true);
    assert.equal(isRichTextEmpty("<p><strong>Hello</strong></p>"), false);
  });

  it("sanitizes unsafe scripts and javascript: links while keeping semantic formatting", () => {
    const input =
      '<p><b>Bold</b> and <i>Italic</i> <script>alert(1)</script><a href="javascript:alert(1)">bad</a> <a href="https://example.com" onclick="evil()">good</a></p><blockquote>Quote</blockquote><pre><code>const x = 1;</code></pre>';
    const sanitized = sanitizeRichTextHtml(input);
    assert.equal(sanitized.includes("<script>"), false);
    assert.equal(sanitized.includes("javascript:"), false);
    assert.equal(sanitized.includes("onclick"), false);
    assert.equal(sanitized.includes("<strong>Bold</strong>"), true);
    assert.equal(sanitized.includes("<em>Italic</em>"), true);
    assert.equal(sanitized.includes('href="https://example.com"'), true);
    assert.equal(sanitized.includes("<blockquote>Quote</blockquote>"), true);
    assert.equal(sanitized.includes("<pre><code>const x = 1;</code></pre>"), true);
  });

  it("serializes empty content to an empty string and extracts plain text", () => {
    assert.equal(serializeRichText("<p><br /></p>"), "");
    assert.equal(
      richTextToPlainText("<p>Hello <strong>world</strong></p><ul><li>One</li></ul>"),
      "Hello world\nOne",
    );
  });

  it("normalizes safe URLs and rejects unsafe schemes", () => {
    assert.equal(normalizeLinkUrl("example.com"), "https://example.com");
    assert.equal(normalizeLinkUrl("https://skillsync.dev/docs"), "https://skillsync.dev/docs");
    assert.equal(normalizeLinkUrl("javascript:alert(1)"), null);
    assert.equal(normalizeLinkUrl("   "), null);
  });
});
