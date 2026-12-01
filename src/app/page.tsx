import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import HomeHeader from "@/components/home/HomeHeader";
import HomeFooter from "@/components/home/HomeFooter";
import Icon, { type IconName } from "@/components/Icon";
import { listResidences, type Residence } from "@/lib/residences";
import { agents } from "@/lib/agents";
import { formatPrice, formatPriceShort } from "@/lib/format";
import { isLand, isRent, priceSuffix } from "@/lib/listing";

/* ------------------------------------------------------------------
   Landing page (Stitch design "Haven Properties, Nigerian real estate").
   It has its own look (Plus Jakarta Sans, espresso + sand, soft shadows);
   the rest of the site keeps the editorial style.
   Listings, stats and search options all come from the database.
   ------------------------------------------------------------------ */

// Loaded here (not in layout.tsx) so only the home page downloads this font
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Editorial copy from the design. Edit freely.
const features: { title: string; body: string; icon: IconName }[] = [
  {
    title: "Verified Titles",
    body: "Every listing is LASRERA & AGIS vetted with confirmed C of O or Governor's Consent for complete peace of mind.",
    icon: "verified",
  },
  {
    title: "Transparent Pricing",
    body: "Zero hidden fees or surprise agency markups. Clear Naira pricing and flexible milestone payment plans.",
    icon: "doc",
  },
  {
    title: "Expert Local Agents",
    body: "Dedicated Lagos & Abuja property advisors guiding you from private viewing to final key handover.",
    icon: "user",
  },
];

export default async function Home() {
  const residences = await listResidences();

  // Stats: real counts, not the design's placeholder "8K+"
  const stats = [
    { n: residences.filter((r) => r.status === "Available").length, label: "Homes available" },
    { n: residences.filter((r) => r.status === "Sold").length, label: "Homes sold" },
    { n: agents.length, label: "Trusted agents" },
  ];

  // Search dropdowns are built from what actually exists, so a search never comes back empty by design
  const regions = [...new Set(residences.map((r) => r.location.region).filter(Boolean))].sort();
  const types = [...new Set(residences.map((r) => r.type))].sort();
  const price = priceOptions(residences);

  const popular = residences.slice(0, 3);

  return (
    <div className={`${jakarta.className} min-h-screen bg-bg text-fg selection:bg-brand-soft`}>
      <HomeHeader />

      <main>
        {/* ============ HERO ============ */}
        <section className="pb-28 pt-10 lg:pb-36 lg:pt-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="space-y-6 lg:col-span-5">
                <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                  Find Your
                  <br />
                  Dream Home
                </h1>
                <p className="max-w-md text-base leading-relaxed text-fg-muted sm:text-lg">
                  Explore our curated selection of verified Nigerian properties tailored to your
                  lifestyle in Lagos, Abuja, and beyond.
                </p>
                <div className="pt-2">
                  <Link
                    href="/residences"
                    className="inline-flex items-center justify-center rounded-[8px] bg-brand px-8 py-3.5 text-sm font-semibold text-bg shadow-hv-card transition-colors hover:bg-brand-hover"
                  >
                    Explore Homes
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative h-[300px] overflow-hidden rounded-[24px] bg-sand shadow-hv-card sm:h-[460px] lg:h-[500px]">
                  <Image
                    src="/haven/home-hero.jpg"
                    alt="Modern Nigerian residence with a lit pool at dusk"
                    fill
                    priority
                    sizes="(min-width:1024px) 700px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Search bar, floating over the bottom of the hero.
              A plain GET form: it opens /residences?region=…&type=…&maxPrice=…,
              which the residences filter already understands. No JavaScript needed. */}
          <div className="relative z-20 mx-auto mt-10 max-w-5xl px-4 sm:px-6 lg:-mt-2 lg:translate-y-20 lg:px-10">
            <form
              action="/residences"
              method="get"
              className="grid grid-cols-1 items-center gap-3.5 rounded-[16px] bg-sand p-4 shadow-hv-floating sm:p-5 md:grid-cols-12"
            >
              <SearchSelect id="search-location" name="region" label="Location" icon="pin" className="md:col-span-3">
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
              <SearchSelect id="search-price" name="maxPrice" label="Price range" icon="search" className="md:col-span-4">
                <option value="">Any price</option>
                {price.map((p) => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
              </SearchSelect>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full rounded-[12px] bg-brand px-6 py-3.5 text-sm font-semibold text-bg transition-colors hover:bg-brand-hover"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* ============ ABOUT + REAL STATS ============ */}
        <section className="bg-surface pb-20 pt-16 lg:pb-24 lg:pt-32">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
            <div className="lg:col-span-6">
              <div className="relative h-[280px] overflow-hidden rounded-[24px] bg-sand shadow-hv-card sm:h-[400px]">
                <Image
                  src="/haven/home-about.jpg"
                  alt="Nigerian villa with a landscaped courtyard and pool"
                  fill
                  sizes="(min-width:1024px) 600px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-6 lg:col-span-6">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                We Help You To Find
                <br />
                Your Dream Home
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-fg-muted">
                From waterfront duplexes in Lekki to serene estates in Maitama, we connect you with
                properties backed by verified titles, including Certificate of Occupancy (C of O) and
                Governor&apos;s Consent, for a seamless buying or renting experience.
              </p>
              <div className="grid grid-cols-3 gap-6 border-t border-border pt-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-3xl font-extrabold sm:text-4xl">{s.n.toLocaleString("en-NG")}</p>
                    <p className="mt-1 text-xs font-medium text-fg-muted sm:text-sm">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ WHY CHOOSE US ============ */}
        <section className="bg-surface py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <div className="mx-auto mb-14 max-w-2xl space-y-3 text-center">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Why Choose Us</h2>
              <p className="text-base text-fg-muted">
                Elevating Nigerian real estate with verified documentation, transparent Naira pricing,
                and trusted local expertise.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {features.map((f) => (
                <div key={f.title} className="space-y-4 rounded-[16px] bg-sand p-8 transition-colors hover:bg-sand">
                  <span className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-bg">
                    <Icon name={f.icon} className={`h-6 w-6 ${f.icon === "verified" ? "text-verified" : "text-brand"}`} strokeWidth={2} />
                  </span>
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-fg-muted">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ POPULAR RESIDENCES (real listings) ============ */}
        <section className="bg-surface py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Our Popular Residences</h2>
            </div>

            {popular.length === 0 ? (
              <p className="text-center text-fg-muted">New homes are being verified. Check back soon.</p>
            ) : (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {popular.map((r, i) => (
                  <ResidenceCard key={r.slug} r={r} priority={i === 0} />
                ))}
              </div>
            )}

            <div className="mt-12 text-center">
              <Link
                href="/residences"
                className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
              >
                View all {residences.length} residences <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <HomeFooter regions={regions.slice(0, 3)} />
    </div>
  );
}

/* One property card: cover photo, area, specs, price, "View Home" */
function ResidenceCard({ r, priority }: { r: Residence; priority: boolean }) {
  const land = isLand(r);
  const place = [r.location.town, r.location.region].filter(Boolean).join(", ");
  return (
    <article className="flex flex-col overflow-hidden rounded-[16px] bg-sand shadow-hv-card transition-transform hover:-translate-y-1">
      <div className="relative h-56 bg-sand">
        {r.cover && (
          <Image
            src={r.cover}
            alt={r.name}
            fill
            priority={priority}
            sizes="(min-width:768px) 33vw, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between space-y-5 p-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-base font-bold">
            <Icon name="pin" className="h-4 w-4 shrink-0" strokeWidth={2.2} />
            <span>{place || r.name}</span>
          </div>
          <div className="flex items-center gap-6 text-xs font-semibold text-fg-muted">
            {/* Land has no bedrooms, so show plot size instead */}
            {land ? (
              <span>{r.plotArea.toLocaleString("en-NG")} sqm plot</span>
            ) : (
              <>
                <span>{r.beds} Beds</span>
                <span>{r.interiorArea.toLocaleString("en-NG")} sqm</span>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 pt-2">
          <Link
            href={`/residences/${r.slug}`}
            className="shrink-0 rounded-[8px] bg-brand px-5 py-2.5 text-xs font-semibold text-bg transition-colors hover:bg-brand-hover"
          >
            View Home
          </Link>
          <span className="text-right text-base font-extrabold text-brand">
            {formatPrice(r.price, r.currency)}
            {priceSuffix(r) && <span className="text-xs font-semibold text-fg-muted">{priceSuffix(r)}</span>}
          </span>
        </div>
      </div>
    </article>
  );
}

/* A white dropdown with an icon on the right, as in the design */
function SearchSelect({
  id,
  name,
  label,
  icon,
  className = "",
  children,
}: {
  id: string;
  name: string;
  label: string;
  icon: IconName;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">{label}</label>
      <select
        id={id}
        name={name}
        defaultValue=""
        className="w-full appearance-none rounded-[12px] border-0 bg-bg py-3.5 pl-4 pr-10 text-sm font-medium text-fg focus:outline-none focus:ring-2 focus:ring-brand/30"
      >
        {children}
      </select>
      <Icon
        name={icon}
        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
        strokeWidth={2}
      />
    </div>
  );
}

/**
 * "Up to …" price choices, built from real listing prices.
 * The residences page only applies a price cap to listings in its most common
 * currency, so we build the options from that same currency.
 */
function priceOptions(residences: Residence[]) {
  const counts = new Map<Residence["currency"], number>();
  for (const r of residences) counts.set(r.currency, (counts.get(r.currency) ?? 0) + 1);
  const currency = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  if (!currency) return [];

  // Sale prices only: a yearly rent (e.g. €790) would make a silly "Up to" option
  const prices = residences
    .filter((r) => r.currency === currency && !isRent(r))
    .map((r) => r.price)
    .sort((a, b) => a - b);
  if (prices.length === 0) return [];
  // Quarter points of the price list, rounded up to 2 significant figures, duplicates removed
  const caps = [0.25, 0.5, 0.75, 1].map((q) => niceCeil(prices[Math.ceil(q * prices.length) - 1]));
  return [...new Set(caps)].map((v) => ({ value: String(v), label: `Up to ${formatPriceShort(v, currency)}` }));
}

function niceCeil(n: number) {
  if (n <= 0) return n;
  const step = 10 ** (Math.floor(Math.log10(n)) - 1);
  return Math.ceil(n / step) * step;
}
