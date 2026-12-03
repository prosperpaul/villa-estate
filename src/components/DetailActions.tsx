"use client";

import { useFavorites } from "@/lib/useFavorites";
import Icon from "./Icon";
import ShareButton from "./ShareButton";

// Share + Save buttons for the residence masthead.
export default function DetailActions({ slug, name }: { slug: string; name: string }) {
  const { has, toggle, hydrated } = useFavorites();
  const saved = hydrated && has(slug);

  return (
    <div className="flex items-center gap-2">
      <ShareButton title={name} />
      <button
        type="button"
        onClick={() => toggle(slug)}
        aria-pressed={saved}
        className={`btn btn-secondary !px-4 !py-2 text-[12px] ${saved ? "!border-brand !text-brand" : ""}`}
      >
        <Icon name="heart" filled={saved} className="h-4 w-4" />
        {saved ? "Saved" : "Save"}
      </button>
    </div>
  );
}
