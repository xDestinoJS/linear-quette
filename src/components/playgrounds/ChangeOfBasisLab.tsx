"use client";

import React, { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { MathTex } from "@/components/Math";
import { Term } from "@/components/Term";

interface BasisChoice {
  id: string;
  label: string;
  b1: [number, number];
  b2: [number, number];
}

const BASES: BasisChoice[] = [
  { id: "c17", label: "B' = {(1,1), (1,-1)} (C17)", b1: [1, 1], b2: [1, -1] },
  { id: "l9", label: "B = {(1,1), (1,2)} (TL Sheet #9)", b1: [1, 1], b2: [1, 2] },
  { id: "l7", label: "B₁ = {(1,2), (2,-1)} (tilted)", b1: [1, 2], b2: [2, -1] },
];

export function ChangeOfBasisLab() {
  const [basisId, setBasisId] = useState("c17");
  const [vx, setVx] = useState(3);
  const [vy, setVy] = useState(1);
  const [showCustomGrid, setShowCustomGrid] = useState(true);

  const basis = BASES.find((b) => b.id === basisId) ?? BASES[0];
  const [a, c] = basis.b1;
  const [b, d] = basis.b2;
  const det = a * d - b * c;
  const c1 = Number(((d * vx - b * vy) / det).toFixed(2));
  const c2 = Number(((-c * vx + a * vy) / det).toFixed(2));

  const cx = 120;
  const cy = 120;
  const scale = 24;
  const toSvg = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

  const pv = toSvg(vx, vy);
  const pb1 = toSvg(a, c);
  const pb2 = toSvg(b, d);
  const pComp1 = toSvg(c1 * a, c1 * c);

  return (
    <div className="my-7 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-[#7c7670]">
          Interactive Lab · Day 3 · Change of Basis
        </span>
        <button
          type="button"
          onClick={() => setShowCustomGrid((s) => !s)}
          className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
            showCustomGrid
              ? "bg-emerald-600 text-white"
              : "border border-[#dcd8d3] bg-white text-[#5c5651]"
          }`}
        >
          Grid: {showCustomGrid ? "Basis B'" : "Standard Bc"}
        </button>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {BASES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setBasisId(item.id)}
            className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
              item.id === basis.id
                ? "bg-[#1a1817] text-white"
                : "border border-[#e5e2de] bg-white text-[#544f4b] hover:border-[#bfb9b2]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 sm:grid-cols-[240px_1fr]">
        <svg
          viewBox="0 0 240 240"
          className="mx-auto h-[220px] w-[220px] rounded-xl border border-[#eceae7] bg-white"
        >
          <defs>
            <marker id="cbInk" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#1a1817" />
            </marker>
            <marker id="cbG1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#059669" />
            </marker>
            <marker id="cbG2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0D9488" />
            </marker>
          </defs>

          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => {
            const px = cx + k * scale;
            const py = cy - k * scale;
            return (
              <g key={k} opacity={showCustomGrid ? 0.35 : 0.95}>
                <line x1={px} y1="0" x2={px} y2="240" stroke={k === 0 ? "#ccc7c2" : "#eceae7"} strokeWidth={k === 0 ? 1.3 : 1} />
                <line x1="0" y1={py} x2="240" y2={py} stroke={k === 0 ? "#ccc7c2" : "#eceae7"} strokeWidth={k === 0 ? 1.3 : 1} />
              </g>
            );
          })}

          {showCustomGrid &&
            [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => {
              const s1 = toSvg(k * b - 5 * a, k * d - 5 * c);
              const e1 = toSvg(k * b + 5 * a, k * d + 5 * c);
              const s2 = toSvg(k * a - 5 * b, k * c - 5 * d);
              const e2 = toSvg(k * a + 5 * b, k * c + 5 * d);
              return (
                <g key={`sk-${k}`}>
                  <line x1={s1.x} y1={s1.y} x2={e1.x} y2={e1.y} stroke="#10B981" strokeWidth={k === 0 ? 1.5 : 0.8} opacity={k === 0 ? 0.65 : 0.25} />
                  <line x1={s2.x} y1={s2.y} x2={e2.x} y2={e2.y} stroke="#14B8A6" strokeWidth={k === 0 ? 1.5 : 0.8} opacity={k === 0 ? 0.65 : 0.25} />
                </g>
              );
            })}

          {showCustomGrid && (
            <>
              <line x1={cx} y1={cy} x2={pComp1.x} y2={pComp1.y} stroke="#059669" strokeWidth="1.8" strokeDasharray="3 3" />
              <line x1={pComp1.x} y1={pComp1.y} x2={pv.x} y2={pv.y} stroke="#0D9488" strokeWidth="1.8" strokeDasharray="3 3" />
            </>
          )}

          <line x1={cx} y1={cy} x2={pb1.x} y2={pb1.y} stroke="#059669" strokeWidth="2.5" markerEnd="url(#cbG1)" />
          <line x1={cx} y1={cy} x2={pb2.x} y2={pb2.y} stroke="#0D9488" strokeWidth="2.5" markerEnd="url(#cbG2)" />
          <line x1={cx} y1={cy} x2={pv.x} y2={pv.y} stroke="#1a1817" strokeWidth="3" markerEnd="url(#cbInk)" />
          <circle cx={cx} cy={cy} r="3" fill="#1a1817" />
        </svg>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-[#eceae7] bg-white p-3 text-center">
              <div className="font-mono text-[10.5px] uppercase text-[#8a847e]">Standard Bc</div>
              <div className="mt-1">
                <MathTex tex={`[v]_{\\mathcal{B}_c} = \\begin{pmatrix}${vx}\\\\${vy}\\end{pmatrix}`} />
              </div>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-center">
              <div className="font-mono text-[10.5px] uppercase text-emerald-700">In basis B&apos;</div>
              <div className="mt-1">
                <MathTex tex={`[v]_{\\mathcal{B}'} = \\begin{pmatrix}${c1}\\\\${c2}\\end{pmatrix}`} />
              </div>
            </div>
          </div>

          <div className="space-y-2.5 rounded-xl border border-[#eceae7] bg-white p-3">
            <div>
              <div className="mb-1 flex justify-between font-mono text-[11.5px] text-[#5c5651]">
                <span>x coordinate of v</span>
                <span className="font-semibold text-[#1a1817]">{vx}</span>
              </div>
              <Slider value={[vx]} min={-4} max={4} step={0.5} onValueChange={(v) => setVx(Array.isArray(v) ? v[0] : v)} />
            </div>
            <div>
              <div className="mb-1 flex justify-between font-mono text-[11.5px] text-[#5c5651]">
                <span>y coordinate of v</span>
                <span className="font-semibold text-[#1a1817]">{vy}</span>
              </div>
              <Slider value={[vy]} min={-4} max={4} step={0.5} onValueChange={(v) => setVy(Array.isArray(v) ? v[0] : v)} />
            </div>
          </div>

          <p className="text-[12.5px] leading-relaxed text-[#6b655f]">
            <strong className="font-medium text-[#1a1817]">C19 Note:</strong> the black arrow{" "}
            <em>never moves</em> when you switch grids — only its{" "}
            <Term es="coordenadas">coordinates</Term> change via{" "}
            <MathTex tex="[v]_{\mathcal{B}'} = (P_{\mathcal{B}'}^{\mathcal{B}_c})^{-1}[v]_{\mathcal{B}_c}" />.
          </p>
        </div>
      </div>
    </div>
  );
}
