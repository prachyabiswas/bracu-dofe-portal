# CLAUDE.md

The rules for everyone who changes this project, whether a person or an assistant.

## In short

One website that runs The Duke of Edinburgh's International Award at BRAC University, built with Next.js, React, TypeScript and Tailwind CSS. It is a student's proposal, and the repository is public. Every name, group, amount and date on the working pages is invented. Nothing is saved, sent or uploaded yet.

- `README.md` shows what each page does.
- `docs/ARCHITECTURE.md` holds the decisions, the settings, what we will not build and the status of the 31 changes. Read it before you change how something works.
- Round 1 is on the branch `round-1`. `main` has to keep working for demonstrations.

## Run and test

You need Node.js 22.12 or newer.

| Command | What it does |
| --- | --- |
| `npm install` | Once, and again when `package.json` changes. Its warnings about `eslint` do no harm |
| `npm run dev` | Starts the website at <http://localhost:3000> |
| `npm test` | Runs every test |
| `npx vitest run src/lib/requests.test.ts` | Runs one test file |
| `npm run lint` and `npm run typecheck` | Check the code style and the types |
| `npm run check` | The style, the types, every test and a full build. It has to pass before every commit |

Then look at each page you changed, 390 pixels wide like a phone and 1440 wide like a computer. The page may not scroll sideways, and everything has to work with a keyboard.

## Where things are

```text
src/app/             One folder for each address
  (office)/          The pages of the Head and the Co-Head, which share a header
src/components/      The parts of each page, in a folder named after it
  ui/                Buttons, fields, tables, pills and week marks. Look here first
src/data/            The sample data, and in settings.ts what the office can change
src/lib/             The rules, each with its test beside it
docs/                The architecture, and the screenshots for the README
tools/landscape/     Draws the hills. Run it to change geometry.ts, never edit that file by hand
```

`@/` means `src/`. The sample data has its own "today", which is `TODAY` in `src/data/programme.ts`. Do not use the real date.

## Rules for the code

1. **A rule lives in `src/lib`**, as a small function that gets everything it needs as arguments. A page shows the answer and never works it out again.
2. **One number has one source.** If two pages show the same number, they call the same function.
3. **A value the office may want to change is a setting.** Do not write it into a rule or a page.
4. **Say no by default.** When it is not clear whether a role may see something, it may not.
5. **A status is never only a colour.** It also has a shape or a word.
6. **Colours have meanings.** Blue can be pressed, green is on track or done, amber is waiting and red is late. They are in `src/app/globals.css`. Use those, not new ones.
7. **A component runs on the server** unless somebody presses or types something in it. Only then does it start with `"use client"`.
8. **Write a comment only where the reason is not clear** from the code.
9. **Ask before you add a package.**

Part 4 of round 1 adds one more: no page or component reads `src/data` itself. It asks the one place on the server.

## Rules for tests

- Every rule you change gets a test in the same commit.
- Change an old test only when its rule has changed, and say so.
- Never skip or delete a test to make the check pass.
- `src/data/sample-data.test.ts` checks that the sample data agrees with itself. If it fails, look at the data first.
- `src/data/cases.test.ts` tells the rules as cases on the sample day. Read it to see what the site has to do.

## Rules for words

- Simple English in short sentences, for students and staff who read it as a second language. No emoji.
- Capital letters only at the start of a sentence and in names: "Weekly log", not "Weekly Log".
- Use the Award's own words: participant, Award Leader, assessor, section, Adventurous Journey. The office is the Head and the Co-Head.
- A weekly log is "handed in" by the participant and "checked" by the leader. These are never the same thing.
- A button says what happens: "Send to 72 people", not "Submit".

Be careful with these:

| Write | Do not write |
| --- | --- |
| The site is the working record, beside the official one | The site is the official record |
| Any change to the activity log will show | Nobody can change the activity log |
| How Bronze is officially recorded is for the Award office to say | Bronze has to be in the Online Record Book |
| A sample, a preview or a draft | Anything that sounds as if it were already in use or approved |

## What never goes into this repository

- Anything about a real participant: a name, a student number, a phone number, an email address, a photo or a medical fact.
- Passwords, keys and `.env` files.
- Costs, licences and legal questions. They are in a separate document for the Award office.
- The logo of BRAC University or of the Award, until the Award office allows it.

## How we work in a round

1. Take one part at a time. Change only what the part lists.
2. Keep the design, the landscape and the pages. A new idea goes under "Later" in `docs/ARCHITECTURE.md`.
3. Build nothing that waits for an answer from the Award office.
4. Run `npm run check` before every commit.
5. Make small commits that each do one job. The message is one short sentence that starts with a verb, such as "Say in the README which facts are real".
6. Commit only as Prachya Biswas, with the email address that `git log -1 main --format=%ae` shows. Add no Co-Authored-By line and no other signature.
7. When a part is finished, set its changes to "Done" in `docs/ARCHITECTURE.md`, push the branch and stop. Show the pages on a computer and on a phone, explain how to test them, and wait for an OK.
8. The README and its screenshots change once, at the end of the round, before the pull request. Only Prachya decides when it is merged.
