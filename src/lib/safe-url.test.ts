import { describe, expect, it } from "vitest";

import { markdownToHTML } from "@/data/blog";
import { isSafeHref, jsonForScript } from "@/lib/safe-url";

describe("isSafeHref", () => {
  it.each(["/work", "#top", "./artha.mp4", "https://x.com", "http://a.in", "mailto:a@b.co", "tel:+1"])(
    "allows %s",
    (href) => expect(isSafeHref(href)).toBe(true)
  );

  it.each([
    "javascript:alert(1)",
    "JaVaScRiPt:alert(1)",
    " javascript:alert(1)",
    "java\nscript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "vbscript:x",
  ])("rejects %j", (href) => expect(isSafeHref(href)).toBe(false));
});

describe("jsonForScript", () => {
  it("cannot close the surrounding script tag, and still round-trips", () => {
    const value = { name: "</script><script>alert(1)</script>" };
    const out = jsonForScript(value);
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out)).toEqual(value);
  });
});

describe("markdownToHTML", () => {
  it("drops script links and raw HTML but keeps ordinary links", async () => {
    const html = await markdownToHTML(
      "[bad](javascript:alert(1)) [good](https://example.com)\n\n<img src=x onerror=alert(1)>"
    );
    expect(html).not.toContain("javascript:");
    expect(html).not.toContain("onerror");
    expect(html).toContain('href="https://example.com"');
  });
});
