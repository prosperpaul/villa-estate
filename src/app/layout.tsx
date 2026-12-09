import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import RevealOnScroll from "@/components/RevealOnScroll";

// One typeface for the whole site: clean geometric sans, bold headings.
// Exposed as --font-sans; globals.css maps both font-sans and font-display to it.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  // metadataBase turns paths like "/haven/hero.jpg" into full links for share previews
  metadataBase: new URL(SITE_URL),
  title: "Haven Properties, verified homes and land across Nigeria",
  description:
    "Find a home you can trust, anywhere in Nigeria. Physically inspected listings and document-checked titles in Lagos, Abuja, Port Harcourt and beyond.",
  applicationName: SITE_NAME,
  // Link previews (WhatsApp, Facebook, LinkedIn). The picture comes from
  // app/opengraph-image.jpg unless a page sets its own (listings use their cover).
  openGraph: { siteName: SITE_NAME, locale: "en_NG", type: "website" },
  twitter: { card: "summary_large_image" },
};

// Colours the phone's browser bar to match the site
export const viewport: Viewport = {
  themeColor: "#f6f1e9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. QuillBot) add attributes to <html>
    // before React loads; this only silences that one tag, not real errors inside the page.
    <html lang="en" className={`${jakarta.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full bg-bg text-fg antialiased">
        {children}
        <RevealOnScroll />
      </body>
    </html>
  );
}
