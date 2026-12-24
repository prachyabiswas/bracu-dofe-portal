import { STATIONS, TRAIL_SAMPLES, type Point } from "./geometry";

/** A place on the road, where 0 is the first step at TARC and 1 is the summit. */
export function pointAt(position: number): Point {
  const last = TRAIL_SAMPLES.length - 1;
  const step = Math.min(Math.max(position, 0), 1) * last;
  const i = Math.min(Math.floor(step), last - 1);
  const [x0, y0] = TRAIL_SAMPLES[i];
  const [x1, y1] = TRAIL_SAMPLES[i + 1];
  return [x0 + (x1 - x0) * (step - i), y0 + (y1 - y0) * (step - i)];
}

/** How far along the road a station stands. Stations count from 0. */
export function stationAt(station: number): number {
  const [x, y] = STATIONS[station];
  const distance = ([px, py]: Point) => Math.hypot(px - x, py - y);
  const nearest = TRAIL_SAMPLES.reduce((best, point, i) => (distance(point) < distance(TRAIL_SAMPLES[best]) ? i : best), 0);
  return nearest / (TRAIL_SAMPLES.length - 1);
}

const PEOPLE_PER_LIGHT = 10;

/** Lights in rows of three beside a station, one for about ten people. */
export function lightsAt(station: number, people: number): Point[] {
  const isSummit = station === STATIONS.length - 1;
  const start = stationAt(station) + (isSummit ? -0.004 : 0.012);
  const count = people ? Math.max(1, Math.round(people / PEOPLE_PER_LIGHT)) : 0;
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / 3);
    const place = i % 3;
    const [x, y] = pointAt(start + row * (isSummit ? -0.0085 : 0.0085));
    return [x + place * 1.5, y - place * 6.2 + 3];
  });
}

/** Where a participant stands between TARC and the campus, after some of the weeks at TARC. */
export function placeAfterWeeks(weeks: number, weeksAtTarc: number): Point {
  const from = stationAt(0);
  return pointAt(from + (stationAt(1) - from) * (weeks / weeksAtTarc));
}
