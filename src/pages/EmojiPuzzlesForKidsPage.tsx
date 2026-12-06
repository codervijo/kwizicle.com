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

// /emoji-puzzles-for-kids — target: "emoji puzzles for kids". Leaf of the
// /emoji-puzzles hub; no puzzle here may repeat one on the hub.

const SECTIONS: PuzzleSection[] = [
  {
    id: "two-emoji-words",
    title: "Two emoji, one word",
    intro: <p>Say both pictures out loud, then squash them together into one word.</p>,
    puzzles: [
      { emoji: "🍪🫙", answer: "Cookie jar", reads: "🍪 cookie + 🫙 jar" },
      { emoji: "🐠🥣", answer: "Fishbowl", reads: "🐠 fish + 🥣 bowl" },
      { emoji: "🏖️🏰", answer: "Sandcastle", reads: "🏖️ sand + 🏰 castle" },
      { emoji: "☀️🕶️", answer: "Sunglasses", reads: "☀️ sun + 🕶️ glasses" },
      { emoji: "🌧️🧥", answer: "Raincoat", reads: "🌧️ rain + 🧥 coat" },
      { emoji: "❄️⚽", answer: "Snowball", reads: "❄️ snow + ⚽ ball" },
      { emoji: "🐉🪰", answer: "Dragonfly", reads: "🐉 dragon + 🪰 fly" },
      { emoji: "🧺⚽", answer: "Basketball", reads: "🧺 basket + ⚽ ball" },
      { emoji: "🌽🐕", answer: "Corn dog", reads: "🌽 corn + 🐕 dog" },
      { emoji: "🧀🍔", answer: "Cheeseburger", reads: "🧀 cheese + 🍔 burger" },
      { emoji: "🍌✂️", answer: "Banana split", reads: "🍌 banana + ✂️ split (cut in two)" },
      { emoji: "🦷🧚", answer: "Tooth fairy", reads: "🦷 tooth + 🧚 fairy" },
    ],
  },
  {
    id: "kids-movies",
    title: "Guess the family movie",
    intro: <p>Each one is a famous film for kids. Think about who the main character is.</p>,
    puzzles: [
      { emoji: "🐼🥋", answer: "Kung Fu Panda", reads: "🐼 a panda who does 🥋 kung fu" },
      { emoji: "🚗⚡", answer: "Cars", reads: "🚗 a race car named Lightning ⚡ McQueen" },
      { emoji: "🤏🧜‍♀️", answer: "The Little Mermaid", reads: "🤏 little + 🧜‍♀️ mermaid" },
      { emoji: "🟢👹🏰", answer: "Shrek", reads: "🟢 a green 👹 ogre who rescues a princess from a 🏰 castle" },
      { emoji: "🦸‍♂️👨‍👩‍👧‍👦", answer: "The Incredibles", reads: "🦸‍♂️ superheroes + 👨‍👩‍👧‍👦 a family" },
      { emoji: "🐘👂✈️", answer: "Dumbo", reads: "🐘 an elephant whose big 👂 ears let him ✈️ fly" },
      { emoji: "🍝🐶❤️", answer: "Lady and the Tramp", reads: "🍝 the spaghetti scene with two 🐶 dogs in ❤️ love" },
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "What age are these emoji puzzles for?",
    a: "Most children who can read simple words — roughly early primary school and up — can solve the two-emoji words. The movie section helps if they know the films.",
  },
  {
    q: "How do I help a child who is stuck?",
    a: "Ask them to say the name of each emoji out loud, slowly. Most of these answers are just the two names joined together, so hearing them usually does it.",
  },
  {
    q: "Can kids make their own emoji puzzles?",
    a: "Yes, and it is a good next step: pick a compound word like sandcastle or toothbrush, find an emoji for each half, and see if someone else can guess it.",
  },
  {
    q: "Are there harder ones?",
    a: "The main emoji puzzles page has movie, idiom and sound-alike puzzles for older kids and adults, all with answers.",
  },
];

export default function EmojiPuzzlesForKidsPage() {
  const count = SECTIONS.reduce((n, s) => n + s.puzzles.length, 0);
  return (
    <div className="flex flex-col flex-1 px-4 py-6 max-w-md mx-auto w-full">
      <WordPuzzleHead
        title={`${count} Emoji Puzzles for Kids (With Answers)`}
        description={`${count} easy emoji puzzles for kids: two-emoji words and family movies. Read the emoji, guess the word, then tap to see the answer.`}
        path="/emoji-puzzles-for-kids"
        faqs={FAQS}
      />
      <PageTitle>Emoji Puzzles for Kids</PageTitle>

      <div className="flex flex-col gap-6 text-sm leading-relaxed">
        <p className="text-base">
          {count} easy emoji puzzles for kids. Each set of emoji makes a word or the name of a
          movie — guess it, then tap <strong>Show answer</strong> to check. The first section
          uses everyday words, so it works for younger readers too.
        </p>
        <p>
          The trick to almost all of these: say each emoji&rsquo;s name out loud and put the words
          together. 🧀 cheese and 🍔 burger make <em>cheeseburger</em>. Try it on the first one
          before peeking.
        </p>
        <p>
          For the classroom or a rainy day, download the{" "}
          <a href="/printables/emoji-puzzles-with-answers.pdf" className="text-primary underline">
            printable emoji puzzles worksheet (PDF, with answers)
          </a>
          .
        </p>

        <PuzzleSections sections={SECTIONS} />

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-heading font-bold">Ready for a number puzzle?</h2>
          <p>
            Older kids who like maths can try Kwizicle&rsquo;s{" "}
            <Link to="/" className="text-primary underline">daily emoji math puzzle</Link>, where
            each emoji stands for a number.
          </p>
        </section>

        <FaqSection faqs={FAQS} />

        <RelatedLinks
          links={[
            { to: "/emoji-puzzles", label: "All emoji puzzles with answers" },
            { to: "/emoji-movie-quiz", label: "Emoji movie quiz" },
            { to: "/christmas-emoji-puzzles", label: "Christmas emoji puzzles" },
          ]}
        />
      </div>
    </div>
  );
}
