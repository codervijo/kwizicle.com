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

// /emoji-movie-quiz — target: "emoji movie quiz" (210/mo US, KD 0; a text
// site ranks on page 1). No movie here may repeat one on the other
// word-puzzle pages (hub, kids, Christmas).

const SECTIONS: PuzzleSection[] = [
  {
    id: "easy-movies",
    title: "Easy movies",
    intro: <p>Big titles where the emoji spell the name almost directly.</p>,
    puzzles: [
      { emoji: "🐝🎬", answer: "Bee Movie", reads: "🐝 bee + 🎬 movie" },
      { emoji: "🧊🦥🐿️", answer: "Ice Age", reads: "🧊 ice + 🦥 Sid the sloth + 🐿️ Scrat" },
      { emoji: "🍯🐻", answer: "Winnie the Pooh", reads: "🍯 honey-loving 🐻 bear" },
      { emoji: "🖤🐆", answer: "Black Panther", reads: "🖤 black + 🐆 panther" },
      { emoji: "🦍🏙️", answer: "King Kong", reads: "🦍 a giant ape on 🏙️ a skyscraper" },
      { emoji: "🧞‍♂️🪔", answer: "Aladdin", reads: "🧞‍♂️ genie + 🪔 magic lamp" },
      { emoji: "😊🦶🐧", answer: "Happy Feet", reads: "😊 happy + 🦶 feet + 🐧 a dancing penguin" },
      { emoji: "🚆🐉", answer: "How to Train Your Dragon", reads: "🚆 train + 🐉 dragon" },
      { emoji: "🧠😊😢😡", answer: "Inside Out", reads: "🧠 inside a mind, with 😊 Joy, 😢 Sadness and 😡 Anger" },
      { emoji: "🌊🌺👧🐓", answer: "Moana", reads: "🌊 the ocean, 🌺 an island girl and 🐓 Heihei the rooster" },
    ],
  },
  {
    id: "medium-movies",
    title: "Medium movies",
    intro: <p>You&rsquo;ll need to recognise the famous scene or prop.</p>,
    puzzles: [
      { emoji: "🏴‍☠️🌊⚓", answer: "Pirates of the Caribbean", reads: "🏴‍☠️ pirates + 🌊 the sea + ⚓ ships" },
      { emoji: "🧛‍♂️🐺👩", answer: "Twilight", reads: "🧛‍♂️ a vampire, 🐺 a werewolf and 👩 Bella" },
      { emoji: "🥊🏃‍♂️🪜", answer: "Rocky", reads: "🥊 a boxer who 🏃‍♂️ runs up 🪜 the museum steps" },
      { emoji: "🚀🌌⚔️", answer: "Star Wars", reads: "🚀 spaceships + 🌌 galaxy + ⚔️ lightsabers" },
      { emoji: "🔙🚗⏰", answer: "Back to the Future", reads: "🔙 back + 🚗 the time-travelling car + ⏰ time" },
      { emoji: "🍫📦🏃", answer: "Forrest Gump", reads: "🍫📦 “life is like a box of chocolates” + 🏃 run, Forrest, run" },
      { emoji: "🌹👸👹", answer: "Beauty and the Beast", reads: "🌹 the rose, 👸 Belle and 👹 the Beast" },
      { emoji: "🎈🤡", answer: "It", reads: "🎈 a red balloon held by 🤡 Pennywise the clown" },
      { emoji: "👨‍👩‍👧‍👦💀🎸", answer: "Coco", reads: "👨‍👩‍👧‍👦 family + 💀 the Land of the Dead + 🎸 guitar" },
      { emoji: "🏎️💨😠", answer: "The Fast and the Furious", reads: "🏎️💨 fast + 😠 furious" },
    ],
  },
  {
    id: "hard-movies",
    title: "Hard movies",
    intro: <p>Wordplay and less obvious clues. Read them out loud.</p>,
    puzzles: [
      { emoji: "🤔👩", answer: "Wonder Woman", reads: "🤔 wonder + 👩 woman" },
      { emoji: "🕶️💊", answer: "The Matrix", reads: "🕶️ Neo's sunglasses + 💊 the red pill or the blue pill" },
      { emoji: "🚀🌽⏳", answer: "Interstellar", reads: "🚀 space travel, 🌽 dying corn fields, ⏳ time slowing down" },
      { emoji: "👠🦁🤖🌪️", answer: "The Wizard of Oz", reads: "👠 ruby slippers, 🦁 the Lion, 🤖 the Tin Man, 🌪️ the tornado" },
      { emoji: "❄️⚪👸🍎", answer: "Snow White", reads: "❄️ snow + ⚪ white + 👸 princess + 🍎 the poisoned apple" },
      { emoji: "🐺🧱💵", answer: "The Wolf of Wall Street", reads: "🐺 wolf + 🧱 wall + 💵 money" },
      { emoji: "🌍🐒", answer: "Planet of the Apes", reads: "🌍 planet + 🐒 apes" },
      { emoji: "🦸‍♂️🦸‍♀️🛡️🔨", answer: "The Avengers", reads: "🦸‍♂️🦸‍♀️ superheroes, 🛡️ Captain America's shield, 🔨 Thor's hammer" },
      { emoji: "💖👱‍♀️", answer: "Barbie", reads: "💖 pink + 👱‍♀️ a blonde doll" },
      { emoji: "💣👨‍🔬", answer: "Oppenheimer", reads: "💣 the atomic bomb + 👨‍🔬 the scientist behind it" },
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "How does the emoji movie quiz work?",
    a: "Each row of emoji stands for one movie. Guess the title, then tap “Show answer” to check it and see how each emoji is read. The quiz runs from easy to hard.",
  },
  {
    q: "What's the best way to guess a movie from emoji?",
    a: "First try reading the emoji as the title word by word (🐝🎬 = Bee Movie). If that fails, think of the scene everybody remembers from the film — a red balloon, a box of chocolates, ruby slippers.",
  },
  {
    q: "Can I use this quiz for a party or a class?",
    a: "Yes. Show one row at a time, give everyone 30 seconds to write a title, and score a point per correct answer. Pair it with the emoji pictionary rounds for a longer game.",
  },
  {
    q: "Are there more emoji movie puzzles?",
    a: "The main emoji puzzles page has another 15 movies, the kids page has family films, and the Christmas page has holiday movies — none of them repeat the ones here.",
  },
];

export default function EmojiMovieQuizPage() {
  const count = SECTIONS.reduce((n, s) => n + s.puzzles.length, 0);
  return (
    <div className="flex flex-col flex-1 px-4 py-6 max-w-md mx-auto w-full">
      <WordPuzzleHead
        title={`Emoji Movie Quiz: Guess ${count} Movies From Emoji`}
        description={`Guess ${count} movies from emoji, easy to hard — Pixar, superheroes, classics. Every answer is hidden until you tap, with how each emoji reads.`}
        path="/emoji-movie-quiz"
        faqs={FAQS}
      />
      <PageTitle>Emoji Movie Quiz</PageTitle>

      <div className="flex flex-col gap-6 text-sm leading-relaxed">
        <p className="text-base">
          Can you guess the movie from the emoji? Here are {count} films in three levels, from
          titles the emoji spell out directly to ones that need a famous scene or a bit of wordplay.
          Tap <strong>Show answer</strong> under each to check.
        </p>
        <p>
          Keep score as you go: a perfect run on the easy level is common, but most people drop a
          few on the hard level, where clues like 🤔👩 rely on reading the emoji as words rather
          than pictures.
        </p>

        <PuzzleSections sections={SECTIONS} />

        <FaqSection faqs={FAQS} />

        <p>
          Prefer numbers to movies? Try Kwizicle&rsquo;s{" "}
          <Link to="/" className="text-primary underline">daily emoji math puzzle</Link>.
        </p>

        <RelatedLinks
          links={[
            { to: "/emoji-puzzles", label: "Emoji puzzles with answers" },
            { to: "/emoji-pictionary", label: "Emoji pictionary rounds and rules" },
            { to: "/emoji-puzzles-for-kids", label: "Family movie emoji puzzles for kids" },
          ]}
        />
      </div>
    </div>
  );
}
