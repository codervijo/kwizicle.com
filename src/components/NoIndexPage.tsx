import type { ReactNode } from "react";
import { Head, ClientOnly } from "vite-react-ssg";

// Wrapper for utility routes (/stats, /extras, /puzzle/:date, 404) that are
// prerendered only so they return a real HTML file — Cloudflare serves
// unknown paths as 404 (wrangler.jsonc not_found_handling: "404-page"), so
// every reachable route needs its own file. They carry `noindex` and no
// canonical so they never compete with or duplicate the indexable pages.
// Content is client-only: these pages read localStorage / per-user state.
export function NoIndexPage({ title, children }: { title: string; children: () => ReactNode }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <ClientOnly>{children}</ClientOnly>
    </>
  );
}
