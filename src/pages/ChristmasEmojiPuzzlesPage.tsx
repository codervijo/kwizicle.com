import { Link } from "react-router-dom";
import {
  FaqSection,
  PageTitle,
  PuzzleSections,
  RelatedLinks,
  WordPuzzleHead,
  type Faq,
  type PuzzleSection,
} from "@/components/WordPuzzles";

// /christmas-emoji-puzzles — target: "christmas emoji puzzles (with answers)".
// Seasonal leaf of the /emoji-puzzles hub; no puzzle here may repeat one on
// the hub or the kids page.

const SECTIONS: PuzzleSection[] = [
  {
    id: "christmas-things",
    title: "Christmas things",
    intro: <p>Words and objects you&rsquo;d find around the house in December.</p>,
    puzzles: [
      { emoji: "🍬🦯", answer: "Candy cane", reads: "🍬 candy + 🦯 cane" },
      { emoji: "🫚🍞👨", answer: "Gingerbread man", reads: "🫚 ginger + 🍞 bread + 👨 man" },
      { emoji: "🧦🎁", answer: "Stocking stuffer", reads: "🧦 a stocking stuffed with 🎁 a small present" },
      { emoji: "🌿💋", answer: "Kissing under the mistletoe", reads: "🌿 mistletoe + 💋 a kiss" },
      { emoji: "🥛🍪🎅", answer: "Milk and cookies for Santa", reads: "🥛 milk + 🍪 cookies + 🎅 Santa" },
      { emoji: "🎅🛷🦌", answer: "Santa's sleigh", reads: "🎅 Santa + 🛷 sleigh pulled by 🦌 reindeer" },
    ],
  },
  {
    id: "christmas-songs",
    title: "Christmas songs",
    intro: <p>Every one of these is a well-known carol or holiday song.</p>,
    puzzles: [
      { emoji: "🦌🔴👃", answer: "Rudolph the Red-Nosed Reindeer", reads: "🦌 reindeer + 🔴 red + 👃 nose" },
      { emoji: "🔔🪨", answer: "Jingle Bell Rock", reads: "🔔 bell + 🪨 rock" },
      { emoji: "🤫🌙", answer: "Silent Night", reads: "🤫 silent + 🌙 night" },
      { emoji: "⚪🎄", answer: "White Christmas", reads: "⚪ white + 🎄 Christmas" },
      { emoji: "⛄🎩", answer: "Frosty the Snowman", reads: "⛄ a snowman brought to life by 🎩 a magic hat" },
      { emoji: "🔥🌰", answer: "The Christmas Song (Chestnuts Roasting on an Open Fire)", reads: "🌰 chestnuts + 🔥 roasting on an open fire" },
    ],
  },
  {
    id: "christmas-movies",
    title: "Christmas movies",
    intro: <p>Holiday films — think about the one scene everyone knows.</p>,
    puzzles: [
      { emoji: "🏠1️⃣👦", answer: "Home Alone", reads: "🏠 home + 1️⃣ alone + 👦 Kevin" },
      { emoji: "🧝🗽", answer: "Elf", reads: "🧝 an elf who travels to 🗽 New York" },
      { emoji: "🔨⛄", answer: "Do You Want to Build a Snowman? (Frozen)", reads: "🔨 build + ⛄ snowman" },
      { emoji: "🟢😠🎄", answer: "How the Grinch Stole Christmas", reads: "🟢 green + 😠 grumpy + 🎄 Christmas" },
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "How do I use these Christmas emoji puzzles at a party?",
    a: "Read or show each row of emoji, give everyone a minute to write down a guess, then reveal the answer. Scoring one point per correct answer works for mixed ages.",
  },
  {
    q: "Are these suitable for kids?",
    a: "The Christmas things and songs sections suit most children who know the songs. The movie clues assume the viewer has seen the films.",
  },
  {
    q: "Where are the answers?",
    a: "Tap “Show answer” under any puzzle to see the answer and how each emoji reads.",
  },
  {
    q: "Are there more emoji puzzles?",
    a: "Yes — the main emoji puzzles page has compound words, movies, idioms and harder sound-alike puzzles, all with answers.",
  },
];

export default function ChristmasEmojiPuzzlesPage() {
  const count = SECTIONS.reduce((n, s) => n + s.puzzles.length, 0);
  return (
    <div className="flex flex-col flex-1 px-4 py-6 max-w-md mx-auto w-full">
      <WordPuzzleHead
        title={`${count} Christmas Emoji Puzzles With Answers`}
        description={`${count} Christmas emoji puzzles with answers: holiday words, carols and Christmas movies. Guess from the emoji, then tap to reveal.`}
        path="/christmas-emoji-puzzles"
        faqs={FAQS}
      />
      <PageTitle>Christmas Emoji Puzzles</PageTitle>

      <div className="flex flex-col gap-6 text-sm leading-relaxed">
        <p className="text-base">
          {count} Christmas emoji puzzles with answers, in three rounds: holiday things, songs and
          movies. Guess what each row of emoji spells, then tap <strong>Show answer</strong>. They
          work well read aloud at a party or a family get-together.
        </p>
        <p>
          Song and movie clues usually picture the title word by word (🤫 silent + 🌙 night), so
          if you&rsquo;re stuck, try naming each emoji in order.
        </p>

        <PuzzleSections sections={SECTIONS} />

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-heading font-bold">A puzzle a day through the holidays</h2>
          <p>
            Kwizicle posts a free{" "}
            <Link to="/" className="text-primary underline">daily emoji math puzzle</Link> — the
            emoji are hidden numbers, and you get three tries.
          </p>
        </section>

        <FaqSection faqs={FAQS} />

        <RelatedLinks
          links={[
            { to: "/emoji-puzzles", label: "All emoji puzzles with answers" },
            { to: "/emoji-pictionary", label: "Emoji pictionary game rules and rounds" },
            { to: "/emoji-puzzles-for-kids", label: "Emoji puzzles for kids" },
          ]}
        />
      </div>
    </div>
  );
}
