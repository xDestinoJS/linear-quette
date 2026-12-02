"use client";

import React, { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { MathTex } from "@/components/Math";
import { Term } from "@/components/Term";

interface Preset2D {
  id: string;
  label: string;
  v1: [number, number];
  v2: [number, number];
  extra?: [number, number];
}

const PRESETS: Preset2D[] = [
  { id: "canon", label: "Standard (l.i.)", v1: [1, 0], v2: [0, 1] },
  { id: "skew", label: "Skewed basis (l.i.)", v1: [2, 1], v2: [-1, 2] },
  { id: "collinear", label: "Collinear (l.d.)", v1: [1, 1], v2: [2, 2] },
  { id: "zero", label: "With zero vector (l.d.)", v1: [2, 1], v2: [0, 0] },
  { id: "three", label: "3 vectors in ℝ² (l.d.)", v1: [2, 0.5], v2: [0.5, 2], extra: [1.5, 1.5] },
];

export function BasisRankLab() {
  const [v1x, setV1x] = useState(2);
  const [v1y, setV1y] = useState(1);
  const [v2x, setV2x] = useState(-1);
  const [v2y, setV2y] = useState(2);
  const [extra, setExtra] = useState<[number, number] | null>(null);

  const det = Number((v1x * v2y - v1y * v2x).toFixed(2));
  const v1Zero = Math.abs(v1x) < 0.05 && Math.abs(v1y) < 0.05;
  const v2Zero = Math.abs(v2x) < 0.05 && Math.abs(v2y) < 0.05;
  const rank = Math.abs(det) > 0.08 ? 2 : v1Zero && v2Zero ? 0 : 1;

  const numVectors = extra ? 3 : 2;
  const isLI = !extra && rank === 2;
  const isBasis = isLI && rank === 2;

  const cx = 120;
  const cy = 120;
  const scale = 32;
  const toSvg = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

  const p1 = toSvg(v1x, v1y);
  const p2 = toSvg(v2x, v2y);
  const pSum = toSvg(v1x + v2x, v1y + v2y);
  const pExtra = extra ? toSvg(extra[0], extra[1]) : null;

  const applyPreset = (p: Preset2D) => {
    setV1x(p.v1[0]);
    setV1y(p.v1[1]);
    setV2x(p.v2[0]);
    setV2y(p.v2[1]);
    setExtra(p.extra ?? null);
  };

  return (
    <div className="my-7 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-[#7c7670]">
          Interactive Lab · Day 2
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
            isBasis
              ? "bg-emerald-100 text-emerald-800"
              : "bg-rose-100 text-rose-800"
          }`}
        >
          {isBasis
            ? "L.I. · Basis of ℝ²"
            : extra
            ? "L.D. (3 vectors in ℝ²)"
            : `L.D. · collapses to dim ${rank}`}
        </span>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p)}
            className="rounded-full border border-[#e5e2de] bg-white px-3 py-1 text-[12px] font-medium text-[#544f4b] transition-colors hover:border-[#1a1817] hover:text-[#1a1817] cursor-pointer"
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
            <marker id="bArr1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#2563EB" />
            </marker>
            <marker id="bArr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#7C3AED" />
            </marker>
            <marker id="bArr3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#E11D48" />
            </marker>
          </defs>

          {rank === 2 && (
            <rect x="0" y="0" width="240" height="240" fill="#EFF6FF" opacity="0.55" />
          )}

          {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
            const px = cx + k * scale;
            const py = cy - k * scale;
            return (
              <g key={k}>
                <line x1={px} y1="12" x2={px} y2="228" stroke={k === 0 ? "#d4d0cb" : "#e9e6e2"} strokeWidth={k === 0 ? 1.4 : 1} />
                <line x1="12" y1={py} x2="228" y2={py} stroke={k === 0 ? "#d4d0cb" : "#e9e6e2"} strokeWidth={k === 0 ? 1.4 : 1} />
              </g>
            );
          })}

          {rank === 1 && (() => {
            const dx = !v1Zero ? v1x : v2x;
            const dy = !v1Zero ? v1y : v2y;
            const len = Math.hypot(dx, dy) || 1;
            const ux = (dx / len) * 140;
            const uy = (dy / len) * 140;
            return (
              <line
                x1={cx - ux}
                y1={cy + uy}
                x2={cx + ux}
                y2={cy - uy}
                stroke="#FB7185"
                strokeWidth="3"
                opacity="0.45"
              />
            );
          })()}

          {rank === 2 && (
            <polygon
              points={`${cx},${cy} ${p1.x},${p1.y} ${pSum.x},${pSum.y} ${p2.x},${p2.y}`}
              fill="#3B82F6"
              opacity="0.18"
              stroke="#60A5FA"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          )}

          {!v1Zero && (
            <line x1={cx} y1={cy} x2={p1.x} y2={p1.y} stroke="#2563EB" strokeWidth="2.8" markerEnd="url(#bArr1)" />
          )}
          {!v2Zero && (
            <line x1={cx} y1={cy} x2={p2.x} y2={p2.y} stroke="#7C3AED" strokeWidth="2.8" markerEnd="url(#bArr2)" />
          )}
          {pExtra && (
            <line x1={cx} y1={cy} x2={pExtra.x} y2={pExtra.y} stroke="#E11D48" strokeWidth="2.6" strokeDasharray="4 2" markerEnd="url(#bArr3)" />
          )}
          <circle cx={cx} cy={cy} r="3.5" fill="#1a1817" />
        </svg>

        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[11.5px]">
            <div className="rounded-xl border border-[#eceae7] bg-white px-2 py-2">
              <div className="text-[#8a847e]">det(A)</div>
              <div className="mt-0.5 text-[14px] font-semibold text-[#1a1817]">
                {extra ? "Non-sq." : det}
              </div>
            </div>
            <div className="rounded-xl border border-[#eceae7] bg-white px-2 py-2">
              <div className="text-[#8a847e]">rank(A)</div>
              <div className="mt-0.5 text-[14px] font-semibold text-[#1a1817]">{rank}</div>
            </div>
            <div className="rounded-xl border border-[#eceae7] bg-white px-2 py-2">
              <div className="text-[#8a847e]">Vectors</div>
              <div className="mt-0.5 text-[14px] font-semibold text-[#1a1817]">{numVectors}</div>
            </div>
          </div>

          <div className="space-y-2.5 rounded-xl border border-[#eceae7] bg-white p-3">
            <div>
              <div className="mb-1 flex justify-between font-mono text-[11.5px]">
                <span className="text-blue-700">v₁ = ({v1x}, {v1y})</span>
                <span className="text-[#968f89]">column 1</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Slider value={[v1x]} min={-2.5} max={2.5} step={0.5} onValueChange={(v) => { setExtra(null); setV1x(Array.isArray(v) ? v[0] : v); }} />
                <Slider value={[v1y]} min={-2.5} max={2.5} step={0.5} onValueChange={(v) => { setExtra(null); setV1y(Array.isArray(v) ? v[0] : v); }} />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between font-mono text-[11.5px]">
                <span className="text-violet-700">v₂ = ({v2x}, {v2y})</span>
                <span className="text-[#968f89]">column 2</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Slider value={[v2x]} min={-2.5} max={2.5} step={0.5} onValueChange={(v) => { setExtra(null); setV2x(Array.isArray(v) ? v[0] : v); }} />
                <Slider value={[v2y]} min={-2.5} max={2.5} step={0.5} onValueChange={(v) => { setExtra(null); setV2y(Array.isArray(v) ? v[0] : v); }} />
              </div>
            </div>
          </div>

          <p className="text-[13px] leading-relaxed text-[#6b655f]">
            {extra ? (
              <>
                More than <MathTex tex="n=2" /> vectors in <MathTex tex="\mathbb{R}^2" /> are{" "}
                <strong>always</strong>{" "}
                <Term es="linealmente dependientes (l.d.)">linearly dependent</Term>{" "}
                (C15 Corollary). The red vector is redundant.
              </>
            ) : rank === 2 ? (
              <>
                Parallelogram area is <MathTex tex={`|\\det(A)| = ${Math.abs(det)} > 0`} />:
                they span all of <MathTex tex="\mathbb{R}^2" /> and form a{" "}
                <Term es="base">basis</Term>.
              </>
            ) : (
              <>
                The area collapsed to <MathTex tex="0" /> (<MathTex tex="\det(A)=0" />): one
                vector is a multiple of the other (or zero), so they are{" "}
                <Term es="linealmente dependientes (l.d.)">linearly dependent</Term>.
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
