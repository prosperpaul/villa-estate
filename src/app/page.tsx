import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Icon, { type IconName } from "@/components/Icon";
import { listResidences, type Residence } from "@/lib/residences";
import { listAgents } from "@/lib/agents-store";
import { formatPrice, formatPriceShort } from "@/lib/format";
import { isLand, isRent, priceSuffix } from "@/lib/listing";

/* ------------------------------------------------------------------
   Landing page. Built only from the shared pieces (Nav, Footer,
   .container-x, .section, .card, .btn, .input), so it matches every
   other page. Listings, stats and search options come from the database.
   ------------------------------------------------------------------ */

// Editorial copy. Edit freely.
const features: { title: string; body: string; icon: IconName }[] = [
  {
    title: "Verified Titles",
    body: "Every listing is document-checked, with a confirmed C of O or Governor's Consent, for complete peace of mind.",
    icon: "verified",
  },
  {
    title: "Transparent Pricing",
    body: "No hidden fees or surprise agency markups. Clear Naira pricing and flexible milestone payment plans.",
    icon: "doc",
  },
  {
    title: "Expert Local Agents",
    body: "Dedicated Lagos and Abuja property advisors guiding you from private viewing to final key handover.",
    icon: "user",
  },
];

export default async function Home() {
  const agents = await listAgents();
  const residences = await listResidences();

  // Real counts, never placeholder numbers
  const stats = [
    { n: residences.filter((r) => r.status === "Available").length, label: "Homes available" },
    { n: residences.filter((r) => r.status === "Sold").length, label: "Homes sold" },
    { n: agents.length, label: "Trusted agents" },
  ];

  // Search dropdowns list only what exists, so a search never comes back empty by design
  const regions = [...new Set(residences.map((r) => r.location.region).filter(Boolean))].sort();
  const types = [...new Set(residences.map((r) => r.type))].sort();
  const price = priceOptions(residences);

  const popular = residences.slice(0, 3);

  return (
    <>
      <Nav />

      <main className="pt-20">
        {/* ============ HERO ============ */}
        <section className="pb-16 pt-10 lg:pb-0 lg:pt-16">
          <div className="container-x">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="space-y-6 lg:col-span-5">
                <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-fg sm:text-5xl lg:text-[3.6rem]">
                  Find Your
                  <br />
                  Dream Home
                </h1>
                <p className="max-w-md text-base leading-relaxed text-fg-muted sm:text-lg">
                  Explore our curated selection of verified Nigerian properties tailored to your
                  lifestyle in Lagos, Abuja, and beyond.
                </p>
                <Link href="/residences?intent=buy" className="btn btn-primary !px-8 !py-3.5">
                  Buy Home
                </Link>
              </div>

              <div className="lg:col-span-7">
                <div className="relative h-[300px] overflow-hidden rounded-3xl shadow-floating sm:h-[440px] lg:-mr-6 lg:h-[520px]">
                  <Image
                    src="/haven/hero.jpg"
                    alt="Modern villa with timber louvres, tropical garden and pool"
                    fill
                    priority
                    sizes="(min-width:1024px) 760px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Floating search bar: sits just below the hero photo (lg:mt-10) and
              overlaps into the next section (lg:-mb-14). A plain GET form: it opens
              /residences?region=…&type=…&maxPrice=…, which the residences filter reads. */}
          <div className="container-x relative z-20 mt-10 lg:-mb-14 lg:mt-10">
            <form
              action="/residences"
              method="get"
              className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-3 rounded-2xl bg-sand p-4 shadow-floating sm:p-5 md:grid-cols-12"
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
              <button type="submit" className="btn btn-primary w-full !py-3.5 md:col-span-2">
                Search
              </button>
            </form>
          </div>
        </section>

        {/* ============ WE HELP YOU + REAL STATS ============ */}
        <section className="section bg-surface lg:pt-36">
          <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="relative h-[280px] overflow-hidden rounded-3xl shadow-card sm:h-[400px]">
                <Image
                  src="/haven/home-about.jpg"
                  alt="Villa with a landscaped courtyard and pool"
                  fill
                  sizes="(min-width:1024px) 600px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-6 lg:col-span-6">
              <h2 className="headline-lg text-fg">
                We Help You To Find
                <br />
                Your Dream Home
              </h2>
              <p className="max-w-lg leading-relaxed text-fg-muted">
                From waterfront duplexes in Lekki to serene estates in Maitama, we connect you with
                properties backed by verified titles, including Certificate of Occupancy (C of O) and
                Governor&apos;s Consent, for a seamless buying or renting experience.
              </p>
              <div className="grid grid-cols-3 gap-6 border-t border-border pt-5">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-3xl font-extrabold text-brand sm:text-4xl">{s.n.toLocaleString("en-NG")}</p>
                    <p className="mt-1 text-xs font-medium text-fg-muted sm:text-sm">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ WHY CHOOSE US ============ */}
        <section className="section">
          <div className="container-x">
            <SectionTitle
              title="Why Choose Us"
              body="Elevating Nigerian real estate with verified documentation, transparent Naira pricing, and trusted local expertise."
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {features.map((f) => (
                <div key={f.title} className="card card-tan space-y-4 p-8 shadow-none">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface shadow-sm">
                    <Icon
                      name={f.icon}
                      className={`h-6 w-6 ${f.icon === "verified" ? "text-verified" : "text-brand"}`}
                      strokeWidth={2}
                    />
                  </span>
                  <h3 className="headline-sm">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-fg-muted">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ POPULAR RESIDENCES (real listings) ============ */}
        <section className="section bg-surface">
          <div className="container-x">
            <SectionTitle title="Our Popular Residences" />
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
              <Link href="/residences" className="btn btn-secondary">
                View all {residences.length} residences <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function SectionTitle({ title, body }: { title: string; body?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
      <h2 className="headline-lg text-fg">{title}</h2>
      {body && <p className="text-fg-muted">{body}</p>}
    </div>
  );
}

/* Property card: photo, area, key details, price, "View Home" */
function ResidenceCard({ r, priority }: { r: Residence; priority: boolean }) {
  const land = isLand(r);
  const place = [r.location.town, r.location.region].filter(Boolean).join(", ");
  return (
    <article className="card lift flex flex-col">
      <div className="relative h-56 bg-sand">
        {r.cover && (
          <Image src={r.cover} alt={r.name} fill priority={priority} sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div className="space-y-2">
          <h3 className="headline-sm">{r.name}</h3>
          <p className="flex items-center gap-1.5 text-sm text-fg-muted">
            <Icon name="pin" className="h-4 w-4 shrink-0" />
            {place}
          </p>
          <div className="flex items-center gap-5 pt-1 text-xs font-semibold text-fg-muted">
            {/* Land has no bedrooms, so show plot size instead */}
            {land ? (
              <span>{r.plotArea.toLocaleString("en-NG")} sqm plot</span>
            ) : (
              <>
                <span className="flex items-center gap-1"><Icon name="bed" className="h-4 w-4" />{r.beds} Beds</span>
                <span>{r.interiorArea.toLocaleString("en-NG")} sqm</span>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="text-lg font-extrabold text-brand">
            {formatPrice(r.price, r.currency)}
            {priceSuffix(r) && <span className="text-xs font-semibold text-fg-muted">{priceSuffix(r)}</span>}
          </span>
          <Link href={`/residences/${r.slug}`} className="btn btn-primary shrink-0 !px-4 !py-2 text-xs">
            View Home
          </Link>
        </div>
      </div>
    </article>
  );
}

/* Dropdown in the shared .input style, with an icon on the right */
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
      <select id={id} name={name} defaultValue="" className="input appearance-none !border-transparent !py-3.5 pr-10 text-sm font-medium">
        {children}
      </select>
      <Icon name={icon} className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" strokeWidth={2} />
    </div>
  );
}

/**
 * "Up to …" price choices, built from real sale prices.
 * The residences page only applies a price cap to listings in its most common
 * currency, so the options use that same currency.
 */
function priceOptions(residences: Residence[]) {
  const counts = new Map<Residence["currency"], number>();
  for (const r of residences) counts.set(r.currency, (counts.get(r.currency) ?? 0) + 1);
  const currency = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  if (!currency) return [];

  // Sale prices only: a yearly rent would make a silly "Up to" option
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
