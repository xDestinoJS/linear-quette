"use client";

import React, { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { MathTex } from "@/components/Math";

interface MatrixPreset {
  id: string;
  label: string;
  m: [number, number, number, number];
  desc: string;
}

const PRESETS: MatrixPreset[] = [
  {
    id: "shear",
    label: "Vertical shear (C20 Prob 5)",
    m: [1, 0, 2, 1],
    desc: "T(x,y) = (x, 2x+y): shifts every point vertically by 2x; the Y-axis stays fixed and parallel lines stay parallel.",
  },
  {
    id: "reflect",
    label: "X-axis reflection (TL #5a)",
    m: [1, 0, 0, -1],
    desc: "T₁(x,y) = (x, -y): mirrors across the X-axis. det(A) = -1 (flips orientation, preserves area).",
  },
  {
    id: "rotate",
    label: "Rotation -90° (TL #5b)",
    m: [0, 1, -1, 0],
    desc: "T₂(x,y) = (y, -x): rotates 90° clockwise. det(A) = +1 (rigid rotation, preserves area).",
  },
  {
    id: "proj",
    label: "Projection (collapse)",
    m: [1, 0, 0, 0],
    desc: "T(x,y) = (x, 0): sends every point (x, y) straight onto the X-axis (y becomes 0). det(A) = 0 ⇒ NOT invertible.",
  },
  {
    id: "swap",
    label: "Swap T(x,y)=(y,x) (TL #12a)",
    m: [0, 1, 1, 0],
    desc: "Swaps x and y (reflection across y = x). Invertible with det(A) = -1.",
  },
];

export function MatrixTransformLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(2);
  const [d, setD] = useState(1);
  const [t, setT] = useState(1);
  const [desc, setDesc] = useState(PRESETS[0].desc);

  const ma = 1 + t * (a - 1);
  const mb = t * b;
  const mc = t * c;
  const md = 1 + t * (d - 1);
  const det = Number((a * d - b * c).toFixed(2));

  const cx = 120;
  const cy = 120;
  const scale = 28;
  const mapPt = (x: number, y: number) => ({
    x: cx + (ma * x + mb * y) * scale,
    y: cy - (mc * x + md * y) * scale,
  });

  const o = mapPt(0, 0);
  const te1 = mapPt(1, 0);
  const te2 = mapPt(0, 1);
  const te12 = mapPt(1, 1);

  const applyPreset = (p: MatrixPreset) => {
    setA(p.m[0]);
    setB(p.m[1]);
    setC(p.m[2]);
    setD(p.m[3]);
    setDesc(p.desc);
    setT(1);
  };

  const replayAnimation = () => {
    setT(0);
    const start = performance.now();
    const duration = 680;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setT(eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <div className="my-7 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-[#7c7670]">
          Interactive Lab · Day 4 · 2×2 Matrix Studio
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={replayAnimation}
            className="inline-flex items-center gap-1 rounded-full bg-[#1a1817] px-3 py-1 font-mono text-[11px] text-white transition-transform hover:scale-[1.03] cursor-pointer"
          >
            <Play className="h-3 w-3 fill-white" /> Animate I → A
          </button>
          <button
            type="button"
            onClick={() => {
              setA(1); setB(0); setC(0); setD(1); setT(1);
              setDesc("Identity matrix I₂: leaves the entire plane untouched.");
            }}
            className="inline-flex items-center justify-center rounded-full border border-[#e5e2de] bg-white p-1.5 text-[#635d58] hover:text-[#1a1817] cursor-pointer"
            title="Reset to Identity"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p)}
            className="rounded-full border border-[#e5e2de] bg-white px-2.5 py-1 text-[12px] font-medium text-[#544f4b] transition-colors hover:border-[#1a1817] hover:text-[#1a1817] cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 sm:grid-cols-[240px_1fr]">
        <svg
          viewBox="0 0 240 240"
          className="mx-auto h-[220px] w-[220px] rounded-xl border border-[#eceae7] bg-white"
        >
          <defs>
            <marker id="mArr1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#DB2777" />
            </marker>
            <marker id="mArr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#7C3AED" />
            </marker>
          </defs>

          {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
            const px = cx + k * scale;
            const py = cy - k * scale;
            return (
              <g key={`ref-${k}`}>
                <line x1={px} y1="0" x2={px} y2="240" stroke="#f3f1ee" strokeWidth="1" />
                <line x1="0" y1={py} x2="240" y2={py} stroke="#f3f1ee" strokeWidth="1" />
              </g>
            );
          })}

          {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
            const vStart = mapPt(k, -4);
            const vEnd = mapPt(k, 4);
            const hStart = mapPt(-4, k);
            const hEnd = mapPt(4, k);
            return (
              <g key={`tr-${k}`}>
                <line x1={vStart.x} y1={vStart.y} x2={vEnd.x} y2={vEnd.y} stroke={k === 0 ? "#db2777" : "#f472b6"} strokeWidth={k === 0 ? 1.4 : 0.8} opacity={k === 0 ? 0.5 : 0.25} />
                <line x1={hStart.x} y1={hStart.y} x2={hEnd.x} y2={hEnd.y} stroke={k === 0 ? "#7c3aed" : "#a78bfa"} strokeWidth={k === 0 ? 1.4 : 0.8} opacity={k === 0 ? 0.5 : 0.25} />
              </g>
            );
          })}

          <polygon
            points={`${o.x},${o.y} ${te1.x},${te1.y} ${te12.x},${te12.y} ${te2.x},${te2.y}`}
            fill="#EC4899"
            opacity="0.18"
            stroke="#DB2777"
            strokeWidth="1.2"
          />

          <line x1={o.x} y1={o.y} x2={te1.x} y2={te1.y} stroke="#DB2777" strokeWidth="2.8" markerEnd="url(#mArr1)" />
          <line x1={o.x} y1={o.y} x2={te2.x} y2={te2.y} stroke="#7C3AED" strokeWidth="2.8" markerEnd="url(#mArr2)" />
          <circle cx={o.x} cy={o.y} r="3" fill="#1a1817" />
        </svg>

        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl border border-[#eceae7] bg-white px-4 py-2.5">
            <MathTex tex={`A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}`} />
            <div className="text-right font-mono text-[11.5px]">
              <div className="text-[#8a847e]">det(A) = {det}</div>
              <div className={det !== 0 ? "font-medium text-emerald-700" : "font-medium text-rose-700"}>
                {det !== 0 ? "Invertible" : "Collapses (not inv.)"}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#eceae7] bg-white p-3">
            <div className="space-y-2">
              <div className="font-mono text-[11px] font-medium text-pink-700">
                Col 1 = T(1,0) = ({a}, {c})
              </div>
              <Slider value={[a]} min={-2} max={2} step={0.5} onValueChange={(v) => { setA(Array.isArray(v) ? v[0] : v); setT(1); setDesc("Custom matrix: watch where T(1,0) and T(0,1) land."); }} />
              <Slider value={[c]} min={-2} max={2} step={0.5} onValueChange={(v) => { setC(Array.isArray(v) ? v[0] : v); setT(1); setDesc("Custom matrix: watch where T(1,0) and T(0,1) land."); }} />
            </div>
            <div className="space-y-2">
              <div className="font-mono text-[11px] font-medium text-violet-700">
                Col 2 = T(0,1) = ({b}, {d})
              </div>
              <Slider value={[b]} min={-2} max={2} step={0.5} onValueChange={(v) => { setB(Array.isArray(v) ? v[0] : v); setT(1); setDesc("Custom matrix: watch where T(1,0) and T(0,1) land."); }} />
              <Slider value={[d]} min={-2} max={2} step={0.5} onValueChange={(v) => { setD(Array.isArray(v) ? v[0] : v); setT(1); setDesc("Custom matrix: watch where T(1,0) and T(0,1) land."); }} />
            </div>
          </div>

          <p className="text-[13px] leading-relaxed text-[#6b655f]">{desc}</p>
        </div>
      </div>
    </div>
  );
}
