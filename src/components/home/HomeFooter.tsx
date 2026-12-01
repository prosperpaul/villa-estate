import Link from "next/link";
import MobileTabBar from "@/components/MobileTabBar";
import { WHATSAPP, OFFICES } from "@/lib/contact";

const company = [
  { label: "About Us", href: "/about" },
  { label: "Featured Homes", href: "/residences" },
  { label: "Our Agents", href: "/agents" },
  { label: "List Your Property", href: "/list-property" },
];

// Home page footer in the sand style. `regions` are real areas from the listings.
export default function HomeFooter({ regions }: { regions: string[] }) {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-border bg-sand pb-28 pt-14 lg:pb-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:grid-cols-2 sm:px-6 md:grid-cols-4 lg:px-10">
        <div className="space-y-3">
          <span className="text-xl font-extrabold tracking-tight">Haven Properties</span>
          <p className="text-sm leading-relaxed text-fg-muted">
            Verified homes and investment properties across Lagos, Abuja, and Port Harcourt.
          </p>
        </div>

        <FooterCol title="Company">
          {company.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="transition-colors hover:text-brand">{l.label}</Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Locations">
          {regions.map((r) => (
            <li key={r}>
              <Link href={`/residences?region=${encodeURIComponent(r)}`} className="transition-colors hover:text-brand">
                {r}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Contact">
          <li>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-brand"
            >
              WhatsApp us
            </a>
          </li>
          {OFFICES.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </FooterCol>
      </div>

      <p className="mx-auto mt-10 max-w-7xl px-4 text-xs text-fg-muted sm:px-6 lg:px-10">
        © {new Date().getFullYear()} Haven Properties Limited. All rights reserved.
      </p>

      {/* Phones: same bottom tab bar as the rest of the site (pb-28 above keeps it off the content) */}
      <MobileTabBar />
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2.5 text-sm">
      <h3 className="font-bold">{title}</h3>
      <ul className="space-y-2 text-fg-muted">{children}</ul>
    </div>
  );
}
