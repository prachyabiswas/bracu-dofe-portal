import { CERTIFICATES, MATI_TA_BATCH, SILVER, TARC, TOO_MANY_LOGS, type Group } from "@/data/programme";
import { countBehind, countPeople } from "@/lib/progress";

const peopleIn = (groups: Group[]) => groups.reduce((sum, group) => sum + countPeople(group.weeks), 0);

const behindIn = (groups: Group[], weekNow: number) =>
  groups.reduce((sum, group) => sum + countBehind(group.weeks, weekNow), 0);

/** The numbers that the office pages share. */
export function programmeTotals() {
  const tarc = peopleIn(TARC.groups);
  const silver = peopleIn(SILVER.groups);
  const matiTa = MATI_TA_BATCH.cleared + MATI_TA_BATCH.needForm + MATI_TA_BATCH.needWeeks;
  const groups = TARC.groups.length + MATI_TA_BATCH.groups + SILVER.groups.length;
  return {
    tarc,
    tarcBehind: behindIn(TARC.groups, TARC.weekNow),
    silver,
    silverBehind: behindIn(SILVER.groups, SILVER.weekNow),
    matiTa,
    bronze: tarc + matiTa,
    everyone: tarc + matiTa + silver,
    groups,
    /** Every group has one Award Leader. */
    leaders: groups,
    leadersBehind: [...TARC.groups, ...SILVER.groups].filter((group) => group.logsToCheck > TOO_MANY_LOGS).length,
    certificates: CERTIFICATES,
  };
}
