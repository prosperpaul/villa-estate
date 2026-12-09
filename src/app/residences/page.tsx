import { Suspense } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ResidencesFilter from "@/components/ResidencesFilter";
import PropertyCard from "@/components/PropertyCard";
import { listResidences, type Residence } from "@/lib/residences";
import { listAgents } from "@/lib/agents-store";

export const metadata = {
  title: "Residences, Haven Properties",
  description: "Search physically inspected, title-verified homes. Filter by location, type, bedrooms and budget.",
};

export default async function ResidencesPage() {
  const agents = await listAgents();
  // Fetched on the server, then filtered instantly in the browser
  const residences = await listResidences();

  return (
    <>
      <Nav />
      <main className="pt-20">
        {/* Suspense is required because the filter reads the URL (useSearchParams),
            which makes Next.js build the filter in the browser. The fallback is a
            plain, server-built list of every listing, so Google (and slow phones)
            get real content and links instead of a "Loading" message. */}
        <Suspense fallback={<ResidencesFallback residences={residences} />}>
          <ResidencesFilter residences={residences} agents={agents} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

/* Shown until the interactive filter loads (and what search engines read) */
function ResidencesFallback({ residences }: { residences: Residence[] }) {
  return (
    <section className="container-x py-10">
      <h1 className="headline-lg mb-1.5 lg:!text-[56px] lg:!leading-[64px]">
        {residences.length} {residences.length === 1 ? "property" : "properties"} in the portfolio
      </h1>
      <p className="mb-10 text-[18px] leading-7 text-fg-muted">
        Every residence is physically inspected, with its title checked before publication.
      </p>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
        {residences.map((r, i) => (
          <PropertyCard key={r.slug} r={r} priority={i < 3} />
        ))}
      </div>
    </section>
  );
}
