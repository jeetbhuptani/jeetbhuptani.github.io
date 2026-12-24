/**
 * URL and inline-JSON hardening shared by the admin API and the renderers.
 *
 * Content comes from a database, so the renderers treat it as untrusted even
 * though only one account can write it: a leaked service key should not be
 * upgradable into script execution in a visitor's browser.
 */

const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

/**
 * True for relative links and the handful of schemes the site uses.
 *
 * Parsed with URL rather than matched with a regex, because browsers strip tabs
 * and newlines before reading the scheme: "java\nscript:alert(1)" runs.
 */
export function isSafeHref(href: string): boolean {
  try {
    return SAFE_PROTOCOLS.has(new URL(href, "https://relative.invalid").protocol);
  } catch {
    return false;
  }
}

/**
 * JSON for a <script> block. JSON.stringify leaves "</script>" intact, which
 * would close the tag early and let the rest of the string run as markup.
 */
export function jsonForScript(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

type HastNode = {
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

/** Rehype plugin: drops href/src values whose scheme isn't allowed. Raw HTML in
 *  posts is already discarded by remark-rehype; markdown links are not. */
export function rehypeSafeUrls() {
  const visit = (node: HastNode) => {
    for (const key of ["href", "src"]) {
      const value = node.properties?.[key];
      if (typeof value === "string" && !isSafeHref(value)) delete node.properties![key];
    }
    node.children?.forEach(visit);
  };
  return (tree: object) => visit(tree as HastNode);
}
