import Image from "next/image";

export type Section = { h: string; p: (string | string[])[] };
export type Lang = { title: string; intro?: string; sections: Section[] };

export const COMPANY = "Syumul Digital Sdn. Bhd.";
export const ADDRESS = "Lot 788 Kampung Pasir, 44100 Kerling, Selangor, Malaysia";
export const EMAIL = "syumulapp@gmail.com";
export const UPDATED = "31 December 2026";
export const UPDATED_MS = "31 Disember 2026";

function Body({ lang }: { lang: Lang }) {
  return (
    <>
      {lang.intro && <p className="legal-intro">{lang.intro}</p>}
      {lang.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((x, i) =>
            Array.isArray(x) ? (
              <ul key={i}>
                {x.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{x}</p>
            ),
          )}
        </section>
      ))}
    </>
  );
}

export default function LegalPage({ en, ms }: { en: Lang; ms: Lang }) {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="/" aria-label="Syumul">
            <Image src="/syumul-wordmark.png" alt="Syumul" width={458} height={131} priority />
          </a>
          <nav aria-label="Legal">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/support">Support</a>
            <a href="/delete-account">Delete account</a>
          </nav>
        </div>
      </header>

      <main className="legal wrap">
        <div className="legal-lang">
          <a href="#en">English</a>
          <span>·</span>
          <a href="#ms">Bahasa Melayu</a>
        </div>

        <article id="en" lang="en">
          <h1>{en.title}</h1>
          <p className="legal-meta">
            {COMPANY} · Last updated {UPDATED}
          </p>
          <Body lang={en} />
        </article>

        <hr />

        <article id="ms" lang="ms">
          <h1>{ms.title}</h1>
          <p className="legal-meta">
            {COMPANY} · Kemas kini terakhir {UPDATED_MS}
          </p>
          <Body lang={ms} />
        </article>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <p>
              {COMPANY}
              <br />
              {ADDRESS}
            </p>
          </div>
          <nav aria-label="Footer">
            <a href="/">Home</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/support">Support</a>
            <a href="/delete-account">Delete account</a>
          </nav>
          <small>
            © {new Date().getFullYear()} {COMPANY}
          </small>
        </div>
      </footer>
    </>
  );
}
