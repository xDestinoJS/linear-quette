"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type MascotTheme = "orange" | "blue" | "emerald" | "pink" | "violet" | "rose";

interface Palette {
  front: string;
  topLight: string;
  sideMid: string;
  sideDark: string;
  back: string;
  smile: string;
  glow: string;
  confetti: string[];
}

const PALETTES: Record<MascotTheme, Palette> = {
  orange: {
    front: "#F9571B",
    topLight: "#FF8B52",
    sideMid: "#DF430B",
    sideDark: "#B23005",
    back: "#C83908",
    smile: "#581C0C",
    glow: "rgba(249, 87, 27, 0.22)",
    confetti: ["#FB923C", "#FDBA74", "#FBBF24", "#60A5FA", "#34D399", "#F472B6"],
  },
  blue: {
    front: "#3B82F6",
    topLight: "#7CB2FF",
    sideMid: "#2563EB",
    sideDark: "#1D4ED8",
    back: "#1E40AF",
    smile: "#172554",
    glow: "rgba(59, 130, 246, 0.22)",
    confetti: ["#60A5FA", "#93C5FD", "#818CF8", "#34D399", "#FBBF24", "#FB923C"],
  },
  emerald: {
    front: "#10B981",
    topLight: "#5EEAD4",
    sideMid: "#059669",
    sideDark: "#047857",
    back: "#065F46",
    smile: "#064E3B",
    glow: "rgba(16, 185, 129, 0.22)",
    confetti: ["#34D399", "#6EE7B7", "#2DD4BF", "#60A5FA", "#FBBF24", "#A78BFA"],
  },
  pink: {
    front: "#EC4899",
    topLight: "#F9A8D4",
    sideMid: "#DB2777",
    sideDark: "#BE185D",
    back: "#9D174D",
    smile: "#500724",
    glow: "rgba(236, 72, 153, 0.22)",
    confetti: ["#F472B6", "#F9A8D4", "#C084FC", "#FB923C", "#FBBF24", "#60A5FA"],
  },
  violet: {
    front: "#8B5CF6",
    topLight: "#C4B5FD",
    sideMid: "#7C3AED",
    sideDark: "#6D28D9",
    back: "#5B21B6",
    smile: "#2E1065",
    glow: "rgba(139, 92, 246, 0.22)",
    confetti: ["#A78BFA", "#C4B5FD", "#F472B6", "#60A5FA", "#34D399", "#FBBF24"],
  },
  rose: {
    front: "#F43F5E",
    topLight: "#FDA4AF",
    sideMid: "#E11D48",
    sideDark: "#BE123C",
    back: "#9F1239",
    smile: "#4C0519",
    glow: "rgba(244, 63, 94, 0.22)",
    confetti: ["#FB7185", "#FDA4AF", "#FBBF24", "#FB923C", "#A78BFA", "#34D399"],
  },
};

export function themeForDay(dayNumber?: number): MascotTheme {
  switch (dayNumber) {
    case 1:
      return "orange";
    case 2:
      return "blue";
    case 3:
      return "emerald";
    case 4:
      return "pink";
    case 5:
      return "violet";
    case 6:
      return "rose";
    default:
      return "orange";
  }
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
}

const HEX_R = 27.5;
const HEX_D = 12.5;
const CAM_DIST = 225;
const CX = 58;
const CY = 58;
const GLASS_TILT = -0.105;

const HEX_FRONT: Vec3[] = Array.from({ length: 6 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 3;
  return { x: HEX_R * Math.cos(a), y: HEX_R * Math.sin(a), z: HEX_D };
});
const HEX_BACK: Vec3[] = Array.from({ length: 6 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 3;
  return { x: HEX_R * Math.cos(a), y: HEX_R * Math.sin(a), z: -HEX_D };
});
const HEX_SIDE_NORMALS: Vec3[] = Array.from({ length: 6 }, (_, i) => {
  const mid = -Math.PI / 2 + ((i + 0.5) * Math.PI) / 3;
  return { x: Math.cos(mid), y: Math.sin(mid), z: 0 };
});

function roundedRectLoop(cx: number, cy: number, hw: number, hh: number, c: number): [number, number][] {
  return [
    [cx - hw + c, cy - hh],
    [cx + hw - c, cy - hh],
    [cx + hw, cy - hh + c],
    [cx + hw, cy + hh - c],
    [cx + hw - c, cy + hh],
    [cx - hw + c, cy + hh],
    [cx - hw, cy + hh - c],
    [cx - hw, cy - hh + c],
  ];
}

function tilt2D(x: number, y: number, ang: number): [number, number] {
  const ca = Math.cos(ang);
  const sa = Math.sin(ang);
  return [x * ca - y * sa, x * sa + y * ca];
}

function rotate3D(p: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;
  const y1 = p.y;

  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = y1 * cx - z1 * sx;
  const z2 = y1 * sx + z1 * cx;
  const x2 = x1;

  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  return {
    x: x2 * cz - y2 * sz,
    y: x2 * sz + y2 * cz,
    z: z2,
  };
}

function project(p: Vec3): Projected {
  const f = CAM_DIST / (CAM_DIST - p.z);
  return { x: CX + p.x * f, y: CY + p.y * f, z: p.z };
}

function pts(arr: { x: number; y: number }[]) {
  return arr.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
}

const REST_RX = 0.24;
const REST_RY = -0.42;
const REST_RZ = -0.07;
const LIGHT: Vec3 = { x: -0.35, y: -0.78, z: 0.52 };

interface RenderFace {
  id: string;
  points: string;
  fill: string;
  stroke?: string;
  strokeWidth?: number;
  depth: number;
}

export function HexBuddy3D({
  size = 86,
  theme = "orange",
  interactive = true,
  className = "",
}: {
  size?: number;
  theme?: MascotTheme;
  interactive?: boolean;
  className?: string;
}) {
  const palette = PALETTES[theme];
  const [angles, setAngles] = useState({
    rx: REST_RX,
    ry: REST_RY,
    rz: REST_RZ,
    jumpY: 0,
    squash: 1,
  });
  const [burstKey, setBurstKey] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const animRef = useRef<number | null>(null);
  const spinningRef = useRef(false);
  const anglesRef = useRef(angles);

  useEffect(() => {
    anglesRef.current = angles;
  }, [angles]);

  useEffect(() => {
    return () => {
      if (animRef.current) window.cancelAnimationFrame(animRef.current);
    };
  }, []);

  useEffect(() => {
    if (!interactive || spinningRef.current) return;
    const targetRy = isHovered ? 0.44 : REST_RY;
    const targetRx = isHovered ? -0.14 : REST_RX;
    const targetRz = isHovered ? 0.06 : REST_RZ;

    let start: number | null = null;
    const duration = 340;
    const from = { ...anglesRef.current };

    const step = (ts: number) => {
      if (spinningRef.current) return;
      if (start === null) start = ts;
      const t = Math.min(1, (ts - start) / duration);
      const e = 1 - Math.pow(1 - t, 3);
      setAngles({
        rx: from.rx + (targetRx - from.rx) * e,
        ry: from.ry + (targetRy - from.ry) * e,
        rz: from.rz + (targetRz - from.rz) * e,
        jumpY: 0,
        squash: 1,
      });
      if (t < 1) {
        animRef.current = window.requestAnimationFrame(step);
      } else {
        animRef.current = null;
      }
    };

    if (animRef.current) window.cancelAnimationFrame(animRef.current);
    animRef.current = window.requestAnimationFrame(step);
  }, [isHovered, interactive]);

  const triggerSpin3D = () => {
    if (!interactive) return;
    if (animRef.current) window.cancelAnimationFrame(animRef.current);
    spinningRef.current = true;
    setBurstKey((k) => k + 1);

    const startTime = performance.now();
    const duration = 1200;
    const totalTurns = Math.PI * 6;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      let ry: number;
      let rx: number;
      let rz: number;
      let jumpY: number;
      let squash: number;

      if (t < 0.13) {
        const p = t / 0.13;
        ry = REST_RY - 0.45 * Math.sin(p * Math.PI * 0.5);
        rx = REST_RX + 0.18 * p;
        rz = REST_RZ - 0.1 * p;
        jumpY = 4 * p;
        squash = 1 - 0.08 * p;
      } else if (t < 0.84) {
        const p = (t - 0.13) / 0.71;
        const ease = 1 - Math.pow(1 - p, 3);
        ry = REST_RY - 0.45 + (totalTurns + 0.45) * ease;
        rx = REST_RX + Math.sin(p * Math.PI * 2) * 0.36;
        rz = REST_RZ + Math.sin(p * Math.PI) * 0.2;
        jumpY = -Math.sin(p * Math.PI) * 16;
        squash = 1 + Math.sin(p * Math.PI) * 0.05;
      } else {
        const p = (t - 0.84) / 0.16;
        const damp = Math.exp(-4 * p) * Math.sin(p * Math.PI * 2.5);
        ry = REST_RY + damp * 0.24;
        rx = REST_RX + damp * 0.08;
        rz = REST_RZ + damp * 0.1;
        jumpY = 0;
        squash = 1;
      }

      setAngles({ rx, ry, rz, jumpY, squash });

      if (t < 1) {
        animRef.current = window.requestAnimationFrame(step);
      } else {
        spinningRef.current = false;
        animRef.current = null;
        setAngles({ rx: REST_RX, ry: REST_RY, rz: REST_RZ, jumpY: 0, squash: 1 });
      }
    };

    animRef.current = window.requestAnimationFrame(step);
  };

  const scene = useMemo(() => {
    const { rx, ry, rz } = angles;
    const xf = (p: Vec3) => rotate3D(p, rx, ry, rz);

    // BSP layers — mathematically impossible to z-fight between hex body & 3D glasses!
    const behindHexFaces: RenderFace[] = [];
    const hexFaces: RenderFace[] = [];
    const inFrontOfHexFaces: RenderFace[] = [];

    const frontN = xf({ x: 0, y: 0, z: 1 });
    const viewingFront = frontN.z >= 0;

    // --- 1. CONVEX 3D HEXAGONAL PRISM ---
    const f3 = HEX_FRONT.map(xf);
    const b3 = HEX_BACK.map(xf);
    const f2 = f3.map(project);
    const b2 = b3.map(project);

    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6;
      const nWorld = xf(HEX_SIDE_NORMALS[i]);
      if (nWorld.z > -0.02) {
        const quad3 = [f3[i], f3[next], b3[next], b3[i]];
        const quad2 = [f2[i], f2[next], b2[next], b2[i]];
        const dot = nWorld.x * LIGHT.x + nWorld.y * LIGHT.y + nWorld.z * LIGHT.z;
        const flatFill =
          dot > 0.35
            ? palette.topLight
            : dot > -0.15
            ? palette.sideMid
            : palette.sideDark;

        hexFaces.push({
          id: `hex-side-${i}`,
          points: pts(quad2),
          fill: flatFill,
          stroke: flatFill,
          strokeWidth: 1,
          depth: (quad3[0].z + quad3[1].z + quad3[2].z + quad3[3].z) / 4,
        });
      }
    }

    if (viewingFront) {
      hexFaces.push({
        id: "hex-front",
        points: pts(f2),
        fill: palette.front,
        stroke: palette.front,
        strokeWidth: 1,
        depth: f3.reduce((s, p) => s + p.z, 0) / 6,
      });
    } else {
      hexFaces.push({
        id: "hex-back",
        points: pts(b2),
        fill: palette.back,
        stroke: palette.back,
        strokeWidth: 1,
        depth: b3.reduce((s, p) => s + p.z, 0) / 6,
      });
    }

    hexFaces.sort((a, b) => a.depth - b.depth);

    // --- 2. 3D EXTRUDED FRONT GLASSES (strictly in z_local > HEX_D half-space) ---
    const glassesFrontTarget = viewingFront ? inFrontOfHexFaces : behindHexFaces;

    const addExtrudedPoly = (
      target: RenderFace[],
      idPrefix: string,
      loop2D: [number, number][],
      zFront: number,
      zBack: number,
      frontColor: string,
      backColor: string,
      sideLight: string,
      sideDark: string
    ) => {
      const m = loop2D.length;
      const toLocal = ([lx, ly]: [number, number], z: number): Vec3 => {
        const [tx, ty] = tilt2D(lx, ly, GLASS_TILT);
        return { x: tx, y: ty, z };
      };

      const pf3 = loop2D.map((pt) => xf(toLocal(pt, zFront)));
      const pb3 = loop2D.map((pt) => xf(toLocal(pt, zBack)));
      const pf2 = pf3.map(project);
      const pb2 = pb3.map(project);

      const cx2 = loop2D.reduce((s, p) => s + p[0], 0) / m;
      const cy2 = loop2D.reduce((s, p) => s + p[1], 0) / m;

      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m;
        const dx = loop2D[j][0] - loop2D[i][0];
        const dy = loop2D[j][1] - loop2D[i][1];
        const len = Math.hypot(dx, dy) || 1;
        let nx = dy / len;
        let ny = -dx / len;
        const mx = (loop2D[i][0] + loop2D[j][0]) / 2 - cx2;
        const my = (loop2D[i][1] + loop2D[j][1]) / 2 - cy2;
        if (nx * mx + ny * my < 0) {
          nx = -nx;
          ny = -ny;
        }
        const [tnx, tny] = tilt2D(nx, ny, GLASS_TILT);
        const nW = xf({ x: tnx, y: tny, z: 0 });
        if (nW.z > -0.02) {
          const q3 = [pf3[i], pf3[j], pb3[j], pb3[i]];
          const q2 = [pf2[i], pf2[j], pb2[j], pb2[i]];
          const dot = nW.x * LIGHT.x + nW.y * LIGHT.y + nW.z * LIGHT.z;
          const col = dot > 0.2 ? sideLight : sideDark;
          target.push({
            id: `${idPrefix}-s-${i}`,
            points: pts(q2),
            fill: col,
            stroke: col,
            strokeWidth: 0.6,
            depth: (q3[0].z + q3[1].z + q3[2].z + q3[3].z) / 4,
          });
        }
      }

      if (viewingFront) {
        target.push({
          id: `${idPrefix}-f`,
          points: pts(pf2),
          fill: frontColor,
          stroke: frontColor,
          strokeWidth: 0.6,
          depth: pf3.reduce((s, p) => s + p.z, 0) / m,
        });
      } else {
        target.push({
          id: `${idPrefix}-b`,
          points: pts(pb2),
          fill: backColor,
          stroke: backColor,
          strokeWidth: 0.6,
          depth: pb3.reduce((s, p) => s + p.z, 0) / m,
        });
      }
    };

    const gZBack = HEX_D + 0.4;
    const gZFront = HEX_D + 4.8;

    // Left & right chunky 3D glasses rims + nose bridge (grouped in front half-space!)
    addExtrudedPoly(
      glassesFrontTarget,
      "gl-left-rim",
      roundedRectLoop(-11.4, -2.5, 9.5, 8.5, 3.3),
      gZFront,
      gZBack,
      "#231F1E",
      "#181514",
      "#3E3937",
      "#151211"
    );
    addExtrudedPoly(
      glassesFrontTarget,
      "gl-right-rim",
      roundedRectLoop(11.4, -2.5, 9.5, 8.5, 3.3),
      gZFront,
      gZBack,
      "#231F1E",
      "#181514",
      "#3E3937",
      "#151211"
    );
    addExtrudedPoly(
      glassesFrontTarget,
      "gl-bridge",
      roundedRectLoop(0, -3.2, 3.2, 1.8, 0.5),
      gZFront,
      gZBack + 1.0,
      "#231F1E",
      "#181514",
      "#3E3937",
      "#151211"
    );

    // --- 3. 3D TEMPLE ARMS (BSP-assigned to visible side vs occluded far side!) ---
    const addSideArm = (side: -1 | 1) => {
      // Determine whether this side of the hex prism faces the camera!
      const [snx, sny] = tilt2D(side, 0, GLASS_TILT);
      const sideOutwardWorld = xf({ x: snx, y: sny, z: 0 });
      const armTarget = sideOutwardWorld.z >= 0 ? inFrontOfHexFaces : behindHexFaces;

      // Flush outside the hex prism side wall (HEX_R * cos 30° ≈ 23.82)
      const xIn = side * 23.8;
      const xOut = side * 26.2;
      const yTop = -4.5;
      const yBot = -1.3;
      const zFrontTip = gZFront - 0.8;
      const zBackEnd = -4.5;

      const buildBox = (
        idPrefix: string,
        x0: number,
        x1: number,
        y0: number,
        y1: number,
        z0: number,
        z1: number,
        target: RenderFace[]
      ) => {
        const minX = Math.min(x0, x1);
        const maxX = Math.max(x0, x1);
        const cornersLocal: Vec3[] = [
          { x: minX, y: y0, z: z0 },
          { x: maxX, y: y0, z: z0 },
          { x: maxX, y: y1, z: z0 },
          { x: minX, y: y1, z: z0 },
          { x: minX, y: y0, z: z1 },
          { x: maxX, y: y0, z: z1 },
          { x: maxX, y: y1, z: z1 },
          { x: minX, y: y1, z: z1 },
        ].map((p) => {
          const [tx, ty] = tilt2D(p.x, p.y, GLASS_TILT);
          return { x: tx, y: ty, z: p.z };
        });

        const c3 = cornersLocal.map(xf);
        const c2 = c3.map(project);

        const quads: { idx: [number, number, number, number]; n: Vec3; fill: string }[] = [
          { idx: [0, 1, 2, 3], n: { x: 0, y: 0, z: 1 }, fill: "#231F1E" },
          { idx: [5, 4, 7, 6], n: { x: 0, y: 0, z: -1 }, fill: "#161312" },
          { idx: [4, 5, 1, 0], n: { x: 0, y: -1, z: 0 }, fill: "#3E3937" },
          { idx: [3, 2, 6, 7], n: { x: 0, y: 1, z: 0 }, fill: "#141110" },
          { idx: [1, 5, 6, 2], n: { x: 1, y: 0, z: 0 }, fill: "#2C2826" },
          { idx: [4, 0, 3, 7], n: { x: -1, y: 0, z: 0 }, fill: "#2C2826" },
        ];

        quads.forEach((q, qi) => {
          const [tnx, tny] = tilt2D(q.n.x, q.n.y, GLASS_TILT);
          const nW = xf({ x: tnx, y: tny, z: q.n.z });
          if (nW.z > -0.02) {
            const avgZ = (c3[q.idx[0]].z + c3[q.idx[1]].z + c3[q.idx[2]].z + c3[q.idx[3]].z) / 4;
            target.push({
              id: `${idPrefix}-${qi}`,
              points: pts([c2[q.idx[0]], c2[q.idx[1]], c2[q.idx[2]], c2[q.idx[3]]]),
              fill: q.fill,
              stroke: q.fill,
              strokeWidth: 0.5,
              depth: avgZ,
            });
          }
        });
      };

      // Front hinge connecting outer rim (x = ±20.4) to side arm (x = ±26.2) in front half-space
      buildBox(
        `hinge-${side}`,
        side * 20.4,
        side * 26.2,
        yTop,
        yBot,
        gZFront,
        gZBack + 0.6,
        glassesFrontTarget
      );

      // Main temple bar running backward along the hex prism's outer side
      buildBox(
        `arm-${side}`,
        xIn,
        xOut,
        yTop,
        yBot,
        zFrontTip,
        zBackEnd,
        armTarget
      );
    };

    addSideArm(-1);
    addSideArm(1);

    // Depth-sort within each BSP layer independently (guaranteed zero inter-layer z-fighting!)
    behindHexFaces.sort((a, b) => a.depth - b.depth);
    inFrontOfHexFaces.sort((a, b) => a.depth - b.depth);

    const makePlaneMatrix = (zPlane: number, flipX = false) => {
      const o = project(xf({ x: 0, y: 0, z: zPlane }));
      const u = project(xf({ x: flipX ? -1 : 1, y: 0, z: zPlane }));
      const v = project(xf({ x: 0, y: 1, z: zPlane }));
      return `matrix(${(u.x - o.x).toFixed(4)} ${(u.y - o.y).toFixed(4)} ${(v.x - o.x).toFixed(4)} ${(v.y - o.y).toFixed(4)} ${o.x.toFixed(2)} ${o.y.toFixed(2)})`;
    };

    return {
      behindHexFaces,
      hexFaces,
      inFrontOfHexFaces,
      allSilhouetteFaces: [...behindHexFaces, ...hexFaces, ...inFrontOfHexFaces],
      frontVisible: frontN.z > 0.08,
      backVisible: frontN.z < -0.08,
      hexFrontMatrix: makePlaneMatrix(HEX_D + 0.2),
      lensFrontMatrix: makePlaneMatrix(gZFront + 0.2),
      backMatrix: makePlaneMatrix(-HEX_D - 0.2, true),
    };
  }, [angles, palette]);

  const confettiOffsets = [
    { x: -46, y: -32, rot: -25 },
    { x: 48, y: -28, rot: 35 },
    { x: -38, y: 24, rot: 45 },
    { x: 42, y: 20, rot: -40 },
    { x: 0, y: -50, rot: 15 },
    { x: 24, y: -42, rot: 25 },
  ];

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <AnimatePresence>
        {burstKey > 0 &&
          confettiOffsets.map((c, i) => (
            <motion.span
              key={`${burstKey}-${i}`}
              initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
              animate={{ opacity: 0, x: c.x, y: c.y, scale: 1, rotate: c.rot }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute h-2.5 w-2.5 rounded-[3px]"
              style={{ backgroundColor: palette.confetti[i % palette.confetti.length] }}
            />
          ))}
      </AnimatePresence>

      <button
        type="button"
        onClick={triggerSpin3D}
        onMouseEnter={() => interactive && setIsHovered(true)}
        onMouseLeave={() => interactive && setIsHovered(false)}
        aria-label="Spin 3D hex mascot"
        className={`relative focus:outline-none ${interactive ? "cursor-pointer" : "cursor-default"}`}
        style={{
          width: size,
          height: size,
          transform: `translate3d(0, ${angles.jumpY}px, 0) scale(${angles.squash})`,
        }}
      >
        <svg
          viewBox="0 0 116 116"
          fill="none"
          className="hex-buddy-svg h-full w-full overflow-visible"
          style={{ filter: `drop-shadow(0 8px 16px ${palette.glow})` }}
        >
          {/* Layer 0: Crisp white sticker silhouette behind entire 3D model */}
          <g>
            {scene.allSilhouetteFaces.map((face) => (
              <polygon
                key={`outline-${face.id}`}
                points={face.points}
                fill="#FFFFFF"
                stroke="#FFFFFF"
                strokeWidth="11"
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* Layer 1 (BSP): Geometry strictly BEHIND the hex prism (far temple arm, or glasses when turned around) */}
          <g>
            {scene.behindHexFaces.map((face) => (
              <polygon
                key={face.id}
                points={face.points}
                fill={face.fill}
                stroke={face.stroke ?? face.fill}
                strokeWidth={face.strokeWidth ?? 0.8}
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* Layer 2 (BSP): Convex 3D Hexagonal Prism */}
          <g>
            {scene.hexFaces.map((face) => (
              <polygon
                key={face.id}
                points={face.points}
                fill={face.fill}
                stroke={face.stroke ?? face.fill}
                strokeWidth={face.strokeWidth ?? 0.8}
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* Layer 2b: Hex front face flat surface details (top highlight + smile — always behind the 3D glasses!) */}
          {scene.frontVisible && (
            <g transform={scene.hexFrontMatrix}>
              <path
                d="M-15,-14 L0,-22.5 L15,-14"
                stroke={palette.topLight}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.72"
              />
              <path
                d="M-3.5,12.2 C-1.2,14.8 2.4,14.8 4.4,12"
                stroke={palette.smile}
                strokeWidth="2.3"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Layer 2c: Hex back face badge visible during 3D spin */}
          {scene.backVisible && (
            <g transform={scene.backMatrix}>
              <circle cx="0" cy="0" r="10.5" fill="#FFFFFF" opacity="0.18" />
              <text
                x="0"
                y="4.5"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fontFamily="monospace"
                fill="#FFFFFF"
                opacity="0.9"
              >
                v⃗
              </text>
            </g>
          )}

          {/* Layer 3 (BSP): Geometry strictly IN FRONT of the hex prism (3D rims, bridge, near temple arm — zero z-fighting!) */}
          <g>
            {scene.inFrontOfHexFaces.map((face) => (
              <polygon
                key={face.id}
                points={face.points}
                fill={face.fill}
                stroke={face.stroke ?? face.fill}
                strokeWidth={face.strokeWidth ?? 0.8}
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* Layer 4: White lenses + glossy eyes + rosy cheeks on top of the 3D extruded glasses front */}
          {scene.frontVisible && (
            <g transform={scene.lensFrontMatrix}>
              <g transform="rotate(-6)">
                <rect x="-18.0" y="-8.2" width="13.2" height="11.4" rx="3.4" fill="#FFF8F3" />
                <rect x="4.8" y="-8.2" width="13.2" height="11.4" rx="3.4" fill="#FFF8F3" />
                <circle cx="-10.7" cy="-2.2" r="3.4" fill="#1F1C1B" />
                <circle cx="-9.5" cy="-3.4" r="1.15" fill="#FFFFFF" />
                <circle cx="12.1" cy="-2.2" r="3.4" fill="#1F1C1B" />
                <circle cx="13.3" cy="-3.4" r="1.15" fill="#FFFFFF" />
                <ellipse cx="-15.0" cy="1.8" rx="1.8" ry="1.0" fill="#FDA4AF" opacity="0.88" />
                <ellipse cx="15.6" cy="1.8" rx="1.8" ry="1.0" fill="#FDA4AF" opacity="0.88" />
              </g>
            </g>
          )}
        </svg>
      </button>
    </div>
  );
}
