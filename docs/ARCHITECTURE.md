# Architecture

How this website is built, why it is built that way, and what changes next. The [README](../README.md) shows what each page does. This file is for the people who change the code.

> **Now:** round 1, on the branch `round-1`, still with sample data. `main` stays as it is, for demonstrations.

## The picture

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 20, "rankSpacing": 38, "subGraphTitleMargin": {"top": 6, "bottom": 8}}}}%%
flowchart TB
  people["<b>Head, Co-Head,<br/>Award Leader,<br/>participant</b><br/><i>works today</i>"]:::today
  assessor["<b>Assessor</b><br/><i>round 1,<br/>a preview</i>"]:::round
  doctor["<b>Camp doctor</b><br/><i>before the camp</i>"]:::missing

  pages["<b>13 pages</b><br/>on a phone or a computer<br/><i>works today</i>"]:::today

  subgraph door["<b>One server door</b>, <i>round 1</i>"]
    direction LR
    signin["<b>Who is asking?</b><br/>Google, or a code<br/>by email<br/><i>next round</i>"]:::missing
    rules["<b>May they see it?</b><br/>the rules,<br/>with tests<br/><i>round 1</i>"]:::round
    signin --> rules
  end

  files[("<b>Private files</b><br/>receipts, photos<br/><i>next round</i>")]:::missing
  database[("<b>Database</b><br/>records, requests,<br/>activity log, timer<br/><i>next round</i>")]:::missing
  email["<b>Email</b><br/><i>next round</i>"]:::missing

  copy[("<b>Daily copy</b><br/>kept by<br/>someone else<br/><i>next round</i>")]:::missing
  orb["<b>Online Record Book</b><br/>the official record,<br/>not ours"]:::outside

  people --> pages
  assessor --> pages
  doctor -.-> pages
  pages --> door
  door -.-> files
  door -.-> database
  door -.-> email
  files -.-> copy
  database -.-> copy
  database -. "compared" .- orb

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

These answers are settled. Each one is a setting, so the office can change it later without new code. From Part 2 on they live in one file with sample values, and in the database after that.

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
