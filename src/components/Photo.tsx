import Image, { type ImageProps } from "next/image";
import blurData from "@/lib/blur-data.json";

/* ------------------------------------------------------------------
   Drop-in replacement for next/image, used on every public page.
   It looks up the photo's tiny blurred preview (made by scripts/make-blur.mjs)
   and shows it the instant the page appears, so a slow connection shows a
   soft version of the photo instead of an empty box. Next.js then fades the
   real photo in over it.
   Photos without a preview (e.g. links from other websites) simply load as
   normal over the box's sand-coloured background.
   ------------------------------------------------------------------ */
const BLUR = blurData as Record<string, string>;

export default function Photo({ quality = 60, alt, ...props }: ImageProps) {
  const blur = typeof props.src === "string" ? BLUR[props.src] : undefined;
  // quality 60: noticeably lighter downloads, no visible difference on a phone screen
  return <Image alt={alt} quality={quality} {...props} {...(blur ? { placeholder: "blur" as const, blurDataURL: blur } : {})} />;
}
