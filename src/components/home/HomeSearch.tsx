"use client";

import { useState } from "react";
import Icon, { type IconName } from "@/components/Icon";

export type PriceOption = { value: string; label: string };

/* ------------------------------------------------------------------
   The home page's floating search bar.
   It's a client component only so the budget can follow the location:
   choosing Lagos shows naira budgets, a location priced in euros shows
   euro budgets. The page works out the options for every location on the
   server and passes them in as `pricesByRegion` ("" = any location).
   Submitting is still a plain GET form to /residences.
   ------------------------------------------------------------------ */
export default function HomeSearch({
  regions,
  types,
  pricesByRegion,
}: {
  regions: string[];
  types: string[];
  pricesByRegion: Record<string, PriceOption[]>;
}) {
  const [region, setRegion] = useState("");
  const prices = pricesByRegion[region] ?? [];

  return (
    <form
      action="/residences"
      method="get"
      className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-3 rounded-2xl bg-sand p-4 shadow-floating sm:p-5 md:grid-cols-12"
    >
      <SearchSelect
        id="search-location"
        name="region"
        label="Location"
        icon="pin"
        className="md:col-span-3"
        value={region}
        onChange={setRegion}
      >
        <option value="">Any location</option>
        {regions.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </SearchSelect>
      <SearchSelect id="search-type" name="type" label="Property type" icon="home" className="md:col-span-3">
        <option value="">Any type</option>
        {types.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </SearchSelect>
      {/* key={region}: a new location gives a fresh budget box, so an old €
          amount is never left selected after switching to a naira location */}
      <SearchSelect key={region} id="search-price" name="maxPrice" label="Price range" icon="search" className="md:col-span-4">
        <option value="">Any price</option>
        {prices.map((p) => (
          <option key={p.value} value={p.value}>{p.label}</option>
        ))}
      </SearchSelect>
      <button type="submit" className="btn btn-primary w-full !py-3.5 md:col-span-2">
        Search
      </button>
    </form>
  );
}

/* Dropdown in the shared .input style, with an icon on the right */
function SearchSelect({
  id,
  name,
  label,
  icon,
  className = "",
  value,
  onChange,
  children,
}: {
  id: string;
  name: string;
  label: string;
  icon: IconName;
  className?: string;
  value?: string;
  onChange?: (v: string) => void;
  children: React.ReactNode;
}) {
  // Controlled when the parent passes value/onChange (location), otherwise free
  const control = onChange ? { value, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onChange(e.target.value) } : { defaultValue: "" };
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">{label}</label>
      <select id={id} name={name} {...control} className="input appearance-none !border-transparent !py-3.5 pr-10 text-sm font-medium">
        {children}
      </select>
      <Icon name={icon} className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" strokeWidth={2} />
    </div>
  );
}
