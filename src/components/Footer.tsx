import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import MobileTabBar from "./MobileTabBar";
import ScrollTopButton from "./ScrollTopButton";
import { EMAIL, WHATSAPP, OFFICES } from "@/lib/contact";

// The one site footer. Every public page renders <Footer />.
const cols = [
  {
    title: "Explore",
    links: [
      { label: "All residences", href: "/residences" },
      { label: "Homes to buy", href: "/residences?intent=buy" },
      { label: "Homes to rent", href: "/residences?intent=rent" },
      { label: "Land", href: "/residences?intent=land" },
      { label: "Saved residences", href: "/saved" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Haven", href: "/about" },
      { label: "Our agents", href: "/agents" },
      { label: "Mortgage calculator", href: "/mortgage" },
      { label: "The Haven journal", href: "/journal" },
      { label: "List your property", href: "/list-property" },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-border bg-sand pb-28 pt-16 lg:pb-10">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-fg-muted">
              Verified homes, land and investment properties across Lagos, Abuja and Port Harcourt.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-bold text-fg">{c.title}</h3>
              <ul className="flex flex-col gap-2 text-sm text-fg-muted">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-fg">Contact</h3>
            <ul className="flex flex-col gap-2 text-sm text-fg-muted">
              {OFFICES.map((o) => (
                <li key={o} className="flex items-center gap-2">
                  <Icon name="pin" className="h-4 w-4 shrink-0" />
                  {o}
                </li>
              ))}
              <li className="flex items-center gap-2">
                <Icon name="mail" className="h-4 w-4 shrink-0" />
                <a href={`mailto:${EMAIL}`} className="break-all transition-colors hover:text-brand">{EMAIL}</a>
              </li>
            </ul>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-1 w-fit !px-5 !py-2.5"
            >
              <Icon name="chat" className="h-4 w-4" />
              WhatsApp us
            </a>
            <p className="pt-1 text-xs leading-5 text-fg-muted">
              Never pay inspection fees upfront or into a personal account. Report anything
              suspicious to us on WhatsApp.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border/80 pt-6 text-xs text-fg-muted md:flex-row">
          <p>© {new Date().getFullYear()} Haven Properties Limited. All rights reserved.</p>
          <div className="flex items-center gap-5 font-semibold">
            <Link href="/privacy" className="py-2 transition-colors hover:text-brand">Privacy</Link>
            <Link href="/terms" className="py-2 transition-colors hover:text-brand">Terms</Link>
          </div>
        </div>
      </div>
      {/* Phones: fixed bottom navigation (the extra pb-28 above keeps it off the content) */}
      <MobileTabBar />
      {/* Every page: floating "back to top" button, appears after scrolling down */}
      <ScrollTopButton />
    </footer>
  );
}
