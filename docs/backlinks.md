# kwizicle.com — backlink targets (v1.E)

Goal: get Google to crawl the site (DR 0, 1/193 URLs indexed on 2026-12-06).
A handful of real links matter more than volume in this niche.

## Evidence (SE Ranking backlink pulls, 2026-12-06)

- **solvemoji.com** (DR 25, owns "emoji math puzzle"): real links are
  teacher-resource sites — TeachersFirst, teachingideas.co.uk (Solvemoji
  *contributed* puzzle sets), AVID Open Access, school/class blogs,
  emojiguide.com's math-emoji article, a techlearning.com feature. The rest is
  directory spam.
- **guessmoji.io** (ranks #4 for "guess the emoji", 4,400/mo): effectively one
  real link — a 2018 *Show HN* post plus its mirrors.
- **emojimoviequiz.com** (page 1 for "emoji movie quiz"): spam links only.

## Targets, in priority order

Every submission goes out under the operator's own accounts — Claude does not
post these.

| # | Target | Why | Route | Status |
|---|---|---|---|---|
| 1 | Hacker News — Show HN | guessmoji's only real link; HN and its mirrors get crawled fast | https://news.ycombinator.com/submit | todo |
| 2 | r/WebGames | browser-game community; daily game fits | https://www.reddit.com/r/WebGames/ — read the sidebar first (title must start with the game name; no site advertising in title; may need account history) | todo |
| 3 | emojiguide.com — math-emoji article | already links solvemoji from an emoji-math article; ask to add Kwizicle | outreach email via their contact page | todo |
| 4 | teachingideas.co.uk | ran Solvemoji-contributed emoji puzzle sets; offer the printable as a contributed set (see below) | contact the editor via the site | todo |
| 5 | TES resources | anyone can upload free resources; profile + resource can link back | https://www.tes.com/ — upload the free printable | todo |
| 6 | TeachersFirst | lists solvemoji under math resources | no public submission form found; use the contact page on teachersfirst.org | todo |
| 7 | AlternativeTo — Wordle alternatives | users can add apps; Kwizicle is a daily Wordle-style game | https://alternativeto.net/ — confirm add-app flow | todo |

Printable for #4 and #5: https://kwizicle.com/printables/emoji-puzzles-with-answers.pdf
(3 A4 pages: 20 word + 6 math puzzles + answer key; rebuild with
`uv run scripts/build_printable.py`).

## Draft copy (edit before posting)

**Show HN** — title:
`Show HN: Kwizicle – a daily puzzle where emoji stand for hidden numbers`

Text:
> I made a small daily puzzle: each day you get two or three emoji equations
> (🍔 + 🍔 = 8, 🍔 + 🐶 = 6) and have three tries to work out the value of
> one emoji. No account, no app — it's a static site with the puzzles
> prerendered. There's also an archive with every past answer and a worked
> solution. Feedback on difficulty welcome.
>
> https://kwizicle.com/

**r/WebGames** — title:
`Kwizicle – work out what each emoji is worth from a few equations, one new puzzle a day`

**emojiguide.com outreach** — subject: `Emoji math puzzles for your math-emoji article`
> Hi — your "Make Math Emoji Fun" article recommends Solvemoji for kids'
> emoji maths. I run Kwizicle (https://kwizicle.com/), a free daily emoji math
> puzzle with a full archive of past puzzles and worked answers
> (https://kwizicle.com/archive). If it fits, it could be a second option for
> readers who want one puzzle a day. Thanks either way.
