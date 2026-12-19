import React from "react";

interface WindowSpec {
  cols: number;
  rows: number;
  colors: string[];
  density: number;
  seed: number;
  winW?: number;
  winH?: number;
  padX?: number;
  padY?: number;
  bandMode?: boolean;
}

interface Building {
  x: number;
  w: number;
  h: number;
  fill: string;
  rim?: string;
  antenna?: number;
  antennaColor?: string;
  stepTop?: boolean;
  stepH?: number;
  doubleStep?: boolean;
  windows?: WindowSpec;
}

interface RooftopSign {
  x: number;
  yFromBottom: number;
  w: number;
  h: number;
  stroke: string;
  glowClass: string;
  fill?: string;
  bar?: boolean;
}

// Pure 32-bit integer hash so SSR and client always produce bit-identical values
function seeded(n: number): number {
  let t = (Math.imul(n | 0, 0x27d4eb2d) + 0x165667b1) | 0;
  t = Math.imul(t ^ (t >>> 15), 0x85ebca6b) | 0;
  t = Math.imul(t ^ (t >>> 13), 0xc2b2ae35) | 0;
  return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
}

/* FAR BACKGROUND: hazy dusty plum & muted slate-violet silhouettes */
const BACK_BUILDINGS: Building[] = [
  { x: -6, w: 68, h: 158, fill: "#281943", rim: "rgba(192,132,252,0.16)", windows: { cols: 4, rows: 11, colors: ["#4C316E", "#5C3D82", "#3B285A"], density: 0.32, seed: 3, winW: 5, winH: 3 } },
  { x: 58, w: 58, h: 205, fill: "#2E1C4A", rim: "rgba(192,132,252,0.18)", antenna: 26, antennaColor: "#F472B6", windows: { cols: 3, rows: 14, colors: ["#63418B", "#7C4D9E", "#4A316B"], density: 0.28, seed: 7, winW: 5, winH: 3 } },
  { x: 112, w: 72, h: 136, fill: "#25173E", rim: "rgba(167,139,250,0.14)", windows: { cols: 4, rows: 9, colors: ["#4E3373", "#64448C"], density: 0.26, seed: 13, winW: 6, winH: 3 } },
  { x: 178, w: 66, h: 238, fill: "#2B1B47", rim: "rgba(216,180,254,0.18)", stepTop: true, stepH: 18, windows: { cols: 4, rows: 15, colors: ["#5E3F85", "#7B4F9E", "#473068"], density: 0.3, seed: 19, winW: 5, winH: 3 } },
  { x: 240, w: 86, h: 176, fill: "#261840", rim: "rgba(192,132,252,0.16)", windows: { cols: 5, rows: 11, colors: ["#55377A", "#6F4591"], density: 0.28, seed: 23, winW: 5, winH: 3 } },
  { x: 320, w: 62, h: 246, fill: "#2F1C4C", rim: "rgba(232,121,249,0.2)", antenna: 34, antennaColor: "#EC4899", windows: { cols: 4, rows: 16, colors: ["#6E4499", "#8B58AE", "#4D336E"], density: 0.3, seed: 29, winW: 4, winH: 3 } },
  { x: 378, w: 90, h: 190, fill: "#281943", rim: "rgba(192,132,252,0.16)", stepTop: true, stepH: 14 },
  { x: 464, w: 74, h: 146, fill: "#25173F" },
  { x: 534, w: 82, h: 210, fill: "#2D1B49", rim: "rgba(216,180,254,0.16)", antenna: 26, antennaColor: "#38BDF8" },
  { x: 612, w: 68, h: 156, fill: "#271842" },
  { x: 676, w: 92, h: 204, fill: "#2C1B4A", rim: "rgba(192,132,252,0.16)", stepTop: true, stepH: 14, windows: { cols: 5, rows: 12, colors: ["#5E3E82", "#784C96"], density: 0.26, seed: 41, winW: 5, winH: 3 } },
  { x: 762, w: 74, h: 162, fill: "#251740", windows: { cols: 4, rows: 10, colors: ["#503573", "#6A488C"], density: 0.25, seed: 47, winW: 5, winH: 3 } },
  { x: 830, w: 88, h: 224, fill: "#291A48", rim: "rgba(167,139,250,0.18)", antenna: 28, antennaColor: "#F472B6", windows: { cols: 5, rows: 14, colors: ["#5A438A", "#724F9E", "#483570"], density: 0.28, seed: 53, winW: 5, winH: 3 } },
  { x: 912, w: 64, h: 170, fill: "#231742", windows: { cols: 4, rows: 11, colors: ["#4B3C7A", "#634C96"], density: 0.26, seed: 59, winW: 5, winH: 3 } },
  { x: 970, w: 80, h: 242, fill: "#261B4A", rim: "rgba(129,140,248,0.18)", stepTop: true, stepH: 18, windows: { cols: 4, rows: 15, colors: ["#4E4287", "#6B57A3"], density: 0.3, seed: 61, winW: 5, winH: 3 } },
  { x: 1046, w: 76, h: 188, fill: "#201944", rim: "rgba(148,163,184,0.14)", windows: { cols: 4, rows: 12, colors: ["#42407A", "#5C5696"], density: 0.28, seed: 67, winW: 5, winH: 3 } },
  { x: 1118, w: 86, h: 214, fill: "#1F1A45", rim: "rgba(96,165,250,0.16)", antenna: 32, antennaColor: "#38BDF8", windows: { cols: 5, rows: 13, colors: ["#3E4985", "#5663A8"], density: 0.28, seed: 71, winW: 5, winH: 3 } },
  { x: 1198, w: 74, h: 168, fill: "#1E1840", windows: { cols: 4, rows: 10, colors: ["#3C3F78", "#505294"], density: 0.25, seed: 73, winW: 5, winH: 3 } },
  { x: 1266, w: 94, h: 236, fill: "#201943", rim: "rgba(103,232,249,0.16)", stepTop: true, stepH: 16, windows: { cols: 5, rows: 15, colors: ["#3F4882", "#55689E"], density: 0.29, seed: 79, winW: 5, winH: 3 } },
  { x: 1354, w: 96, h: 178, fill: "#1D163C", rim: "rgba(148,163,184,0.14)", windows: { cols: 5, rows: 11, colors: ["#3B3C73", "#50508C"], density: 0.26, seed: 83, winW: 5, winH: 3 } },
];

/* MID-GROUND: deep eggplant & midnight-violet with cozy per-building color palettes */
const MID_BUILDINGS: Building[] = [
  {
    x: -4,
    w: 76,
    h: 136,
    fill: "#171133",
    rim: "rgba(56,189,248,0.22)",
    windows: { cols: 4, rows: 11, colors: ["#22D3EE", "#0EA5E9", "#38BDF8"], density: 0.5, seed: 101, winW: 7, winH: 3.5, padX: 9, padY: 10 },
  },
  {
    x: 68,
    w: 58,
    h: 164,
    fill: "#1A1034",
    rim: "rgba(232,121,249,0.2)",
    stepTop: true,
    stepH: 10,
    windows: { cols: 4, rows: 12, colors: ["#E879F9", "#A855F7", "#F472B6"], density: 0.42, seed: 107, winW: 5, winH: 3.5 },
  },
  {
    x: 122,
    w: 84,
    h: 128,
    fill: "#150F2E",
    rim: "rgba(167,139,250,0.18)",
    windows: { cols: 5, rows: 9, colors: ["#8B5CF6", "#C084FC", "#F472B6", "#38BDF8"], density: 0.34, seed: 113, winW: 6, winH: 3.5 },
  },
  {
    x: 202,
    w: 68,
    h: 188,
    fill: "#1B1136",
    rim: "rgba(244,114,182,0.2)",
    antenna: 20,
    antennaColor: "#F472B6",
    windows: { cols: 4, rows: 14, colors: ["#A855F7", "#E879F9", "#FDE047"], density: 0.38, seed: 127, winW: 5, winH: 3.5 },
  },
  {
    x: 266,
    w: 76,
    h: 138,
    fill: "#180F31",
    rim: "rgba(250,204,21,0.18)",
    windows: { cols: 5, rows: 10, colors: ["#FACC15", "#FDE047", "#F59E0B"], density: 0.4, seed: 131, winW: 6, winH: 3.5 },
  },
  {
    x: 338,
    w: 70,
    h: 174,
    fill: "#1A1135",
    rim: "rgba(232,121,249,0.2)",
    stepTop: true,
    stepH: 12,
    windows: { cols: 4, rows: 13, colors: ["#EC4899", "#C084FC", "#38BDF8"], density: 0.35, seed: 137, winW: 5, winH: 3.5 },
  },
  {
    x: 404,
    w: 92,
    h: 120,
    fill: "#160E2F",
    rim: "rgba(168,85,247,0.18)",
    windows: { cols: 6, rows: 8, colors: ["#7C3AED", "#F472B6", "#FDE047"], density: 0.32, seed: 139, winW: 6, winH: 3.5 },
  },
  {
    x: 492,
    w: 86,
    h: 158,
    fill: "#191034",
    rim: "rgba(244,114,182,0.18)",
    stepTop: true,
    stepH: 10,
    windows: { cols: 5, rows: 11, colors: ["#A855F7", "#F472B6", "#22D3EE"], density: 0.34, seed: 149, winW: 6, winH: 3.5 },
  },
  {
    x: 574,
    w: 80,
    h: 132,
    fill: "#170F32",
    rim: "rgba(192,132,252,0.16)",
    windows: { cols: 5, rows: 9, colors: ["#C084FC", "#FDE047", "#38BDF8"], density: 0.36, seed: 151, winW: 6, winH: 3.5 },
  },
  {
    x: 650,
    w: 88,
    h: 152,
    fill: "#1A1137",
    rim: "rgba(244,114,182,0.2)",
    antenna: 22,
    antennaColor: "#EC4899",
    windows: { cols: 5, rows: 11, colors: ["#F472B6", "#C084FC", "#E879F9"], density: 0.36, seed: 157, winW: 6, winH: 3.5 },
  },
  {
    x: 734,
    w: 78,
    h: 118,
    fill: "#14102E",
    rim: "rgba(192,132,252,0.18)",
    windows: { cols: 5, rows: 8, colors: ["#F472B6", "#E879F9", "#FACC15"], density: 0.42, seed: 163, winW: 5, winH: 3.5 },
  },
  {
    x: 808,
    w: 74,
    h: 166,
    fill: "#191036",
    rim: "rgba(232,121,249,0.22)",
    stepTop: true,
    stepH: 12,
    windows: { cols: 4, rows: 12, colors: ["#EC4899", "#F472B6", "#C084FC"], density: 0.45, seed: 167, winW: 6, winH: 3.5 },
  },
  {
    x: 878,
    w: 84,
    h: 136,
    fill: "#161032",
    rim: "rgba(250,204,21,0.18)",
    windows: { cols: 5, rows: 10, colors: ["#FACC15", "#FDE047", "#F472B6"], density: 0.4, seed: 173, winW: 6, winH: 3.5 },
  },
  {
    x: 958,
    w: 88,
    h: 162,
    fill: "#151234",
    rim: "rgba(56,189,248,0.2)",
    stepTop: true,
    stepH: 10,
    windows: { cols: 5, rows: 11, colors: ["#E879F9", "#38BDF8", "#FACC15"], density: 0.36, seed: 179, winW: 6, winH: 3.5 },
  },
  {
    x: 1042,
    w: 76,
    h: 144,
    fill: "#141132",
    rim: "rgba(103,232,249,0.2)",
    windows: { cols: 4, rows: 10, colors: ["#38BDF8", "#67E8F9", "#818CF8"], density: 0.42, seed: 181, winW: 6, winH: 3.5 },
  },
  {
    x: 1114,
    w: 84,
    h: 176,
    fill: "#151335",
    rim: "rgba(253,224,71,0.22)",
    doubleStep: true,
    windows: { cols: 5, rows: 12, colors: ["#FDE047", "#FACC15", "#F59E0B"], density: 0.44, seed: 191, winW: 7, winH: 3.5 },
  },
  {
    x: 1194,
    w: 74,
    h: 138,
    fill: "#11102D",
    rim: "rgba(103,232,249,0.2)",
    windows: { cols: 4, rows: 10, colors: ["#38BDF8", "#22D3EE", "#E879F9"], density: 0.42, seed: 193, winW: 6, winH: 3.5 },
  },
  {
    x: 1264,
    w: 94,
    h: 184,
    fill: "#0E132B",
    rim: "rgba(56,189,248,0.28)",
    stepTop: true,
    stepH: 14,
    windows: { cols: 4, rows: 13, colors: ["#67E8F9", "#22D3EE", "#38BDF8", "#E0F2FE"], density: 0.56, seed: 197, winW: 11, winH: 4, bandMode: true },
  },
  {
    x: 1354,
    w: 94,
    h: 134,
    fill: "#12102C",
    rim: "rgba(250,204,21,0.2)",
    windows: { cols: 5, rows: 9, colors: ["#FACC15", "#FDE047", "#38BDF8"], density: 0.46, seed: 199, winW: 7, winH: 3.5 },
  },
];

/* FOREGROUND: crisp near-black navy/midnight buildings with vibrant glowing horizontal windows */
const FRONT_BUILDINGS: Building[] = [
  {
    x: -4,
    w: 66,
    h: 82,
    fill: "#070614",
    rim: "rgba(56,189,248,0.2)",
    windows: { cols: 4, rows: 6, colors: ["#22D3EE", "#38BDF8", "#67E8F9"], density: 0.56, seed: 211, winW: 8, winH: 4, bandMode: true },
  },
  {
    x: 60,
    w: 84,
    h: 56,
    fill: "#080614",
    rim: "rgba(250,204,21,0.22)",
    windows: { cols: 5, rows: 4, colors: ["#FACC15", "#FDE047", "#F59E0B"], density: 0.52, seed: 223, winW: 8, winH: 3.5 },
  },
  {
    x: 140,
    w: 72,
    h: 98,
    fill: "#0A0718",
    rim: "rgba(56,189,248,0.2)",
    stepTop: true,
    stepH: 10,
    windows: { cols: 4, rows: 7, colors: ["#22D3EE", "#67E8F9", "#38BDF8"], density: 0.54, seed: 227, winW: 9, winH: 4, bandMode: true },
  },
  {
    x: 208,
    w: 88,
    h: 64,
    fill: "#080614",
    rim: "rgba(250,204,21,0.2)",
    windows: { cols: 5, rows: 4, colors: ["#FDE047", "#FACC15", "#F59E0B"], density: 0.55, seed: 229, winW: 9, winH: 3.5 },
  },
  {
    x: 292,
    w: 82,
    h: 84,
    fill: "#090616",
    rim: "rgba(244,114,182,0.18)",
    windows: { cols: 5, rows: 6, colors: ["#F472B6", "#FACC15", "#38BDF8"], density: 0.44, seed: 233, winW: 7, winH: 3.5 },
  },
  {
    x: 370,
    w: 94,
    h: 52,
    fill: "#070512",
    rim: "rgba(250,204,21,0.16)",
    windows: { cols: 6, rows: 3, colors: ["#FACC15", "#FDE047", "#38BDF8"], density: 0.46, seed: 239, winW: 7, winH: 3.5 },
  },
  {
    x: 460,
    w: 84,
    h: 72,
    fill: "#090615",
    rim: "rgba(232,121,249,0.18)",
    windows: { cols: 5, rows: 5, colors: ["#EC4899", "#FDE047", "#38BDF8"], density: 0.42, seed: 241, winW: 7, winH: 3.5 },
  },
  {
    x: 540,
    w: 90,
    h: 58,
    fill: "#070512",
    rim: "rgba(250,204,21,0.16)",
    windows: { cols: 5, rows: 4, colors: ["#FACC15", "#F472B6", "#34D399"], density: 0.45, seed: 251, winW: 8, winH: 3.5 },
  },
  {
    x: 626,
    w: 82,
    h: 78,
    fill: "#090617",
    rim: "rgba(244,114,182,0.18)",
    windows: { cols: 5, rows: 6, colors: ["#E879F9", "#F472B6", "#FDE047"], density: 0.46, seed: 257, winW: 7, winH: 3.5 },
  },
  {
    x: 704,
    w: 88,
    h: 62,
    fill: "#080614",
    rim: "rgba(250,204,21,0.2)",
    windows: { cols: 5, rows: 4, colors: ["#FACC15", "#FDE047", "#22D3EE"], density: 0.52, seed: 263, winW: 8, winH: 3.5 },
  },
  {
    x: 788,
    w: 76,
    h: 88,
    fill: "#0A0718",
    rim: "rgba(244,114,182,0.24)",
    windows: { cols: 4, rows: 7, colors: ["#F472B6", "#EC4899", "#FACC15"], density: 0.48, seed: 269, winW: 6, winH: 3.5 },
  },
  {
    x: 860,
    w: 92,
    h: 66,
    fill: "#080614",
    rim: "rgba(232,121,249,0.2)",
    windows: { cols: 5, rows: 5, colors: ["#E879F9", "#F472B6", "#FDE047"], density: 0.48, seed: 271, winW: 7, winH: 3.5 },
  },
  {
    x: 948,
    w: 86,
    h: 92,
    fill: "#090718",
    rim: "rgba(56,189,248,0.22)",
    windows: { cols: 5, rows: 7, colors: ["#38BDF8", "#F472B6", "#FACC15"], density: 0.46, seed: 277, winW: 7, winH: 3.5 },
  },
  {
    x: 1030,
    w: 78,
    h: 64,
    fill: "#070614",
    rim: "rgba(253,224,71,0.22)",
    windows: { cols: 5, rows: 4, colors: ["#FDE047", "#FACC15", "#F59E0B"], density: 0.5, seed: 281, winW: 7, winH: 3.5 },
  },
  {
    x: 1104,
    w: 88,
    h: 82,
    fill: "#080615",
    rim: "rgba(250,204,21,0.22)",
    windows: { cols: 5, rows: 6, colors: ["#FACC15", "#FDE047", "#EC4899"], density: 0.5, seed: 283, winW: 7, winH: 3.5 },
  },
  {
    x: 1188,
    w: 84,
    h: 58,
    fill: "#070613",
    rim: "rgba(56,189,248,0.22)",
    windows: { cols: 5, rows: 4, colors: ["#38BDF8", "#FACC15", "#34D399"], density: 0.48, seed: 293, winW: 8, winH: 3.5 },
  },
  {
    x: 1268,
    w: 92,
    h: 104,
    fill: "#070815",
    rim: "rgba(103,232,249,0.28)",
    stepTop: true,
    stepH: 10,
    windows: { cols: 4, rows: 8, colors: ["#67E8F9", "#22D3EE", "#E0F2FE", "#38BDF8"], density: 0.62, seed: 307, winW: 12, winH: 4.5, bandMode: true },
  },
  {
    x: 1356,
    w: 90,
    h: 72,
    fill: "#070614",
    rim: "rgba(250,204,21,0.22)",
    windows: { cols: 5, rows: 5, colors: ["#FACC15", "#FDE047", "#38BDF8"], density: 0.5, seed: 311, winW: 8, winH: 3.5 },
  },
];

/* Signature glowing hollow neon signs mounted on rooftops & facades */
const ROOFTOP_SIGNS: RooftopSign[] = [
  // Left amber rooftop billboard
  { x: 214, yFromBottom: 70, w: 30, h: 12, stroke: "#FDE047", glowClass: "skyline-neon-amber", fill: "rgba(250,204,21,0.14)" },
  // Center-right pink hollow neon rectangle (seen clearly right of hero card!)
  { x: 804, yFromBottom: 94, w: 28, h: 11, stroke: "#F472B6", glowClass: "skyline-neon-pink", fill: "rgba(236,72,153,0.16)" },
  // Pink horizontal strip on mid tower
  { x: 822, yFromBottom: 170, w: 36, h: 4, stroke: "#F472B6", glowClass: "skyline-neon-pink", bar: true },
  // Right-side cyan hollow neon rectangle (seen on foreground roof!)
  { x: 1068, yFromBottom: 70, w: 30, h: 11, stroke: "#67E8F9", glowClass: "skyline-neon-cyan", fill: "rgba(34,211,238,0.16)" },
  // Far-left cyan neon bar
  { x: 14, yFromBottom: 139, w: 30, h: 4, stroke: "#22D3EE", glowClass: "skyline-neon-cyan", bar: true },
  // Right amber rooftop neon bar
  { x: 1132, yFromBottom: 162, w: 28, h: 4, stroke: "#FDE047", glowClass: "skyline-neon-amber", bar: true },
];

function renderBuildingLayer(buildings: Building[], baseHeight = 290) {
  return buildings.map((b, idx) => {
    const topY = baseHeight - b.h;
    const windows: React.ReactNode[] = [];

    if (b.windows) {
      const { cols, rows, colors, density, seed } = b.windows;
      const winW = b.windows.winW ?? 6;
      const winH = b.windows.winH ?? 3.5;
      const padX = b.windows.padX ?? 8;
      const padY = b.windows.padY ?? 9;
      const usableW = b.w - padX * 2;
      const usableH = b.h - padY * 2;
      const stepX = cols > 0 ? usableW / cols : usableW;
      const stepY = rows > 0 ? usableH / rows : usableH;

      for (let r = 0; r < rows; r++) {
        const rowGlow = b.windows.bandMode ? seeded(seed + r * 23) : 1;
        for (let c = 0; c < cols; c++) {
          const val = seeded(seed + r * 17 + c * 31);
          const threshold = b.windows.bandMode && rowGlow > 0.62 ? density * 1.25 : density;
          if (val < threshold) {
            const colorIdx = Math.floor(
              seeded(seed + r * 53 + c * 19) * colors.length
            );
            const color = colors[colorIdx];
            const wx = Math.round(b.x + padX + c * stepX + (stepX - winW) * 0.5);
            const wy = Math.round(topY + padY + r * stepY);
            const shouldTwinkle = val < density * 0.16;
            windows.push(
              <rect
                key={`${idx}-${r}-${c}`}
                x={wx}
                y={wy}
                width={winW}
                height={winH}
                fill={color}
                opacity={Number((0.68 + seeded(seed + r * 7 + c * 13) * 0.32).toFixed(2))}
                className={shouldTwinkle ? "animate-window-twinkle" : undefined}
                style={
                  shouldTwinkle
                    ? {
                        animationDelay: `${(seeded(seed + r + c) * 4).toFixed(2)}s`,
                      }
                    : undefined
                }
              />
            );
          }
        }
      }
    }

    return (
      <g key={idx}>
        {b.antenna && (
          <>
            <rect
              x={b.x + Math.floor(b.w / 2) - 1}
              y={topY - b.antenna}
              width={2}
              height={b.antenna}
              fill={b.fill}
            />
            <rect
              x={b.x + Math.floor(b.w / 2) - 1.5}
              y={topY - b.antenna - 2}
              width={3}
              height={3}
              fill={b.antennaColor ?? "#F43F5E"}
              className="animate-pulse"
            />
          </>
        )}
        {b.stepTop && (
          <rect
            x={b.x + Math.floor(b.w * 0.18)}
            y={topY - (b.stepH ?? 12)}
            width={Math.floor(b.w * 0.64)}
            height={b.stepH ?? 12}
            fill={b.fill}
          />
        )}
        {b.doubleStep && (
          <>
            <rect
              x={b.x + Math.floor(b.w * 0.14)}
              y={topY - 12}
              width={Math.floor(b.w * 0.72)}
              height={12}
              fill={b.fill}
            />
            <rect
              x={b.x + Math.floor(b.w * 0.3)}
              y={topY - 22}
              width={Math.floor(b.w * 0.4)}
              height={10}
              fill={b.fill}
            />
          </>
        )}
        <rect x={b.x} y={topY} width={b.w} height={b.h} fill={b.fill} />
        {b.rim && (
          <rect x={b.x} y={topY} width={b.w} height={1.5} fill={b.rim} />
        )}
        {windows}
      </g>
    );
  });
}

export function PixelSkyline() {
  const baseH = 290;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] w-full overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Rich plum/magenta-to-indigo atmospheric city glow rising behind towers */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 w-full"
        style={{
          background:
            "radial-gradient(ellipse 68% 90% at 48% 100%, rgba(168,85,247,0.34) 0%, rgba(126,34,206,0.22) 34%, rgba(49,46,129,0.12) 64%, transparent 82%)",
        }}
      />
      <svg
        viewBox={`0 0 1440 ${baseH}`}
        preserveAspectRatio="xMidYMax slice"
        className="relative z-[1] block h-[260px] w-full sm:h-[295px] md:h-[325px]"
        style={{ shapeRendering: "crispEdges" }}
      >
        <defs>
          <linearGradient id="skylineAtmosphericHaze" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(139,92,246,0.12)" />
            <stop offset="45%" stopColor="rgba(217,70,239,0.14)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0.1)" />
          </linearGradient>
          <linearGradient id="skylineMistVert" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(46,24,74,0)" />
            <stop offset="55%" stopColor="rgba(76,34,112,0.18)" />
            <stop offset="100%" stopColor="rgba(16,10,36,0.32)" />
          </linearGradient>
        </defs>

        {/* Distant dusty plum skyline */}
        <g opacity="0.92">{renderBuildingLayer(BACK_BUILDINGS, baseH)}</g>

        {/* Soft twilight mist separating far & mid layers */}
        <rect x="0" y="95" width="1440" height="195" fill="url(#skylineAtmosphericHaze)" />
        <rect x="0" y="105" width="1440" height="185" fill="url(#skylineMistVert)" />

        {/* Midground eggplant/violet buildings */}
        <g>{renderBuildingLayer(MID_BUILDINGS, baseH)}</g>

        {/* Foreground dark midnight buildings with vivid pixel windows */}
        <g>{renderBuildingLayer(FRONT_BUILDINGS, baseH)}</g>

        {/* Glowing hollow rooftop neon rectangle signs & accent bars */}
        <g style={{ shapeRendering: "geometricPrecision" }}>
          {ROOFTOP_SIGNS.map((sign, idx) => {
            const y = baseH - sign.yFromBottom;
            return sign.bar ? (
              <rect
                key={idx}
                x={sign.x}
                y={y}
                width={sign.w}
                height={sign.h}
                rx={1}
                fill={sign.stroke}
                className={sign.glowClass}
              />
            ) : (
              <g key={idx} className={sign.glowClass}>
                <rect
                  x={sign.x}
                  y={y}
                  width={sign.w}
                  height={sign.h}
                  rx={1}
                  fill={sign.fill ?? "transparent"}
                  stroke={sign.stroke}
                  strokeWidth={1.6}
                />
                {/* Tiny inner sign bar mimicking distant neon text */}
                <rect
                  x={sign.x + 5}
                  y={y + sign.h / 2 - 0.8}
                  width={sign.w - 10}
                  height={1.6}
                  fill="#FFFFFF"
                  opacity={0.78}
                />
              </g>
            );
          })}
        </g>

        {/* Seamless bottom anchor */}
        <rect x="0" y={baseH - 3} width="1440" height="3" fill="#06030D" />
      </svg>
    </div>
  );
}
