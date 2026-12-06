import type { ReactNode } from "react";
import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

// Word-type emoji puzzles (v1.D): the emoji spell a word, phrase or title —
// the "emoji pictionary" intent Google attaches to "emoji puzzles". Distinct
// from Kwizicle's own emoji *math* game. Everything here is prerendered; each
// answer sits in a native <details> so readers can try first and crawlers
// still see the text.

export interface WordPuzzle {
  emoji: string;
  answer: string;
  /** how the clue reads, e.g. "🌧️ rain + 🏹 bow" */
  reads: string;
}

export interface PuzzleSection {
  id: string;
  title: string;
  intro: ReactNode;
  puzzles: WordPuzzle[];
}

export interface Faq {
  q: string;
  a: string;
}

const SITE = "https://kwizicle.com";

export function WordPuzzleHead({
  title,
  description,
  path,
  faqs,
}: {
  title: string;
  description: string;
  path: string;
  faqs: Faq[];
}) {
  const url = `${SITE}${path}`;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="article" />
      <meta property="og:site_name" content="Kwizicle" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE}/og.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE}/og.png`} />
      <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
    </Head>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <div className="w-full flex items-center mb-6">
      <Link to="/" className="p-2 -ml-2 rounded-lg hover:bg-muted" aria-label="Home">
        <ArrowLeft className="w-5 h-5" />
      </Link>
      <h1 className="text-2xl font-heading font-bold mx-auto pr-9 text-center">{children}</h1>
    </div>
  );
}

/** Sections are numbered continuously across the page (start offsets). */
export function PuzzleSections({ sections }: { sections: PuzzleSection[] }) {
  let n = 0;
  return (
    <>
      {sections.map(s => (
        <section key={s.id} id={s.id} className="flex flex-col gap-3">
          <h2 className="text-lg font-heading font-bold">{s.title}</h2>
          <div className="text-muted-foreground">{s.intro}</div>
          <ol className="flex flex-col gap-2">
            {s.puzzles.map(p => {
              n += 1;
              return (
                <li key={p.answer} className="rounded-xl border border-border px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs tabular-nums text-muted-foreground w-6">{n}.</span>
                    <span className="text-2xl tracking-wide">{p.emoji}</span>
                  </div>
                  <details className="mt-1 pl-9">
                    <summary className="cursor-pointer text-sm text-primary">Show answer</summary>
                    <p className="mt-1 font-semibold">{p.answer}</p>
                    <p className="text-sm text-muted-foreground">{p.reads}</p>
                  </details>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </>
  );
}

export function FaqSection({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-heading font-bold">Questions people ask</h2>
      {faqs.map(f => (
        <div key={f.q}>
          <h3 className="font-semibold">{f.q}</h3>
          <p className="text-muted-foreground">{f.a}</p>
        </div>
      ))}
    </section>
  );
}

export function RelatedLinks({ links }: { links: { to: string; label: string }[] }) {
  return (
    <nav className="flex flex-col gap-1 border-t border-border pt-4">
      <h2 className="text-sm font-semibold text-muted-foreground">More emoji puzzles</h2>
      {links.map(l => (
        <Link key={l.to} to={l.to} className="text-primary underline">
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
