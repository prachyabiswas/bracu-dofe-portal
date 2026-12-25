# BRACU DofE Portal

A proposal for one website that runs The Duke of Edinburgh's International Award at BRAC University, from a Bronze participant's first week at TARC to the certificate.

![The home page: a morning sky over the road from TARC to Camp Mati-Ta](docs/screenshots/home.webp)

> **Status:** a working front end with sample data. You can use all 13 pages in the browser, but nothing is saved yet. Sign-in, the database, email and Google Calendar come next.
>
> **Unofficial:** this is a student's proposal. It is not a website of BRAC University or of the International Award, and it uses no logos. The participants, leaders, groups, amounts and dates on the working pages are invented. The facts about the Award on the home page are real, and their [sources](#sources) are listed below.

## Why

Silver already has the Online Record Book. Bronze has no system of its own, although its groups of 20 to 30 students each hand in weekly logs, ask for changes, sign forms and travel to an Adventurous Journey.

The Head and the Co-Head should be able to open one page and see who is behind, which logs are waiting for a leader, and which request nobody has answered. Leaders and participants should each see only what their own role needs. This project shows what that could look like.

## The pages

| Address | For | What it does |
| --- | --- | --- |
| `/` | Everyone | What the Award is, the five steps to Bronze, the levels and the notices |
| `/sign-in` | Everyone | One sign-in. In this preview it opens each role's view directly |
| `/overview` | Head, Co-Head | Where every participant stands today, group by group, and what is waiting |
| `/requests` | Head, Co-Head | Every change a participant asks for, who has it now, and the decision |
| `/messages` | Head, Co-Head | One email to the chosen lists, with a live preview and who has opened it |
| `/meetings` | Head, Co-Head | A calendar with invitations, replies, and decisions that carry over to the next agenda |
| `/journey` | Head, Co-Head | Who is ready for Camp Mati-Ta, the plan for three days, the roll call and medical notes |
| `/finance` | Head, Co-Head | Budgets, expenses and receipts, with a warning before an event goes over |
| `/reports` | Head, Co-Head | Six reports to print or download, and the activity log |
| `/setup` | Head, Co-Head | Open a semester in four steps, decide who may do what, and turn Gold on |
| `/participants/farhana-akter` | Head, Co-Head | One participant's record book |
| `/my-group` | Award Leader | Check weekly logs, answer requests and write to the group |
| `/my-award` | Participant | Hand in the weekly log, follow the weeks, and ask for a different activity |

### Every group on one page

![The overview: each group is a road of weeks with one dot for each participant](docs/screenshots/overview.webp)

Each dot is one participant, standing at the last week their leader has checked. In this example Teesta looks late, but its logs are only waiting for the leader.

### A request, from the first message to the decision

![The requests page, with one request open](docs/screenshots/requests.webp)

A leader can settle a change of activity. Moving to another group or a new service organisation also needs the Head or the Co-Head. A request that nobody answers for three days goes up by itself.

### Meetings, the journey and the money

| Meetings | Adventurous Journey | Finance |
| --- | --- | --- |
| ![The calendar with one meeting open](docs/screenshots/meetings.webp) | ![Who is ready for Camp Mati-Ta](docs/screenshots/journey.webp) | ![Budgets for each event](docs/screenshots/finance.webp) |

### Leaders and participants

![An Award Leader's page for one group](docs/screenshots/my-group.webp)

![The same website on a phone: a participant's page, the overview and the calendar](docs/screenshots/phone.webp)

## What works, and what does not yet

**Works now**

- All 13 pages, on a phone and on a wide screen.
- Search by person, group, event or report.
- Checking logs, answering requests, approving expenses, calling the roll and opening a semester. The numbers on the page follow.
- Reports print on paper or save as PDF, and download as a file that opens in Excel.

**Not yet**

- There is no real sign-in. Anyone can open any role's view.
- Nothing is saved. Reload the page and the sample data is back.
- Emails and calendar invitations are shown, but none are sent.
- Evidence, receipts and student lists cannot be uploaded.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/prachyabiswas/bracu-dofe-portal.git
cd bracu-dofe-portal
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the website while you work on it |
| `npm run build`, then `npm start` | Builds and starts the finished website |
| `npm test` | Runs the tests |
| `npm run check` | Checks the code style and the types, runs the tests and builds the website |

## How the code is organised

```text
src/
  app/             One folder for each address
    (office)/      The pages of the Head and the Co-Head, which share a header
  components/      The parts of each page, in a folder named after it
    landscape/     The road from TARC to Camp Mati-Ta
    layout/        Header, menu, search and footer
    ui/            Buttons, fields, tables and week marks
  data/            The sample data: people, groups, requests, meetings and budgets
  lib/             The rules, with their tests beside them
tools/landscape/   The Python script that works out the shapes of the hills
```

Three choices are worth knowing before you change something:

1. **The rules do not depend on the pages.** When a participant counts as behind, who decides a request, when an expense can be approved: each is a small function in `src/lib` with a test. The server can use the same functions later.
2. **One number has one source.** The pages add up what is in `src/data`, and a test checks that the overview, the leader's list and the reports agree.
3. **A status is never only a colour.** On track is a green circle, behind is an amber ring and far behind is a red diamond.

The landscape is drawn once by `tools/landscape/generate.py` and saved in `src/components/landscape/geometry.ts`. You need the script only when the shapes change. The colours are in `landscape.tsx`.

## What comes next

1. Sign-in with BRACU Google accounts, with the role checked on the server for every request.
2. A database for records, logs, requests, expenses and the activity log.
3. Real emails and Google Calendar invitations.
4. Uploads for evidence, receipts and the student list.
5. A roll call that works at camp without a signal.
6. A pilot with one Bronze group at TARC, and changes based on what its leader and participants say.

The website goes live, or carries a logo, only with the approval of the Award office at BRAC University.

## Sources

- Ages, minimum times and journey lengths: [The Award framework](https://intaward.org/do/the-framework/), International Award Foundation.
- The Empowerment trophy and the 3,147 students: [Dhaka Tribune](https://www.dhakatribune.com/bangladesh/391216/brac-university-receives-duke-of-edinburgh%E2%80%99s), 11 September 2025.

## Built with

[Next.js](https://nextjs.org), [React](https://react.dev), [TypeScript](https://www.typescriptlang.org) and [Tailwind CSS](https://tailwindcss.com). The typefaces are National Park, Public Sans and Hind Siliguri, all under the SIL Open Font License. The landscape and the hill mark were drawn for this project.

## Author

[Prachya Biswas](https://github.com/prachyabiswas), BRAC University
