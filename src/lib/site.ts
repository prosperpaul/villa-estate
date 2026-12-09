// The live site's address. Used to build full links for Google (sitemap,
// robots.txt) and for link previews on WhatsApp, Facebook and X.
// If you move to your own domain, set NEXT_PUBLIC_SITE_URL on Vercel.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://villa-estate.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Haven Properties";
