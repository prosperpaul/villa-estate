"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  duplicateResidenceAction,
  setPublishedAction,
  setPublishedManyAction,
  setStatusAction,
} from "@/lib/residences-actions";
import AdminShell from "@/components/AdminShell";
import AdminToolbar from "@/components/admin/AdminToolbar";
import StatusBadge from "@/components/admin/StatusBadge";
import type { Residence } from "@/lib/residences";
import type { Agent } from "@/lib/agents";
import { formatArea, formatPrice } from "@/lib/format";

const PAGE_SIZE = 20;

export default function AdminResidencesClient({
  residences,
  agents,
}: {
  residences: Residence[];
  agents: Agent[];
}) {
  // ?q= comes from the search box in the admin top bar
  const sp = useSearchParams();
  const urlQuery = sp.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  // A new search from the top bar replaces the box's text (React's "adjust state on prop change" pattern)
  const [lastUrlQuery, setLastUrlQuery] = useState(urlQuery);
  if (urlQuery !== lastUrlQuery) {
    setLastUrlQuery(urlQuery);
    setQuery(urlQuery);
  }
  const [statusFilter, setStatusFilter] = useState<"All" | "Pending" | "Available" | "Reserved" | "In Confidence" | "Sold">("All");
  const [sort, setSort] = useState<"newest" | "price-desc" | "price-asc">("newest");
  const [selected, setSelected] = useState<string[]>([]);

  const results = useMemo(() => {
    let r = residences.filter((x) => {
      // "Pending" = unpublished landlord drafts awaiting review
      if (statusFilter === "Pending") { if (x.published !== false) return false; }
      else if (statusFilter !== "All" && x.status !== statusFilter) return false;
      if (query && !`${x.name} ${x.location.town} ${x.architect.name}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
    if (sort === "price-asc") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [query, statusFilter, sort, residences]);

  const pendingCount = residences.filter((r) => r.published === false).length;

  // Pages of 20; any filter change goes back to page 1
  const [page, setPage] = useState(1);
  const filterKey = `${query}|${statusFilter}|${sort}`;
  const [lastFilterKey, setLastFilterKey] = useState(filterKey);
  if (filterKey !== lastFilterKey) {
    setLastFilterKey(filterKey);
    setPage(1);
  }
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const pageRows = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Run a server action, then reload the list so it shows the saved data
  const router = useRouter();
  const [busy, startTransition] = useTransition();
  const [notice, setNotice] = useState<string | null>(null);
  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, done: string) =>
    startTransition(async () => {
      const res = await fn();
      setNotice(res.ok ? done : res.error ?? "Something went wrong.");
      if (res.ok) {
        setSelected([]);
        router.refresh();
      }
    });

  // Spreadsheet of the selected listings (opens in Excel / Google Sheets)
  const exportCsv = () => {
    const rows = residences.filter((r) => selected.includes(r.slug));
    const cols = ["Name", "Slug", "Type", "Status", "Published", "Town", "Region", "Country", "Price", "Currency", "Listing", "Beds", "Baths", "Interior sqm", "Plot sqm", "Agent"];
    const cell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = rows.map((r) =>
      [r.name, r.slug, r.type, r.status, r.published === false ? "no" : "yes", r.location.town, r.location.region, r.location.country,
        r.price, r.currency, r.listing ?? "sale", r.beds, r.baths, r.interiorArea, r.plotArea,
        agents.find((a) => a.slug === r.agentSlug)?.name].map(cell).join(","),
    );
    const blob = new Blob([[cols.map(cell).join(","), ...lines].join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `haven-residences-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const toggle = (slug: string) =>
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));
  const allSelected = results.length > 0 && results.every((r) => selected.includes(r.slug));
  const toggleAll = () =>
    setSelected(allSelected ? selected.filter((s) => !results.find((r) => r.slug === s)) : Array.from(new Set([...selected, ...results.map((r) => r.slug)])));

  return (
    <AdminShell breadcrumb="Residences">
      <AdminToolbar title="Residences" description={`${residences.length} total · ${residences.filter((r) => r.status === "Available").length} available`}>
        <Link href="/admin/residences/new" className="btn btn-primary">+ New residence</Link>
      </AdminToolbar>

      {/* Filters bar */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface p-3">
        <label className="relative flex-1 min-w-[240px]">
          <svg viewBox="0 0 24 24" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-subtle" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, town, architect…"
            className="w-full rounded-lg border border-border bg-bg py-2 pl-9 pr-3 text-sm placeholder:text-fg-subtle focus:border-brand focus:outline-none"
          />
        </label>

        <div className="flex items-center gap-1 rounded-lg border border-border bg-bg p-1 text-sm">
          {(["All", "Pending", "Available", "Reserved", "In Confidence", "Sold"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-md px-3 py-1 transition ${
                statusFilter === s ? "bg-fg text-bg" : "text-fg-muted hover:text-fg"
              }`}
            >
              {s}
              {s === "Pending" && pendingCount > 0 && <span className="ml-1 rounded-full bg-amber-500 px-1.5 text-[10px] text-white">{pendingCount}</span>}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as typeof sort)}
          className="rounded-lg border border-border bg-bg px-3 py-2 text-sm text-fg focus:border-brand focus:outline-none"
        >
          <option value="newest">Newest first</option>
          <option value="price-desc">Price: high → low</option>
          <option value="price-asc">Price: low → high</option>
        </select>
      </div>

      {/* Bulk action bar */}
      {selected.length > 0 && (
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-brand bg-brand-soft px-4 py-3 text-sm">
          <span className="font-medium text-brand">{selected.length} selected</span>
          <button type="button" disabled={busy} onClick={() => run(() => setStatusAction(selected, "Sold"), "Marked as sold.")} className="text-brand hover:underline disabled:opacity-50">
            Mark as Sold
          </button>
          <button type="button" disabled={busy} onClick={() => run(() => setPublishedManyAction(selected, false), "Hidden from the public site.")} className="text-brand hover:underline disabled:opacity-50">
            Hide from site
          </button>
          <button type="button" onClick={exportCsv} className="text-brand hover:underline">
            Export CSV
          </button>
          <button onClick={() => setSelected([])} className="ml-auto text-fg-muted hover:text-fg">
            Clear
          </button>
        </div>
      )}

      {notice && (
        <p role="status" className="mt-4 flex items-center justify-between rounded-xl border border-border bg-surface-2 px-4 py-2 text-sm">
          {notice}
          <button type="button" onClick={() => setNotice(null)} className="text-fg-muted hover:text-fg">Dismiss</button>
        </p>
      )}

      {/* Table */}
      <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-surface">
        <table className="w-full min-w-[1000px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-2 text-left text-xs uppercase tracking-wider text-fg-subtle">
              <th className="w-10 px-4 py-3">
                <input type="checkbox" checked={allSelected} onChange={toggleAll} className="accent-fg" />
              </th>
              <th className="px-4 py-3">Residence</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Architect</th>
              <th className="px-4 py-3 text-right">Beds / Ba</th>
              <th className="px-4 py-3 text-right">Area</th>
              <th className="px-4 py-3 text-right">Guide</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Agent</th>
              <th className="w-12 px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {pageRows.map((r) => {
              const agent = agents.find((a) => a.slug === r.agentSlug);
              return (
                <tr key={r.slug} className={`hover:bg-surface-2 ${selected.includes(r.slug) ? "bg-brand-soft/30" : ""}`}>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(r.slug)}
                      onChange={() => toggle(r.slug)}
                      className="accent-fg"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-surface-2">
                        {r.cover && (
                          <Image src={r.cover} alt="" fill sizes="40px" className="object-cover" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <Link href={`/admin/residences/${r.slug}/edit`} className="block truncate font-medium text-fg hover:text-brand">
                          {r.name}
                        </Link>
                        <div className="truncate text-xs text-fg-muted">{r.issueNumber} · {r.type}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-fg-muted">{r.location.town}, {r.location.country}</td>
                  <td className="px-4 py-3 text-fg-muted">{r.architect.name}</td>
                  <td className="px-4 py-3 text-right tnum">{r.beds} · {r.baths}</td>
                  <td className="px-4 py-3 text-right tnum">{formatArea(r.interiorArea)}</td>
                  <td className="px-4 py-3 text-right font-medium tnum">{formatPrice(r.price, r.currency)}{r.listing === "rent" ? " / yr" : ""}</td>
                  <td className="px-4 py-3">
                    {r.published === false ? (
                      <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">Pending review</span>
                    ) : (
                      <StatusBadge status={r.status} />
                    )}
                  </td>
                  <td className="px-4 py-3 text-fg-muted">{agent?.name.split(" ")[0]}</td>
                  <td className="px-4 py-3 text-right">
                    <RowMenu
                      r={r}
                      busy={busy}
                      onDuplicate={() =>
                        startTransition(async () => {
                          const res = await duplicateResidenceAction(r.slug);
                          if (res.ok && res.data) router.push(`/admin/residences/${res.data.slug}/edit`);
                          else setNotice(res.ok ? null : res.error);
                        })
                      }
                      onSold={() => run(() => setStatusAction([r.slug], "Sold"), `${r.name} marked as sold.`)}
                      onTogglePublished={() =>
                        run(
                          () => setPublishedAction(r.slug, r.published === false),
                          r.published === false ? `${r.name} is now on the site.` : `${r.name} is hidden from the site.`,
                        )
                      }
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {results.length === 0 && (
          <div className="p-12 text-center">
            <div className="font-display text-2xl">No residences match.</div>
            <p className="mt-2 text-sm text-fg-muted">Adjust the search or status filters.</p>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-border bg-surface-2 px-4 py-3 text-xs text-fg-muted">
          <span>Showing {pageRows.length} of {results.length} matching ({residences.length} total)</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-md border border-border bg-surface px-2 py-1 hover:bg-bg disabled:opacity-40"
            >
              ← Prev
            </button>
            <span>Page {page} of {pageCount}</span>
            <button
              type="button"
              disabled={page >= pageCount}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-md border border-border bg-surface px-2 py-1 hover:bg-bg disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

function RowMenu({
  r,
  busy,
  onDuplicate,
  onSold,
  onTogglePublished,
}: {
  r: Residence;
  busy: boolean;
  onDuplicate: () => void;
  onSold: () => void;
  onTogglePublished: () => void;
}) {
  const slug = r.slug;
  const [open, setOpen] = useState(false);
  const item = "block w-full text-left px-3 py-2 text-fg-muted hover:bg-surface-2 hover:text-fg disabled:opacity-50";
  // Close the menu, then run the action
  const pick = (fn: () => void) => () => {
    setOpen(false);
    fn();
  };
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted hover:bg-surface-2 hover:text-fg"
        aria-label="Row actions"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="5" r="1" />
          <circle cx="12" cy="12" r="1" />
          <circle cx="12" cy="19" r="1" />
        </svg>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-40 mt-1 w-44 overflow-hidden rounded-lg border border-border bg-surface text-sm shadow-soft-lg">
            <Link href={`/residences/${slug}`} className="block px-3 py-2 text-fg-muted hover:bg-surface-2 hover:text-fg">View on site</Link>
            <Link href={`/admin/residences/${slug}/edit`} className="block px-3 py-2 text-fg-muted hover:bg-surface-2 hover:text-fg">Edit</Link>
            <button type="button" disabled={busy} onClick={pick(onDuplicate)} className={item}>Duplicate</button>
            {r.status !== "Sold" && (
              <button type="button" disabled={busy} onClick={pick(onSold)} className={item}>Mark as Sold</button>
            )}
            <button type="button" disabled={busy} onClick={pick(onTogglePublished)} className={`${item} border-t border-border`}>
              {r.published === false ? "Show on site" : "Hide from site"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
