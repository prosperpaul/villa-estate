import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// One typeface for the whole site: clean geometric sans, bold headings.
// Exposed as --font-sans; globals.css maps both font-sans and font-display to it.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Haven Properties, verified homes and land across Nigeria",
  description:
    "Find a home you can trust, anywhere in Nigeria. Physically inspected listings, verified titles and escrow-protected transactions in Lagos, Abuja, Port Harcourt and beyond.",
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
      <body className="min-h-full bg-bg text-fg antialiased">{children}</body>
    </html>
  );
}
