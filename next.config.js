const isDev = process.env.NODE_ENV === "development";

const supabaseOrigin = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin;
  } catch {
    return ""; // Not configured: the site runs on seed content.
  }
})();

/**
 * 'unsafe-inline' for scripts is deliberate. The pages are statically rendered,
 * and the nonce that would replace it has to be minted per request, which would
 * make every page dynamic. Everything else is locked to the hosts in use, so
 * injected markup still cannot load a remote script, post a form or be framed.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  // Any https host: markdown posts embed images from wherever they were written.
  "img-src 'self' data: blob: https:",
  "media-src 'self' https://res.cloudinary.com",
  "font-src 'self'",
  `connect-src 'self' https://api.cloudinary.com ${supabaseOrigin}${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    // Every external host next/image loads must be listed or it returns 400.
    // Exact hosts only: each entry is something the optimizer will fetch and
    // decode on request, for anyone.
    remotePatterns: [
      { protocol: "https", hostname: "assets.hardcover.app" }, // Hardcover covers
      { protocol: "https", hostname: "images.hardcover.app" },
      { protocol: "https", hostname: "images-na.ssl-images-amazon.com" }, // Goodreads covers
      { protocol: "https", hostname: "i.gr-assets.com" },
      { protocol: "https", hostname: "res.cloudinary.com" }, // /life media
    ],
  },
};

module.exports = nextConfig;
