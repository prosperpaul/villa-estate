"use client";

import { useState } from "react";
import Icon from "./Icon";

/**
 * Share the current page. Phones open the native share sheet;
 * desktops copy the link and show "Link copied" for 2 seconds.
 * `compact` renders a round icon-only button.
 */
export default function ShareButton({ title, compact = false }: { title: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) return await navigator.share({ title, url });
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* user cancelled the share sheet, nothing to do */
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={share}
        aria-label={copied ? "Link copied" : "Share"}
        title={copied ? "Link copied" : "Share"}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted hover:bg-surface-2 hover:text-fg"
      >
        <Icon name={copied ? "check" : "share"} className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button type="button" onClick={share} className="btn btn-secondary !px-4 !py-2 text-[12px]">
      <Icon name={copied ? "check" : "share"} className="h-4 w-4" />
      <span aria-live="polite">{copied ? "Link copied" : "Share"}</span>
    </button>
  );
}
