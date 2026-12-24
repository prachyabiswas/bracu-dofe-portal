/** A list of people that a message or an invitation can go to. */
export type Audience = {
  id: string;
  name: string;
  detail?: string;
  people: number;
  behind?: number;
  /** The id of a bigger list that already holds these people. */
  partOf?: string;
};

/** How many people the chosen lists reach, counting nobody twice. */
export function reach(audiences: Audience[], chosen: Set<string>, onlyBehind = false): number {
  return audiences
    .filter((audience) => chosen.has(audience.id))
    .filter((audience) => !(audience.partOf && chosen.has(audience.partOf)))
    .reduce((sum, audience) => sum + (onlyBehind ? (audience.behind ?? 0) : audience.people), 0);
}

/** Google Calendar takes up to 200 guests by address. A bigger event is sent to a Google Group. */
export const CALENDAR_GUEST_LIMIT = 200;
