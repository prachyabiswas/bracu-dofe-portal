import { describe, expect, it } from "vitest";
import { STATIONS, TRAIL_SAMPLES } from "./geometry";
import { lightsAt, placeAfterWeeks, pointAt, stationAt } from "./trail";

describe("the road", () => {
  it("starts at TARC and ends at the summit", () => {
    expect(pointAt(0)).toEqual(TRAIL_SAMPLES[0]);
    expect(pointAt(1)).toEqual(TRAIL_SAMPLES.at(-1));
    expect(pointAt(7)).toEqual(pointAt(1));
  });

  it("passes the five stations in order", () => {
    const places = STATIONS.map((_, i) => stationAt(i));
    expect(places).toEqual([...places].sort((a, b) => a - b));
  });

  it("moves a participant towards the campus week by week", () => {
    const [start] = placeAfterWeeks(0, 13);
    const [later] = placeAfterWeeks(11, 13);
    const [end] = placeAfterWeeks(13, 13);
    expect(start).toBeLessThan(later);
    expect(later).toBeLessThan(end);
  });
});

describe("the lights", () => {
  it("lights one for about ten people, and always one for a few", () => {
    expect(lightsAt(0, 199)).toHaveLength(20);
    expect(lightsAt(1, 6)).toHaveLength(1);
    expect(lightsAt(1, 0)).toHaveLength(0);
  });
});
