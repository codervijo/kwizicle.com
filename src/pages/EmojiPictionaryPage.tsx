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

// /emoji-pictionary — target: "emoji pictionary" (1,000/mo US, KD 0; SERP
// has text pages: party-game sites, printables). Angle: a ready-to-play
// group game — rules, scoring, and rounds of TV shows, books and songs.
// No puzzle here may repeat one on the other word-puzzle pages.

const SECTIONS: PuzzleSection[] = [
  {
    id: "tv-shows",
    title: "Round 1: TV shows",
    intro: <p>Ten well-known series. Most clues show the setting or the famous character.</p>,
    puzzles: [
      { emoji: "🧟‍♂️🚶", answer: "The Walking Dead", reads: "🧟‍♂️ the dead + 🚶 walking" },
      { emoji: "👑🪑⚔️", answer: "Game of Thrones", reads: "👑 crown + 🪑 throne + ⚔️ war" },
      { emoji: "🧪🚐👨‍🦲", answer: "Breaking Bad", reads: "🧪 a chemistry teacher cooking in 🚐 an RV, 👨‍🦲 Walter White" },
      { emoji: "🦑🎮", answer: "Squid Game", reads: "🦑 squid + 🎮 game" },
      { emoji: "🏢📄", answer: "The Office", reads: "🏢 office + 📄 paper company" },
      { emoji: "👫👫☕", answer: "Friends", reads: "👫👫 six friends + ☕ the Central Perk coffee shop" },
      { emoji: "🚲🔦👾", answer: "Stranger Things", reads: "🚲 kids on bikes, 🔦 flashlights, 👾 a monster" },
      { emoji: "🟡👨‍👩‍👧‍👦", answer: "The Simpsons", reads: "🟡 a yellow 👨‍👩‍👧‍👦 family" },
      { emoji: "🧽👖", answer: "SpongeBob SquarePants", reads: "🧽 sponge + 👖 pants" },
      { emoji: "🐻👨‍🍳", answer: "The Bear", reads: "🐻 bear + 👨‍🍳 a chef running a restaurant" },
    ],
  },
  {
    id: "books",
    title: "Round 2: books",
    intro: <p>Classic books, from picture books to novels.</p>,
    puzzles: [
      { emoji: "🐛🍎🍐🍓", answer: "The Very Hungry Caterpillar", reads: "🐛 a caterpillar eating 🍎🍐🍓 fruit" },
      { emoji: "🧙‍♂️⚡👓", answer: "Harry Potter", reads: "🧙‍♂️ wizard, ⚡ lightning scar, 👓 glasses" },
      { emoji: "🗡️🐦", answer: "To Kill a Mockingbird", reads: "🗡️ to kill + 🐦 a bird" },
      { emoji: "🐋⛵🧔", answer: "Moby-Dick", reads: "🐋 a whale hunted from ⛵ a ship by 🧔 Captain Ahab" },
      { emoji: "🏹🔥👧", answer: "The Hunger Games", reads: "🏹 bow, 🔥 the girl on fire, 👧 Katniss" },
      { emoji: "🐷🕷️🕸️", answer: "Charlotte's Web", reads: "🐷 Wilbur the pig + 🕷️ Charlotte the spider + 🕸️ web" },
      { emoji: "🐱🎩", answer: "The Cat in the Hat", reads: "🐱 cat + 🎩 hat" },
      { emoji: "💚🥚🍖", answer: "Green Eggs and Ham", reads: "💚 green + 🥚 eggs + 🍖 ham" },
      { emoji: "🐰⏱️🕳️", answer: "Alice's Adventures in Wonderland", reads: "🐰 the White Rabbit, ⏱️ his watch, 🕳️ the rabbit hole" },
      { emoji: "🦁🧙‍♀️🚪", answer: "The Lion, the Witch and the Wardrobe", reads: "🦁 lion + 🧙‍♀️ witch + 🚪 wardrobe door" },
    ],
  },
  {
    id: "songs",
    title: "Round 3: songs",
    intro: <p>Song titles, mostly spelled out word by word.</p>,
    puzzles: [
      { emoji: "🎤☔", answer: "Singin' in the Rain", reads: "🎤 singing + ☔ rain" },
      { emoji: "🏨🌴", answer: "Hotel California", reads: "🏨 hotel + 🌴 California palm trees" },
      { emoji: "🟣🌧️", answer: "Purple Rain", reads: "🟣 purple + 🌧️ rain" },
      { emoji: "👁️🐅", answer: "Eye of the Tiger", reads: "👁️ eye + 🐅 tiger" },
      { emoji: "👧🔥", answer: "Girl on Fire", reads: "👧 girl + 🔥 fire" },
      { emoji: "🧊🧊👶", answer: "Ice Ice Baby", reads: "🧊🧊 ice ice + 👶 baby" },
      { emoji: "➡️☀️", answer: "Here Comes the Sun", reads: "➡️ here comes + ☀️ the sun" },
      { emoji: "💃👑", answer: "Dancing Queen", reads: "💃 dancing + 👑 queen" },
      { emoji: "⬆️🌈", answer: "Over the Rainbow", reads: "⬆️ over + 🌈 rainbow" },
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "How do you play emoji pictionary?",
    a: "One person shows or reads out a row of emoji, and everyone else tries to name the title or phrase it stands for. Play in rounds by category — TV shows, books, songs, movies — and give a point for each correct answer.",
  },
  {
    q: "How do you play emoji pictionary on Zoom or in a meeting?",
    a: "Share your screen with this page and scroll one puzzle at a time. Players type guesses in the chat; the first correct answer scores. Keep the answers closed until everyone has guessed.",
  },
  {
    q: "Can I print emoji pictionary?",
    a: "Yes — print this page and the answers stay hidden behind the closed “Show answer” toggles, so the printout works as a question sheet. Open the toggles before printing if you want an answer key.",
  },
  {
    q: "How do you make your own emoji pictionary questions?",
    a: "Pick a title, split it into its key words, and choose an emoji for each word or for the most famous image from it. Test it on one person first — if nobody can get it, swap the hardest emoji for a more obvious one.",
  },
  {
    q: "What is the difference between emoji pictionary and emoji puzzles?",
    a: "They are the same kind of puzzle. “Emoji pictionary” usually means playing it as a group game with rounds and scoring; “emoji puzzles” is the broader name.",
  },
];

export default function EmojiPictionaryPage() {
  const count = SECTIONS.reduce((n, s) => n + s.puzzles.length, 0);
  return (
    <div className="flex flex-col flex-1 px-4 py-6 max-w-md mx-auto w-full">
      <WordPuzzleHead
        title={`Emoji Pictionary: ${count} Questions With Answers`}
        description={`Play emoji pictionary with ${count} ready-made questions and answers in three rounds — TV shows, books and songs — plus rules for parties and Zoom.`}
        path="/emoji-pictionary"
        faqs={FAQS}
      />
      <PageTitle>Emoji Pictionary</PageTitle>

      <div className="flex flex-col gap-6 text-sm leading-relaxed">
        <p className="text-base">
          Emoji pictionary is a guessing game: a row of emoji stands for a title or phrase, and
          players race to name it. Below are {count} ready-to-play questions in three rounds — TV
          shows, books and songs — each with a hidden answer.
        </p>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-heading font-bold">How to play</h2>
          <ol className="list-decimal pl-5 flex flex-col gap-1">
            <li>Split into teams, or play every person for themselves.</li>
            <li>The host reads or shows one row of emoji at a time.</li>
            <li>Give each question 30 seconds. Write answers down so nobody copies.</li>
            <li>Reveal the answer. One point for the exact title, half a point if it&rsquo;s close.</li>
            <li>After each round, add up the points; most points after three rounds wins.</li>
          </ol>
          <p>
            A tip for hosts: start with the songs round. Song titles are spelled out word by word,
            so they warm people up before the TV round, where clues lean on famous scenes.
          </p>
        </section>

        <PuzzleSections sections={SECTIONS} />

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-heading font-bold">Want more rounds?</h2>
          <p>
            Add a movie round from the{" "}
            <Link to="/emoji-movie-quiz" className="text-primary underline">emoji movie quiz</Link>,
            a holiday round from the{" "}
            <Link to="/christmas-emoji-puzzles" className="text-primary underline">Christmas emoji puzzles</Link>,
            or a tie-breaker from the hard idioms on the{" "}
            <Link to="/emoji-puzzles" className="text-primary underline">main emoji puzzles page</Link>.
          </p>
        </section>

        <FaqSection faqs={FAQS} />

        <RelatedLinks
          links={[
            { to: "/emoji-puzzles", label: "Emoji puzzles with answers" },
            { to: "/emoji-movie-quiz", label: "Emoji movie quiz" },
            { to: "/emoji-puzzles-for-kids", label: "Emoji puzzles for kids" },
          ]}
        />
      </div>
    </div>
  );
}
