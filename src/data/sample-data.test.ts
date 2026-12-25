import { describe, expect, it } from "vitest";
import { APPROVALS, BUDGET, EXPENSES, REVIEWS } from "@/data/finance";
import { CREW, JOURNEY, MEDICAL_NOTES, TEAM_4, TO_CHASE } from "@/data/journey";
import { INVITE_LISTS, MEETINGS } from "@/data/meetings";
import { SENT_MESSAGES } from "@/data/messages";
import { ME } from "@/data/my-award";
import { COMING_UP, TO_CHECK_ON } from "@/data/overview";
import { MATI_TA_BATCH, SILVER, TARC, TODAY } from "@/data/programme";
import { RECORDS } from "@/data/records";
import { REPORTS } from "@/data/reports";
import { REQUESTS } from "@/data/requests";
import { SANGU_LOGS, SANGU_PEOPLE } from "@/data/sangu";
import { LARGEST_JOURNEY_TEAM } from "@/data/settings";
import { splitIntoGroups } from "@/lib/groups";
import { programmeTotals } from "@/lib/programme";
import { countPeople, countUnchecked, countWeeks, weeksNotHandedIn } from "@/lib/progress";

/** The pages tell one story, so the same number must not have two values. */
describe("the sample data agrees with itself", () => {
  const totals = programmeTotals();

  it("adds up to 408 participants in 16 groups", () => {
    expect(totals).toMatchObject({ tarc: 199, matiTa: 163, silver: 46, everyone: 408, groups: 16 });
  });

  it("shows the same Sangu group to its leader and to the Head", () => {
    const sangu = TARC.groups.find((group) => group.name === "Sangu")!;
    expect(SANGU_PEOPLE).toHaveLength(countPeople(sangu.weeks));
    for (const [checked, waiting, people] of sangu.weeks) {
      const same = SANGU_PEOPLE.map((person) => countWeeks(person.weeks)).filter(
        (count) => count.checked === checked && count.waiting === waiting,
      );
      expect(same).toHaveLength(people);
    }
    expect(SANGU_LOGS).toHaveLength(countUnchecked(sangu.weeks, TARC.weekNow).waiting);
    expect(SANGU_LOGS.map((log) => log.name).sort()).toEqual(
      SANGU_PEOPLE.filter((person) => person.weeks.includes("h")).map((person) => person.name).sort(),
    );
  });

  it("shows a participant, the leader and the Head the same weeks", () => {
    for (const { name, weeksChecked, weeksWaiting } of [...RECORDS, ME]) {
      const person = SANGU_PEOPLE.find((item) => item.name === name)!;
      expect(countWeeks(person.weeks), name).toMatchObject({ checked: weeksChecked, waiting: weeksWaiting });
    }
  });

  it("finds the request that a participant's record points to", () => {
    for (const record of RECORDS) {
      expect(REQUESTS.some((request) => request.id === record.requestId && request.name === record.name)).toBe(true);
    }
  });

  it("gives every request to the leader of its group, with its handovers in order", () => {
    for (const request of REQUESTS) {
      const group = [...TARC.groups, ...SILVER.groups].find((item) => request.group.includes(item.name));
      expect(request.leader, request.name).toBe(group?.leader);
      const days = request.handovers.map((step) => step.on);
      expect(days).toEqual([...days].sort());
      expect(days.every((day) => day <= TODAY)).toBe(true);
    }
  });

  it("names the same weeks in a request as in the leader's list", () => {
    const mine = REQUESTS.filter((request) => request.group.includes("Sangu"));
    expect(mine).toHaveLength(2);
    for (const request of mine) {
      const { checked, notHandedIn } = countWeeks(SANGU_PEOPLE.find((person) => person.name === request.name)!.weeks);
      expect(request.record).toContain(`${checked} of ${TARC.weekNow} weeks checked, ${notHandedIn} not handed in`);
    }
  });

  it("counts every yes to an expense, the oldest first", () => {
    const days = APPROVALS.map((approval) => approval.on);
    expect(days).toEqual([...days].sort());
    expect(Object.values(REVIEWS).flatMap((review) => review.approvals)).toHaveLength(APPROVALS.length);
    expect(EXPENSES.every((expense) => BUDGET.some((event) => event.id === expense.eventId))).toBe(true);
  });

  it("knows a group for everyone it wants to check on", () => {
    for (const person of TO_CHECK_ON) {
      const group = TARC.groups.find((item) => item.name === person.group)!;
      const late = group.weeks.map(([checked, waiting]) => weeksNotHandedIn(checked, waiting, TARC.weekNow));
      expect(late, person.name).toContain(person.notHandedIn);
    }
  });

  it("chases exactly those who cannot travel yet", () => {
    expect(TO_CHASE).toHaveLength(MATI_TA_BATCH.needForm + MATI_TA_BATCH.needWeeks);
    expect(TO_CHASE.filter((person) => person.missing.startsWith("Weeks "))).toHaveLength(MATI_TA_BATCH.needWeeks);
    expect(totals.matiTa - MATI_TA_BATCH.needWeeks).toBe(JOURNEY.weeksComplete);
    const missing = (form: string) => TO_CHASE.filter((person) => person.missing === form).length;
    expect(JOURNEY.weeksComplete - missing("Consent form")).toBe(JOURNEY.consentForms);
    expect(JOURNEY.weeksComplete - missing("Medical form")).toBe(JOURNEY.medicalForms);
  });

  it("books a seat for everyone on the journey", () => {
    const seats = CREW.reduce((sum, crew) => sum + crew.people, 0);
    expect(CREW[0].people).toBe(MATI_TA_BATCH.cleared);
    expect(MEETINGS.filter((meeting) => meeting.camp).every((meeting) => meeting.invited === seats)).toBe(true);
    expect(MEDICAL_NOTES.reduce((sum, note) => sum + note.people, 0)).toBeLessThan(seats);
    expect(COMING_UP.some((event) => event.detail.includes(`${seats - MATI_TA_BATCH.cleared} staff`))).toBe(true);
  });

  it("makes 22 teams for the journey, because a team has four to seven people", () => {
    const teams = splitIntoGroups(MATI_TA_BATCH.cleared, LARGEST_JOURNEY_TEAM);
    expect(teams).toHaveLength(22);
    expect(Math.max(...teams)).toBe(7);
    expect(Math.min(...teams)).toBeGreaterThanOrEqual(4);
    expect(CREW[0].role).toBe("Participants, in 22 teams");
    expect(TEAM_4).toHaveLength(teams[3]);
  });

  it("never has more replies, or more readers, than people", () => {
    for (const meeting of MEETINGS) expect(meeting.coming + meeting.cannot).toBeLessThanOrEqual(meeting.invited);
    for (const message of SENT_MESSAGES) expect(message.opened).toBeLessThanOrEqual(message.people);
    expect(INVITE_LISTS.find((list) => list.id === "teesta")?.people).toBe(27);
  });

  it("puts the same totals in the reports", () => {
    const report = (id: string) => REPORTS.find((item) => item.id === id)!.rows.at(-1);
    expect(report("semester-report")).toEqual(["Total", "408", "16"]);
    expect(report("journey-list")).toEqual(["Total", "165", ""]);
    expect(report("finance-statement")).toEqual(["Total", "৳9,00,000", "৳4,12,000"]);
  });
});
