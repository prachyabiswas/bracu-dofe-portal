# Architecture

How this website is built, why it is built that way, and what changes next. The [README](../README.md) shows what each page does. This file is for the people who change the code.

> **Now:** round 1, on the branch `round-1`, still with sample data. `main` stays as it is, for demonstrations.

## The picture

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 20, "rankSpacing": 38, "subGraphTitleMargin": {"top": 6, "bottom": 8}}}}%%
flowchart TB
  people["<b>Head, Co-Head<br/>Award Leader<br/>Participant</b><br/><i>works today</i>"]:::today
  assessor["<b>Assessor</b><br/><i>round 1,<br/>a preview</i>"]:::round
  doctor["<b>Camp doctor</b><br/><i>before the<br/>camp</i>"]:::missing

  pages["<b>13 pages</b><br/>on a phone<br/>or a computer<br/><i>works today</i>"]:::today

  subgraph door["<b>One server door</b>, <i>round 1</i>"]
    direction LR
    signin["<b>Who is asking?</b><br/>Google, or a<br/>code by email<br/><i>next round</i>"]:::missing
    rules["<b>May they?</b><br/>the rules,<br/>with tests<br/><i>round 1</i>"]:::round
    signin --> rules
  end

  files[("<b>Private files</b><br/>receipts,<br/>photos<br/><i>next round</i>")]:::missing
  database[("<b>Database</b><br/>records, log,<br/>requests, timer<br/><i>next round</i>")]:::missing
  email["<b>Email</b><br/><i>next round</i>"]:::missing

  copy[("<b>Daily copy</b><br/>kept by<br/>someone else<br/><i>next round</i>")]:::missing
  orb["<b>Online<br/>Record Book</b><br/>official, and<br/>compared<br/>with ours"]:::outside

  people --> pages
  assessor --> pages
  doctor -.-> pages
  pages --> door
  door -.-> files
  door -.-> database
  door -.-> email
  files -.-> copy
  database -.-> copy
  database -.- orb

  classDef today fill:#dceee8,stroke:#1f7a66,color:#0b4539
  classDef round fill:#fff1cc,stroke:#b27d00,color:#3d2c00
  classDef missing fill:#ffffff,stroke:#6b8294,color:#0f2533,stroke-dasharray:5 4
  classDef outside fill:#dcedfa,stroke:#0b5fa5,color:#0a3f6e
  style door fill:none,stroke:#b27d00,stroke-width:2px
```

Green works today on sample data. Yellow changes in round 1. A dashed line is not built yet. Blue belongs to the Award, not to us.

In words: people open the pages on a phone or a computer. A page never touches the data itself. It asks one place on the server, which knows who is asking and says no unless a rule allows it. Only that place talks to the database, the private files and email. Every day a copy goes to an account that somebody else holds.

## What good means here

Every decision below serves at least one of these five.

1. No record is ever lost.
2. Nobody sees what they should not.
3. A participant hands in the weekly log in under two minutes on a phone.
4. The Head finds any answer within three clicks.
5. A new student team can take over in one week.

## Decisions

1. **The server lives in this Next.js project.** One language, one repository and one thing to run. A small student team can learn it in a week.
2. **The database is plain Postgres, run by a managed service.** The plan is Supabase, used for three things only: Postgres, private file storage and the timer.
3. **The browser never talks to the database.** Every page and every action goes through one place on the server, called a [Data Access Layer](https://nextjs.org/docs/app/guides/data-security). It knows the role, and it says no unless a rule allows the request.
4. **The database checks again.** Row Level Security repeats the role check inside Postgres. One forgotten line in the code then does not show a record to the wrong person.
5. **A rule is a small function in `src/lib`, with a test beside it.** The pages and the server use the same function.
6. **The timer runs inside the database.** It moves a request up when nobody answers. GitHub cannot do this job: it [switches off scheduled jobs](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) in a public repository after 60 days without activity.
7. **The server writes the activity log.** Postgres [has no trigger for reading](https://www.postgresql.org/docs/current/sql-createtrigger.html), so the server records that somebody opens a medical note before it shows the note.
8. **The log promises that any change will show.** It does not promise that a change is impossible, because the owner of a database can [go around its rules](https://www.postgresql.org/docs/current/ddl-rowsecurity.html). A copy goes out every day to storage that somebody else holds, and the two are compared.
9. **The site keeps no passwords.** People with a BRACU account sign in with Google, and everyone else gets a code by email. The role comes from the office's list, not from the account.
10. **This website is the working record.** The Online Record Book stays the official one for Silver, and this website stands beside it. How Bronze is officially recorded is for the Award office to say, so the website makes no claim about it.
11. **Python does three jobs outside the website:** comparing records with the Online Record Book, analysing reports, and checking the daily copy.

### The road to a University server

The site may move to a server at BRAC University one day. These habits keep that possible:

- Every table and every rule in the database is an SQL file in this repository.
- Files are stored through the common S3 interface.
- Nothing is used that only one supplier offers.
- `npm run build` and `npm start` are enough to run the website on any computer with Node.js.

## Settings the office can change

These answers are settled. Each one is a setting, so the office can change it later without new code. Its sample value goes into `src/data/settings.ts` in the part that builds it, and moves to the database after round 1.

| Setting | Value now |
| --- | --- |
| Weeks for Bronze | 26 in one section and 13 in each of the other two ([Operational Guidelines](https://intaward.org/wp-content/uploads/2019/12/Operational-Guidelines.pdf), section 7.1) |
| Who signs off a section | An assessor who is not the Award Leader, through a link by email. Without email, the leader uploads the signed paper |
| People without a BRACU account | The office invites them, and they use a code by email. After the certificate they can download their own record as a PDF |
| Time to answer a request | Three working days for the leader, then three for the office. Fridays, Saturdays and holidays do not count. After that the Head and the Co-Head both see a red mark |
| Who sees everything | The Head and the Co-Head |
| Who approves an expense | The Head or the Co-Head, but never their own. Going over a budget needs both, and so does changing this setting |
| What the camp doctor sees | The name and what to do, such as "carries an inhaler". It is deleted 30 days after the camp |
| Largest journey team | Seven, or eight where people travel in pairs ([Handbook for Award Leaders](https://dofehillary.org.nz/wp-content/uploads/2025/02/International-handbook-2024.pdf), 2024, section 8.4) |
| Batches on the website | New ones only. Past participants are not brought in |

## What waits for the Award office

Seven questions are only for the Head and the Co-Head to answer. They are in a document of their own, and nothing that depends on them is built before the answers come. This is why round 1 stays on sample data.

## What we will not build

- **A separate mobile app.** The website already works on a phone.
- **An accounting system.** The Finance page shows budgets, receipts and who approved what. The University's own accounts stay where they are.
- **A connection to the Google Calendar API.** A link adds a meeting to a person's own calendar, and the replies stay on the website.
- **A second Online Record Book.** See decision 10.
- **A place for medical details in the pilot.** The pages ask people not to write them.

## The 31 changes

They come from the review of this project in December 2026, and they keep the numbers they had there.

Round 1 has five parts:

| Part | What | Status |
| --- | --- | --- |
| 1 | This file, `CLAUDE.md` and the questions for the Award office | Done |
| 2 | Requests, money and numbers | Done |
| 3 | The weekly log | To do |
| 4 | One door to the data | To do |
| 5 | What people see | To do |

In the table below, "Part 2" to "Part 5" means still to do in that part, and it becomes "Done" when the part is finished. "Next round" needs real sign-in, a database, email or uploads. "No date yet" is worth doing, and "Later" can wait until after the pilot.

| No. | Change | Status |
| --- | --- | --- |
| 1 | The site is the working record beside the official one. Each Silver record shows its Online Record Book ID and whether the two match | Part 5 |
| 2 | One row for one person, one section and one week, with date, minutes and status | Part 3 |
| 3 | One door to the data on the server, which says no unless a rule allows it. The database checks again | Part 4. The second check: next round |
| 4 | The assessor is a real role: agrees the goal at the start, signs off the section at the end | Part 5, as a preview. Links by email: next round |
| 5 | Sign-in with BRACU Google, or a code by email. The role comes from the office's list. The Head and the Co-Head use a second step | Next round |
| 6 | A copy of the database and the files every day, in a separate account, and one real restore before the pilot | Next round |
| 7 | The web address and every account belong to the University, with at least two administrators | Waits for the Award office |
| 8 | No medical details in the pilot, and a hint where people write | Part 5 |
| 9 | Every handover of a request is its own entry, and the clock starts again each time, for the leader and for the office | Done |
| 10 | "Not handed in" and "waiting for the leader" are two separate numbers | Done |
| 11 | A quick weekly log: buttons for 30, 60 and 90 minutes, a draft that survives a lost signal, and "Same as last week" | Part 3. Timing it with five people: before the pilot |
| 12 | Addresses use a random ID instead of a name | Part 4 |
| 13 | Photos are made smaller on the phone, lose their location and stay private | Next round |
| 14 | The server writes the activity log in the same step as the change, and a copy goes out every day | Part 5 for the wording. The log itself: next round |
| 15 | Tests in which every role tries to open what it must not see. GitHub runs the check on every push | Part 4. A test by someone outside the team: before the pilot |
| 16 | A privacy page and a consent text | Part 5, as a draft. Waits for the Award office after that |
| 17 | Text in an Excel download never runs as a formula | Done |
| 18 | Email comes from one BRACU address, and the page counts "I have read this" instead of "Opened" | Part 5 for the count. Real email: next round |
| 19 | An "Add to Google Calendar" link on every meeting | Part 5 |
| 20 | A substitute for a leader who is away, with dates. The dates of each leader's training and Code of Conduct | No date yet |
| 21 | A roll call that works without a signal, with a list on paper as well | Before the camp |
| 22 | A page for the camp doctor with names and what to do, recorded each time it is opened, and an incident form | Before the camp |
| 23 | Search on the server, and a test of the Head's 15 usual questions in three clicks | No date yet |
| 24 | A button for Bangla and English, on the participant's pages first | No date yet |
| 25 | Limits for speed and accessibility as tests, and one tester who uses a screen reader | No date yet |
| 26 | A monthly comparison with the Online Record Book by a Python script | No date yet |
| 27 | A warning when somebody cannot finish before their 25th birthday | No date yet |
| 28 | Nobody approves their own expense, and going over a budget needs both the Head and the Co-Head | Done |
| 29 | A short design, a page on what to do when something breaks, and a handover test every semester | Started in Part 1. The rest: no date yet |
| 30 | Gold with its Residential Project, and notifications on the phone | Later |
| 31 | An analysis without names of the weeks in which people drop out | Later |

## Later

New ideas go here first, with a date and one sentence on why. They do not go straight into the parts above.

- **A setting for when somebody is behind** (25 December 2026). Now it is two weeks or more that are not handed in, and the office may want to hear sooner.
- **Raising a budget needs both as well** (25 December 2026). Otherwise one person could raise the budget first and then approve the expense alone.
- **A third person for one case** (25 December 2026). When the Head or the Co-Head asks for something that goes over a budget, nobody is left who may give the second approval.
- **A real Excel file instead of a CSV file** (25 December 2026). Its columns and its text would be safe in every language of Excel.
