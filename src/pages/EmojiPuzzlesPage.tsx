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

// /emoji-puzzles — target: "emoji puzzles" (+ "emoji puzzles with answers",
// "hard emoji puzzles", "emoji puzzles for adults", "emoji word/rebus
// puzzles"). Hub for the word-type cluster; leaves: /emoji-puzzles-for-kids,
// /christmas-emoji-puzzles. Puzzles here must not repeat on the leaves.

const SECTIONS: PuzzleSection[] = [
  {
    id: "compound-words",
    title: "Easy emoji word puzzles: compound words",
    intro: <p>Two emoji, two halves of one word. Say each picture out loud and push the words together.</p>,
    puzzles: [
      { emoji: "🌞🌻", answer: "Sunflower", reads: "🌞 sun + 🌻 flower" },
      { emoji: "🔥🪰", answer: "Firefly", reads: "🔥 fire + 🪰 fly" },
      { emoji: "⭐🐟", answer: "Starfish", reads: "⭐ star + 🐟 fish" },
      { emoji: "🌧️🏹", answer: "Rainbow", reads: "🌧️ rain + 🏹 bow (as in bow and arrow)" },
      { emoji: "🧈🪰", answer: "Butterfly", reads: "🧈 butter + 🪰 fly" },
      { emoji: "🍳🎂", answer: "Pancake", reads: "🍳 pan + 🎂 cake" },
      { emoji: "🐎👞", answer: "Horseshoe", reads: "🐎 horse + 👞 shoe" },
      { emoji: "❄️👨", answer: "Snowman", reads: "❄️ snow + 👨 man" },
      { emoji: "🔑🛹", answer: "Keyboard", reads: "🔑 key + 🛹 board" },
      { emoji: "🦶⚽", answer: "Football", reads: "🦶 foot + ⚽ ball" },
      { emoji: "🦷🖌️", answer: "Toothbrush", reads: "🦷 tooth + 🖌️ brush" },
      { emoji: "🐶🏠", answer: "Doghouse", reads: "🐶 dog + 🏠 house" },
    ],
  },
  {
    id: "movies",
    title: "Medium: guess the movie",
    intro: (
      <p>
        Movie clues pick out the one image everybody remembers — a character, a prop, the big
        moment. Think about what the emoji are <em>doing</em> together, not just what each one is.
      </p>
    ),
    puzzles: [
      { emoji: "🦁👑", answer: "The Lion King", reads: "🦁 lion + 👑 king" },
      { emoji: "❄️👸", answer: "Frozen", reads: "❄️ ice and snow + 👸 a royal sister with ice powers" },
      { emoji: "🕷️🧑", answer: "Spider-Man", reads: "🕷️ spider + 🧑 man" },
      { emoji: "🚢🧊💔", answer: "Titanic", reads: "🚢 ship hits 🧊 iceberg, 💔 tragic love story" },
      { emoji: "🦖🏞️", answer: "Jurassic Park", reads: "🦖 dinosaur + 🏞️ park" },
      { emoji: "🧙‍♂️💍🌋", answer: "The Lord of the Rings", reads: "🧙‍♂️ wizard, 💍 the ring, 🌋 the volcano it must be thrown into" },
      { emoji: "🐠🔍", answer: "Finding Nemo", reads: "🐠 clownfish + 🔍 searching" },
      { emoji: "👻🚫", answer: "Ghostbusters", reads: "👻 ghost + 🚫 the no-ghosts logo" },
      { emoji: "🏠🎈👴", answer: "Up", reads: "🏠 a house lifted by 🎈 balloons, 👴 flown by an old man" },
      { emoji: "🍫🏭", answer: "Charlie and the Chocolate Factory", reads: "🍫 chocolate + 🏭 factory" },
      { emoji: "🦇🧑", answer: "Batman", reads: "🦇 bat + 🧑 man" },
      { emoji: "🐀👨‍🍳", answer: "Ratatouille", reads: "🐀 a rat who wants to be 👨‍🍳 a chef" },
      { emoji: "🤠🚀🧸", answer: "Toy Story", reads: "🤠 Woody, 🚀 Buzz, 🧸 toys" },
      { emoji: "👽📞🏠", answer: "E.T. the Extra-Terrestrial", reads: "👽 alien, 📞 phone, 🏠 home — “E.T. phone home”" },
      { emoji: "🦈🏖️😱", answer: "Jaws", reads: "🦈 shark + 🏖️ beach + 😱 panic" },
    ],
  },
  {
    id: "phrases",
    title: "Tricky: phrases and idioms",
    intro: (
      <p>
        Idiom clues are literal pictures of a figurative saying. If the emoji make no sense
        together, that&rsquo;s the hint — look for a phrase that would be absurd if you took it
        word for word.
      </p>
    ),
    puzzles: [
      { emoji: "🌧️🐱🐶", answer: "Raining cats and dogs", reads: "🌧️ raining + 🐱 cats + 🐶 dogs" },
      { emoji: "🧩🍰", answer: "Piece of cake", reads: "🧩 piece + 🍰 cake" },
      { emoji: "🐘🛋️", answer: "The elephant in the room", reads: "🐘 elephant + 🛋️ living room" },
      { emoji: "🐦🐦1️⃣🪨", answer: "Kill two birds with one stone", reads: "🐦🐦 two birds + 1️⃣🪨 one stone" },
      { emoji: "🥶🦶", answer: "Cold feet", reads: "🥶 cold + 🦶 feet" },
      { emoji: "🐊😢", answer: "Crocodile tears", reads: "🐊 crocodile + 😢 tears" },
      { emoji: "🍎👁️", answer: "The apple of my eye", reads: "🍎 apple + 👁️ eye" },
      { emoji: "🔨🧊", answer: "Break the ice", reads: "🔨 break + 🧊 ice" },
      { emoji: "⏰💰", answer: "Time is money", reads: "⏰ time + 💰 money" },
      { emoji: "1️⃣🔵🌙", answer: "Once in a blue moon", reads: "1️⃣ once + 🔵 blue + 🌙 moon" },
      { emoji: "🐂🏺🏪", answer: "A bull in a china shop", reads: "🐂 bull + 🏺 china + 🏪 shop" },
      { emoji: "🔥🥔", answer: "Hot potato", reads: "🔥 hot + 🥔 potato" },
    ],
  },
  {
    id: "hard",
    title: "Hard emoji puzzles: sound-alikes (rebus)",
    intro: (
      <p>
        The hardest emoji puzzles use pictures for their <em>sound</em>, not their meaning: 👁️ can
        be “I”, 🐝 can be “be” or the letter B. When nothing literal fits, read the clue aloud.
      </p>
    ),
    puzzles: [
      { emoji: "👁️❤️🍕", answer: "I love pizza", reads: "👁️ eye sounds like “I” + ❤️ love + 🍕 pizza" },
      { emoji: "🐝🍃", answer: "Belief", reads: "🐝 bee sounds like “be” + 🍃 leaf sounds like “lief”" },
      { emoji: "🧠🌪️", answer: "Brainstorm", reads: "🧠 brain + 🌪️ storm" },
      { emoji: "💡🏠", answer: "Lighthouse", reads: "💡 light + 🏠 house" },
      { emoji: "🥜🐚", answer: "In a nutshell", reads: "🥜 nut + 🐚 shell" },
      { emoji: "🍯🌙", answer: "Honeymoon", reads: "🍯 honey + 🌙 moon" },
      { emoji: "😴🚶", answer: "Sleepwalk", reads: "😴 sleep + 🚶 walk" },
      { emoji: "🦶🖨️", answer: "Footprint", reads: "🦶 foot + 🖨️ print" },
      { emoji: "🕸️📍", answer: "Website", reads: "🕸️ web + 📍 site (a location pin)" },
      { emoji: "🌙🚶", answer: "Moonwalk", reads: "🌙 moon + 🚶 walk" },
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "What is an emoji puzzle?",
    a: "An emoji puzzle is a short string of emoji that stands for a word, phrase, title or number. Word-type emoji puzzles (sometimes called emoji pictionary or emoji rebus puzzles) spell out an answer; emoji math puzzles turn each emoji into a hidden number you solve for.",
  },
  {
    q: "How do you solve emoji puzzles?",
    a: "Name each emoji out loud, then try three readings: the literal words pushed together (🦷🖌️ = toothbrush), the scene they describe (🚢🧊💔 = Titanic) and their sounds (👁️ = “I”, 🐝 = “be”). Count the emoji too — the number usually matches the number of words or syllables.",
  },
  {
    q: "Where are the answers?",
    a: "Every puzzle on this page has a “Show answer” toggle underneath it with the answer and a breakdown of how each emoji reads.",
  },
  {
    q: "What makes an emoji puzzle hard?",
    a: "Sound-alike clues. When an emoji stands for how a word sounds rather than what it means — a bee for “be”, an eye for “I” — most people stall because they keep looking for a literal meaning.",
  },
  {
    q: "Are there emoji puzzles for kids?",
    a: "Yes — the compound-word section above suits most children who can read, and there is a separate page of easier emoji puzzles for kids with animals, food and family movies.",
  },
  {
    q: "Is there a daily emoji puzzle?",
    a: "Kwizicle posts a new emoji math puzzle every day: the emoji stand for numbers and you solve the equations for the hidden value in three tries.",
  },
];

export default function EmojiPuzzlesPage() {
  const count = SECTIONS.reduce((n, s) => n + s.puzzles.length, 0);
  return (
    <div className="flex flex-col flex-1 px-4 py-6 max-w-md mx-auto w-full">
      <WordPuzzleHead
        title={`${count} Emoji Puzzles With Answers — Easy to Hard`}
        description={`${count} emoji puzzles with answers: compound words, movies, idioms and sound-alike riddles. Guess what the emoji spell, then tap to reveal each answer.`}
        path="/emoji-puzzles"
        faqs={FAQS}
      />
      <PageTitle>Emoji Puzzles</PageTitle>

      <div className="flex flex-col gap-6 text-sm leading-relaxed">
        <p className="text-base">
          Here are {count} emoji puzzles with answers. Each row of emoji spells out a word, a movie
          or a saying — work out what it is, then tap <strong>Show answer</strong> to check and see
          how every emoji reads. They start easy and get harder as you scroll.
        </p>
        <p>
          Teaching a class? There&rsquo;s a free{" "}
          <a href="/printables/emoji-puzzles-with-answers.pdf" className="text-primary underline">
            printable PDF of emoji puzzles with an answer key
          </a>{" "}
          — 20 emoji word puzzles and 6 emoji math puzzles on three A4 pages.
        </p>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-heading font-bold">How to read an emoji puzzle</h2>
          <p>
            Almost every emoji clue uses one of three tricks, and knowing which one you&rsquo;re
            looking at does most of the work:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>
              <strong>Join the words.</strong> Each emoji is one half of a compound word: 🔑 key
              + 🛹 board = keyboard. Try this first on any two-emoji clue.
            </li>
            <li>
              <strong>Describe the scene.</strong> Movie and book clues show the famous moment: a
              🚢 ship, an 🧊 iceberg, a 💔 broken heart. Ask “what story is this?”
            </li>
            <li>
              <strong>Say it out loud.</strong> Harder clues use sounds: 👁️ for “I”, 🐝 for “be”.
              If no literal reading works, it&rsquo;s almost always this one.
            </li>
          </ul>
          <p>
            Where people go wrong is reading the emoji too precisely. 🏹 is a bow and arrow, but
            the clue only needs “bow”; 🧈 is a stick of butter, but you only need “butter”. Use
            the most ordinary one-word name for each picture.
          </p>
        </section>

        <PuzzleSections sections={SECTIONS} />

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-heading font-bold">The other kind: emoji math puzzles</h2>
          <p>
            Some emoji puzzles aren&rsquo;t words at all — each emoji is a number, and a few
            equations give you enough to work it out. That&rsquo;s the puzzle Kwizicle posts every
            day. <Link to="/" className="text-primary underline">Play today&rsquo;s emoji math
            puzzle</Link>, learn <Link to="/emoji-math-puzzle" className="text-primary underline">how
            emoji math puzzles work</Link>, or try some{" "}
            <Link to="/blog/emoji-puzzles-with-answers" className="text-primary underline">
              worked emoji math examples
            </Link>
            .
          </p>
        </section>

        <FaqSection faqs={FAQS} />

        <RelatedLinks
          links={[
            { to: "/emoji-pictionary", label: "Emoji pictionary — party rounds and rules" },
            { to: "/emoji-movie-quiz", label: "Emoji movie quiz — 30 more movies" },
            { to: "/emoji-puzzles-for-kids", label: "Easy emoji puzzles for kids" },
            { to: "/christmas-emoji-puzzles", label: "Christmas emoji puzzles with answers" },
            { to: "/archive", label: "Past daily emoji math puzzles and answers" },
          ]}
        />
      </div>
    </div>
  );
}
