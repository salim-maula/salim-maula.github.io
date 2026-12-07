/* Absolute URLs in og:/twitter: tags, the sitemap and robots are resolved
   against this. Without it Next falls back to the build machine's origin, which
   ships localhost to production. Override per-environment with NEXT_PUBLIC_SITE_URL. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://salim-maula.github.io";
