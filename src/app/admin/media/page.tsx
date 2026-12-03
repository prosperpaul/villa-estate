"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import AdminShell from "@/components/AdminShell";
import AdminToolbar from "@/components/admin/AdminToolbar";

// Photos that ship with the site (the /public folder). Paste a path into a
// listing's Cover or Gallery field to use it.
const allImages = [
  "/haven/hero.jpg",
  "/haven/home-about.jpg",
  "/haven/city-lagos.jpg",
  "/haven/city-abuja.jpg",
  "/haven/city-port-harcourt.jpg",
  "/haven/city-ibadan.jpg",
  "/haven/city-enugu.jpg",
  "/haven/city-kano.jpg",
  "/haven/land-ibeju-lekki.jpg",
  "/haven/land-idu-abuja.jpg",
  "/haven/land-moniya-ibadan.jpg",
  "/istockphoto-1.jpg",
  "/istockphoto-2.jpg",
  "/istockphoto-3.jpg",
  "/istockphoto-4.jpg",
  "/istockphoto-5.jpg",
  "/istockphoto-6.jpg",
  "/istockphoto-7.jpg",
  "/istockphoto-8.jpg",
  "/istockphoto-9.webp",
  "/photo-10.avif",
  "/premium_photo-11.avif",
  "/premium_photo-12.avif",
  "/photo-13.avif",
  "/premium_photo-14.avif",
  "/photo-15.avif",
  "/premium_photo-16.avif",
  "/photo-17.avif",
  "/photo-18.avif",
  "/photo-19.avif",
];

export default function MediaLibraryPage() {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const results = useMemo(
    () => allImages.filter((src) => src.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const copy = async (src: string) => {
    try {
      await navigator.clipboard.writeText(src);
      setCopied(src);
      setTimeout(() => setCopied((c) => (c === src ? null : c)), 2000);
    } catch {
      /* clipboard blocked; the path is visible under the photo anyway */
    }
  };

  return (
    <AdminShell breadcrumb="Media library">
      <AdminToolbar title="Media library" description={`${allImages.length} photos available on the site`} />

      <p className="mb-5 rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm text-fg-muted">
        Click <span className="font-semibold text-fg">Copy path</span> and paste it into a listing&apos;s Cover or Gallery
        field. Uploading new photos from here needs an image storage service (for example Cloudinary or Vercel Blob),
        which isn&apos;t set up yet. Until then, new photos have to be added to the project&apos;s public folder.
      </p>

      <label className="relative mb-5 block max-w-sm">
        <span className="sr-only">Filter photos</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by file name…"
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-fg-subtle focus:border-brand focus:outline-none"
        />
      </label>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {results.map((src) => (
          <li key={src} className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="relative aspect-[4/3] bg-surface-2">
              <Image src={src} alt="" fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover" />
            </div>
            <div className="flex items-center justify-between gap-2 p-2.5">
              <span className="truncate text-xs text-fg-muted" title={src}>{src}</span>
              <button type="button" onClick={() => copy(src)} className="shrink-0 text-xs font-semibold text-brand hover:underline">
                {copied === src ? "Copied" : "Copy path"}
              </button>
            </div>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className="text-sm text-fg-muted">No photos match.</p>}
    </AdminShell>
  );
}
