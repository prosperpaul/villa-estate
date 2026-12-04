import Nav from "./Nav";
import Footer from "./Footer";

export type LegalSection = { heading: string; paragraphs?: string[]; bullets?: string[] };

/** Shared layout for the Privacy and Terms pages: title, date, numbered sections. */
export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <article className="container-x section max-w-3xl">
          <p className="eyebrow">Last updated {updated}</p>
          <h1 className="headline-lg pt-2">{title}</h1>
          <p className="pt-4 text-[17px] leading-7 text-fg-muted">{intro}</p>

          <ol className="mt-10 space-y-10">
            {sections.map((s, i) => (
              <li key={s.heading}>
                <h2 className="headline-sm">
                  <span className="text-brand">{i + 1}.</span> {s.heading}
                </h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="pt-3 leading-7 text-fg-muted">{p}</p>
                ))}
                {s.bullets && (
                  <ul className="list-disc space-y-1.5 pl-5 pt-3 leading-7 text-fg-muted marker:text-brand">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </article>
      </main>
      <Footer />
    </>
  );
}
