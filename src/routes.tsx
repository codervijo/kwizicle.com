import { Navigate } from "react-router-dom";
import type { RouteRecord } from "vite-react-ssg";
import Layout from "@/App";
import HomePage from "@/pages/HomePage";
import EmojiMathPuzzlePage from "@/pages/EmojiMathPuzzlePage";
import BlogEmojiPuzzlesWithAnswers from "@/pages/BlogEmojiPuzzlesWithAnswers";
import StatsPage from "@/pages/StatsPage";
import ExtrasPage from "@/pages/ExtrasPage";
import NotFound from "@/pages/NotFound";
import EmojiPuzzlesPage from "@/pages/EmojiPuzzlesPage";
import EmojiPuzzlesForKidsPage from "@/pages/EmojiPuzzlesForKidsPage";
import ChristmasEmojiPuzzlesPage from "@/pages/ChristmasEmojiPuzzlesPage";
import EmojiPictionaryPage from "@/pages/EmojiPictionaryPage";
import EmojiMovieQuizPage from "@/pages/EmojiMovieQuizPage";
import { ArchivePage, PuzzleByDatePage, AnswerByDatePage } from "@/pages/ArchivePages";
import { NoIndexPage } from "@/components/NoIndexPage";

// Route table for vite-react-ssg (data router). The content pages, /archive
// and /answer/<date> for past days are prerendered at build time — see
// vite.config.ts `ssgOptions.includedRoutes`. Utility routes (/stats, /extras,
// /puzzle/:date, 404) are prerendered too, as noindex shells, because
// Cloudflare returns a real 404 for any path without a file
// (wrangler.jsonc not_found_handling: "404-page"). /today and /how-to-play
// are 301s in public/_redirects; the <Navigate>s below only cover in-app nav.
export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "emoji-math-puzzle", element: <EmojiMathPuzzlePage /> },
      { path: "blog/emoji-puzzles-with-answers", element: <BlogEmojiPuzzlesWithAnswers /> },

      // Word-type emoji puzzles (v1.D) — hub + leaves.
      { path: "emoji-puzzles", element: <EmojiPuzzlesPage /> },
      { path: "emoji-puzzles-for-kids", element: <EmojiPuzzlesForKidsPage /> },
      { path: "christmas-emoji-puzzles", element: <ChristmasEmojiPuzzlesPage /> },
      { path: "emoji-pictionary", element: <EmojiPictionaryPage /> },
      { path: "emoji-movie-quiz", element: <EmojiMovieQuizPage /> },

      // Legacy paths → their replacements (the daily game moved to the
      // homepage; how-to-play merged into /emoji-math-puzzle).
      { path: "today", element: <Navigate to="/" replace /> },
      { path: "how-to-play", element: <Navigate to="/emoji-math-puzzle" replace /> },

      { path: "extras", element: <NoIndexPage title="Extra Puzzles — Kwizicle">{() => <ExtrasPage />}</NoIndexPage> },
      { path: "stats", element: <NoIndexPage title="Your Stats — Kwizicle">{() => <StatsPage />}</NoIndexPage> },

      // Archive (see src/pages/ArchivePages.tsx). /puzzle/:date is a noindex replay.
      { path: "archive", element: <ArchivePage /> },
      { path: "puzzle/:date", element: <NoIndexPage title="Replay a Past Puzzle — Kwizicle">{() => <PuzzleByDatePage />}</NoIndexPage> },
      { path: "answer/:date", element: <AnswerByDatePage /> },

      { path: "*", element: <NotFound /> },
    ],
  },
];
