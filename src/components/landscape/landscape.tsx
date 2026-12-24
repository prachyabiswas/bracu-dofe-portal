import {
  BUILDINGS, CONTOURS, FAR_HILLS, MID_HILLS, NEAR_HILL, PALMS, PICTURE, STATIONS, TENTS, TOWER_ROOF, TRAIL,
  TREES_ON_PLAIN, TREES_ON_SLOPE, ZIP_LINE, type Building, type Point, type Tree,
} from "./geometry";

const PALETTES = {
  day: {
    rings: [[700, 470, "#6fc0f5"], [540, 358, "#8fd0f8"], [402, 268, "#b2e0fb"], [290, 196, "#d3eefd"], [196, 138, "#edf9ff"]],
    sun: { y: 146, r: 84, fill: "#ffd45e" },
    far: "#9bd0ee",
    mid: "#63add8",
    near: "#0c4470",
    contour: "#1d5f92",
    trail: "#ffffff",
    tree: "#155a8b",
    building: "#2f80b6",
    otherBuilding: "#3b8dc3",
    window: "#d6effd",
    cable: "#0c4470",
  },
  dawn: {
    rings: [[660, 430, "#143d49"], [500, 322, "#27454f"], [372, 240, "#4f4a55"], [268, 176, "#8a5650"], [182, 124, "#cb7c45"]],
    sun: { y: 150, r: 82, fill: "#ffc94d" },
    far: "#1b4c57",
    mid: "#143e49",
    near: "#08222b",
    contour: "#1d4852",
    trail: "#ffe2a0",
    tree: "#08222b",
    building: "#08222b",
    otherBuilding: "#08222b",
    window: "#ffc94d",
    cable: "#0a222b",
  },
} as const;

const WHOLE = `0 ${-PICTURE.sky} ${PICTURE.width} ${PICTURE.height + PICTURE.sky}`;

/** Which part of the picture to show, and which edge to keep when it does not fit. */
const VIEWS = {
  "whole, keep the summit": { box: WHOLE, fit: "xMaxYMax slice" },
  "whole, keep TARC": { box: WHOLE, fit: "xMinYMax slice" },
  summit: { box: `700 ${-PICTURE.sky} 740 800`, fit: "xMidYMax slice" },
  camp: { box: "770 -30 660 400", fit: "xMidYMax slice" },
  "way to the camp": { box: "560 36 780 290", fit: "xMaxYMid slice" },
} as const;

type Props = {
  light: keyof typeof PALETTES;
  view?: keyof typeof VIEWS;
  /** Posts with the numbers 1 to 5 at the stations. */
  signs?: boolean;
  /** People standing on the road. */
  lights?: Point[];
  /** A few people who slowly walk the whole road. */
  walkers?: boolean;
  /** A flag that says "You". */
  you?: Point;
};

/** The road from TARC in Savar, past the city and the campus, up to Camp Mati-Ta and the summit. */
export function Landscape({ light, view = "whole, keep the summit", signs = false, lights = [], walkers = false, you }: Props) {
  const colour = PALETTES[light];
  const isDay = light === "day";
  return (
    <svg
      viewBox={VIEWS[view].box}
      preserveAspectRatio={VIEWS[view].fit}
      aria-hidden
      focusable="false"
      className="block size-full"
    >
      {colour.rings.map(([rx, ry, fill]) => (
        <ellipse key={rx} cx="1216" cy={isDay ? 156 : 158} rx={rx} ry={ry} fill={fill} />
      ))}
      <circle cx="1216" cy={colour.sun.y} r={colour.sun.r} fill={colour.sun.fill} />
      {isDay && <Clouds />}
      <path d={FAR_HILLS} fill={colour.far} />
      <path d={MID_HILLS} fill={colour.mid} />

      {TREES_ON_PLAIN.map((tree) => (
        <TreeShape key={tree[0]} tree={tree} fill={colour.tree} />
      ))}
      {PALMS.map(([x, y, height]) => (
        <Palm key={x} x={x} y={y} height={height} fill={colour.tree} />
      ))}
      {BUILDINGS.map((building, i) => (
        <BuildingShape
          key={building[0]}
          building={building}
          fill={i % 2 ? colour.building : colour.otherBuilding}
          window={colour.window}
          allWindows={isDay}
        />
      ))}
      <rect x={TOWER_ROOF[0]} y={TOWER_ROOF[1]} width="62" height="5" fill={colour.building} />
      {isDay && <Kite />}

      <path d={NEAR_HILL} fill={colour.near} />
      <path d={CONTOURS} fill="none" stroke={colour.contour} strokeLinejoin="round" />
      {TREES_ON_SLOPE.map((tree) => (
        <TreeShape key={tree[0]} tree={tree} fill={colour.near} />
      ))}
      {TENTS.map(([x, y, width, height]) => (
        <Tent key={x} x={x} y={y} width={width} height={height} />
      ))}
      <ZipLine post={colour.near} cable={colour.cable} />
      <SummitFlag fill={colour.near} />
      {isDay && <Birds stroke={colour.near} />}

      <path d={TRAIL} fill="none" stroke={colour.trail} strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round" />
      <Lights points={lights} />
      {walkers && <Walkers isDay={isDay} />}
      {signs && STATIONS.map((station, i) => <Signpost key={i} at={station} number={i + 1} />)}
      {you && <YouAreHere at={you} />}
    </svg>
  );
}

function TreeShape({ tree: [x, y, size], fill }: { tree: Tree; fill: string }) {
  return (
    <g fill={fill}>
      <rect x={x - 1.2 * size} y={y - 9 * size} width={2.4 * size} height={9 * size} />
      <ellipse cx={x} cy={y - 13 * size} rx={7.5 * size} ry={8.5 * size} />
    </g>
  );
}

function Palm({ x, y, height, fill }: { x: number; y: number; height: number; fill: string }) {
  const top = y - height;
  const leaves = Array.from({ length: 11 }, (_, i) => -200 + i * 22);
  return (
    <g fill={fill}>
      <path d={`M${x - 1.3},${y + 3} L${x - 0.9},${top} h2 L${x + 1.6},${y + 3}z`} />
      {leaves.map((angle) => (
        <path key={angle} d={`M${x},${top} l13,-2.4 v4.8z`} transform={`rotate(${angle} ${x} ${top})`} />
      ))}
    </g>
  );
}

function BuildingShape({ building, fill, window, allWindows }: { building: Building; fill: string; window: string; allWindows: boolean }) {
  const [x, y, width, height, windows] = building;
  return (
    <>
      <rect x={x} y={y} width={width} height={height} fill={fill} />
      {windows
        .filter(([, , lit], i) => lit || (allWindows && i % 4))
        .map(([wx, wy]) => (
          <rect key={`${wx},${wy}`} x={wx} y={wy} width="4" height="5" fill={window} />
        ))}
    </>
  );
}

function Tent({ x, y, width, height }: { x: number; y: number; width: number; height: number }) {
  const left = x - width / 2;
  const right = x + width / 2;
  const top = `${x - width * 0.08},${y - height}`;
  const fold = `${x + width * 0.18},${y}`;
  return (
    <>
      <path d={`M${left},${y} L${top} L${fold}z`} fill="#ffd373" />
      <path d={`M${fold} L${top} L${right},${y}z`} fill="#e8963a" />
      <path d={`M${x - width * 0.17},${y} L${x - width * 0.08},${y - height * 0.62} L${x + width * 0.02},${y}z`} fill="#8a4a20" />
    </>
  );
}

function ZipLine({ post, cable }: { post: string; cable: string }) {
  const { start, end } = ZIP_LINE;
  return (
    <>
      <path d={`M${start[0]},${start[1]} V186 M${end[0]},${end[1]} V128`} stroke={post} strokeWidth="3" />
      <path d={`M${start[0]},187 Q1010,182 ${end[0]},129`} stroke={cable} strokeWidth="1.3" fill="none" />
      <g stroke={cable} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M1070,163 v7 M1066,170 h8 M1070,170 l-3,9 M1070,170 l4,8" />
        <circle cx="1070" cy="167" r="1.6" fill={cable} />
      </g>
    </>
  );
}

function SummitFlag({ fill }: { fill: string }) {
  return (
    <>
      <path d="M1216,140 V92" stroke={fill} strokeWidth="3" />
      <path d="M1217,93 l30,8 l-30,10z" fill={fill} />
    </>
  );
}

function Signpost({ at: [x, y], number }: { at: Point; number: number }) {
  return (
    <g fill="#f3f7f5">
      <rect x={x - 1.6} y={y - 46} width="3.2" height="48" />
      <path d={`M${x - 9},${y - 47} h31 l9,10 l-9,10 h-31z`} />
      <text x={x + 7} y={y - 31.2} textAnchor="middle" fontSize="17" fill="#0a222b" className="font-head font-extrabold">
        {number}
      </text>
    </g>
  );
}

function YouAreHere({ at: [x, y] }: { at: Point }) {
  return (
    <g fill="#ffc94d">
      <circle cx={x} cy={y} r="15" opacity=".25" />
      <circle cx={x} cy={y} r="6.5" />
      <path d={`M${x - 25},${y - 56} h50 v26 h-19 l-6,9 l-6,-9 h-19z`} />
      <text x={x} y={y - 37} textAnchor="middle" fontSize="17" fill="#2a1d00" className="font-head font-extrabold">
        You
      </text>
    </g>
  );
}

function Lights({ points }: { points: Point[] }) {
  return points.map(([x, y], i) => (
    <g key={i}>
      <circle cx={x} cy={y} r="6.5" fill="#ffc94d" opacity=".22" />
      <circle cx={x} cy={y} r="2.7" fill="#ffd774" />
    </g>
  ));
}

function Walkers({ isDay }: { isDay: boolean }) {
  const places = isDay ? [7, 19, 36, 52, 68, 83] : [9, 17, 33, 41, 58, 71, 86];
  return places.map((place) => (
    <circle
      key={place}
      r={isDay ? 4 : 3.4}
      fill={isDay ? "#ffc94d" : "#fff3d1"}
      stroke={isDay ? "#0c4470" : "none"}
      strokeWidth="1.2"
      className="animate-walk motion-reduce:animate-none"
      style={{
        offsetPath: `path("${TRAIL}")`,
        offsetRotate: "0deg",
        offsetDistance: `${place}%`,
        animationDelay: `${Math.round(place * -1.1)}s`,
      }}
    />
  ));
}

const PUFFS = [[-46, -8, 17], [-24, -20, 23], [4, -29, 29], [33, -17, 21], [52, -7, 15]];

function Cloud({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} fill="#ffffff">
      {PUFFS.map(([cx, cy, r]) => (
        <circle key={cx} cx={cx} cy={cy} r={r} />
      ))}
      <rect x="-62" y="-16" width="128" height="25" rx="12.5" />
      <path d="M-49.5,9 h103 a12.5,12.5 0 0 0 11.5,-9 h-126 a12.5,12.5 0 0 0 11.5,9z" fill="#e3f3fd" />
    </g>
  );
}

function Clouds() {
  return (
    <g className="phone:hidden">
      <g className="animate-drift motion-reduce:animate-none">
        <Cloud x={1030} y={-214} size={1.05} />
        <Cloud x={1352} y={-120} size={0.8} />
      </g>
      <g className="animate-drift-back motion-reduce:animate-none">
        <Cloud x={742} y={96} size={0.62} />
        <Cloud x={1110} y={-14} size={0.5} />
      </g>
    </g>
  );
}

function Kite() {
  return (
    <g className="phone:hidden" fill="none">
      <path d="M640,323 C700,250 800,170 884,62" stroke="#ffffff" strokeWidth="1.2" opacity=".85" />
      <path d="M884,62 l15,-34 l25,17 l-15,34z" fill="#ffc94d" />
      <path d="M884,62 l40,-17 l-15,34z" fill="#e8963a" />
      <path d="M909,79 q8,8 2,17 q-6,8 2,16" stroke="#e8963a" strokeWidth="2" />
    </g>
  );
}

function Birds({ stroke }: { stroke: string }) {
  const birds = [[1062, 40, 1.1], [1090, 26, 0.85], [1116, 46, 0.75]];
  return birds.map(([x, y, size]) => (
    <path
      key={x}
      d="M0,0 q4,-5 8,0 q4,-5 8,0"
      transform={`translate(${x} ${y}) scale(${size})`}
      fill="none"
      stroke={stroke}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ));
}
