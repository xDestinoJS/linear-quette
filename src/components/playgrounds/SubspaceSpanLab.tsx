"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { MathTex } from "@/components/Math";
import { Term } from "@/components/Term";

interface SubspacePreset {
  id: string;
  label: string;
  formula: string;
  hasZero: boolean;
  closedSum: boolean;
  closedScalar: boolean;
  reason: string;
  renderSvg: () => React.ReactNode;
}

const PRESETS: SubspacePreset[] = [
  {
    id: "diag",
    label: "x = y (C12 1d)",
    formula: "S = \\{(x,y) \\in \\mathbb{R}^2 \\mid x = y\\}",
    hasZero: true,
    closedSum: true,
    closedScalar: true,
    reason: "Line through the origin (0,0). Adding or scaling vectors on this line never leaves the line.",
    renderSvg: () => (
      <>
        <line x1="25" y1="215" x2="215" y2="25" stroke="#EA580C" strokeWidth="3" />
        <line x1="120" y1="120" x2="152" y2="88" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#arrBlue)" />
        <line x1="120" y1="120" x2="184" y2="56" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 3" markerEnd="url(#arrGreen)" />
        <circle cx="120" cy="120" r="4.5" fill="#059669" />
      </>
    ),
  },
  {
    id: "shifted",
    label: "x + y = 2 (C12 1c)",
    formula: "S = \\{(x,y) \\in \\mathbb{R}^2 \\mid x + y = 2\\}",
    hasZero: false,
    closedSum: false,
    closedScalar: false,
    reason: "Does NOT contain (0,0) since 0 + 0 = 0 ≠ 2. Plus (2,0) + (0,2) = (2,2) gives 2 + 2 = 4 ≠ 2.",
    renderSvg: () => (
      <>
        <line x1="56" y1="20" x2="220" y2="184" stroke="#E11D48" strokeWidth="3" />
        <circle cx="184" cy="120" r="4" fill="#2563EB" />
        <circle cx="120" cy="56" r="4" fill="#2563EB" />
        <circle cx="184" cy="56" r="5" fill="#E11D48" />
        <text x="190" y="54" fontSize="11" fill="#BE123C" fontFamily="monospace">u+v ∉ S</text>
        <circle cx="120" cy="120" r="5" fill="none" stroke="#E11D48" strokeWidth="2" />
        <text x="86" y="138" fontSize="11" fill="#BE123C" fontFamily="monospace">0 ∉ S</text>
      </>
    ),
  },
  {
    id: "quadrant",
    label: "x > 0, y > 0 (C16 5d)",
    formula: "S = \\{(x,y) \\in \\mathbb{R}^2 \\mid x > 0,\\; y > 0\\}",
    hasZero: false,
    closedSum: true,
    closedScalar: false,
    reason: "Closed under addition, BUT misses (0,0) and multiplying by α = -1 kicks you into Quadrant III. Watch out: its span is still all of ℝ²!",
    renderSvg: () => (
      <>
        <rect x="120" y="20" width="100" height="100" fill="#FB923C" opacity="0.22" />
        <line x1="120" y1="120" x2="168" y2="72" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#arrBlue)" />
        <line x1="120" y1="120" x2="72" y2="168" stroke="#E11D48" strokeWidth="2.5" strokeDasharray="4 3" markerEnd="url(#arrRed)" />
        <text x="44" y="184" fontSize="11" fill="#BE123C" fontFamily="monospace">(-1)u ∉ S</text>
        <circle cx="120" cy="120" r="4.5" fill="none" stroke="#E11D48" strokeWidth="2" />
      </>
    ),
  },
  {
    id: "xaxis",
    label: "y = 0 (C12 2c)",
    formula: "S = \\{(x,y) \\in \\mathbb{R}^2 \\mid y = 0\\}",
    hasZero: true,
    closedSum: true,
    closedScalar: true,
    reason: "The entire X-axis: contains (0,0), sums stay (x₁+x₂, 0) ∈ S, and scalars stay (αx, 0) ∈ S.",
    renderSvg: () => (
      <>
        <line x1="20" y1="120" x2="220" y2="120" stroke="#EA580C" strokeWidth="3.5" />
        <line x1="120" y1="120" x2="180" y2="120" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#arrBlue)" />
        <circle cx="120" cy="120" r="4.5" fill="#059669" />
      </>
    ),
  },
];

export function SubspaceSpanLab() {
  const [presetId, setPresetId] = useState("diag");
  const [alpha, setAlpha] = useState(1.5);
  const [beta, setBeta] = useState(1.0);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const isSubspace = preset.hasZero && preset.closedSum && preset.closedScalar;

  const v1 = { x: 1, y: 1.5 };
  const v2 = { x: 1.5, y: -0.5 };
  const comb = {
    x: Number((alpha * v1.x + beta * v2.x).toFixed(2)),
    y: Number((alpha * v1.y + beta * v2.y).toFixed(2)),
  };

  const scale = 28;
  const cx = 120;
  const cy = 120;
  const toSvg = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

  const pV1 = toSvg(alpha * v1.x, alpha * v1.y);
  const pV2 = toSvg(beta * v2.x, beta * v2.y);
  const pComb = toSvg(comb.x, comb.y);
  const baseV1 = toSvg(v1.x, v1.y);
  const baseV2 = toSvg(v2.x, v2.y);

  return (
    <div className="my-7 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-[#7c7670]">
          Interactive Lab · Day 1
        </span>
        <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-mono text-[11px] text-orange-700">
          Visual ℝ²
        </span>
      </div>

      <Tabs defaultValue="subspace" className="w-full">
        <TabsList className="mb-4 grid w-full grid-cols-2 rounded-xl bg-[#efeeec] p-1">
          <TabsTrigger value="subspace" className="rounded-lg text-[13px] cursor-pointer">
            Subspace Test
          </TabsTrigger>
          <TabsTrigger value="combo" className="rounded-lg text-[13px] cursor-pointer">
            Linear Combination
          </TabsTrigger>
        </TabsList>

        <TabsContent value="subspace" className="mt-0">
          <div className="mb-4 flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetId(p.id)}
                className={`rounded-full px-3 py-1 text-[12.5px] font-medium transition-all cursor-pointer ${
                  p.id === preset.id
                    ? "bg-[#1a1817] text-white"
                    : "border border-[#e5e2de] bg-white text-[#5c5651] hover:border-[#bfb9b2]"
                }`}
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
                <marker id="arrBlue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#2563EB" />
                </marker>
                <marker id="arrGreen" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#059669" />
                </marker>
                <marker id="arrRed" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#E11D48" />
                </marker>
              </defs>
              {[40, 80, 120, 160, 200].map((pos) => (
                <g key={pos}>
                  <line x1={pos} y1="20" x2={pos} y2="220" stroke="#f2f0ed" strokeWidth="1" />
                  <line x1="20" y1={pos} x2="220" y2={pos} stroke="#f2f0ed" strokeWidth="1" />
                </g>
              ))}
              <line x1="20" y1="120" x2="220" y2="120" stroke="#d4d0cb" strokeWidth="1.4" />
              <line x1="120" y1="20" x2="120" y2="220" stroke="#d4d0cb" strokeWidth="1.4" />
              {preset.renderSvg()}
            </svg>

            <div className="space-y-3">
              <div className="rounded-xl border border-[#eceae7] bg-white px-3.5 py-2.5">
                <MathTex tex={preset.formula} />
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[11.5px]">
                <div
                  className={`rounded-xl border px-2 py-2 ${
                    preset.hasZero
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-800"
                  }`}
                >
                  <div>0 ∈ S</div>
                  <div className="mt-0.5 font-semibold">{preset.hasZero ? "✓ Yes" : "✗ No"}</div>
                </div>
                <div
                  className={`rounded-xl border px-2 py-2 ${
                    preset.closedSum
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-800"
                  }`}
                >
                  <div>u + v ∈ S</div>
                  <div className="mt-0.5 font-semibold">{preset.closedSum ? "✓ Yes" : "✗ No"}</div>
                </div>
                <div
                  className={`rounded-xl border px-2 py-2 ${
                    preset.closedScalar
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-800"
                  }`}
                >
                  <div>α·u ∈ S</div>
                  <div className="mt-0.5 font-semibold">{preset.closedScalar ? "✓ Yes" : "✗ No"}</div>
                </div>
              </div>

              <div
                className={`rounded-xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                  isSubspace
                    ? "border border-emerald-200 bg-emerald-50/80 text-emerald-950"
                    : "border border-rose-200 bg-rose-50/80 text-rose-950"
                }`}
              >
                <strong className="font-medium">
                  {isSubspace ? "Valid subspace. " : "NOT a subspace. "}
                </strong>
                {preset.reason}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="combo" className="mt-0">
          <div className="grid items-center gap-4 sm:grid-cols-[240px_1fr]">
            <svg
              viewBox="0 0 240 240"
              className="mx-auto h-[220px] w-[220px] rounded-xl border border-[#eceae7] bg-white"
            >
              <defs>
                <marker id="arrOrg" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#EA580C" />
                </marker>
                <marker id="arrVio" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#7C3AED" />
                </marker>
                <marker id="arrInk" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#1a1817" />
                </marker>
              </defs>
              {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
                const px = cx + k * scale;
                const py = cy - k * scale;
                return (
                  <g key={k}>
                    <line x1={px} y1="12" x2={px} y2="228" stroke={k === 0 ? "#d4d0cb" : "#f3f1ee"} strokeWidth={k === 0 ? 1.4 : 1} />
                    <line x1="12" y1={py} x2="228" y2={py} stroke={k === 0 ? "#d4d0cb" : "#f3f1ee"} strokeWidth={k === 0 ? 1.4 : 1} />
                  </g>
                );
              })}

              <polygon
                points={`${cx},${cy} ${pV1.x},${pV1.y} ${pComb.x},${pComb.y} ${pV2.x},${pV2.y}`}
                fill="#FB923C"
                opacity="0.12"
              />
              <line x1={cx} y1={cy} x2={baseV1.x} y2={baseV1.y} stroke="#FDBA74" strokeWidth="2" strokeDasharray="3 3" />
              <line x1={cx} y1={cy} x2={baseV2.x} y2={baseV2.y} stroke="#C4B5FD" strokeWidth="2" strokeDasharray="3 3" />
              <line x1={cx} y1={cy} x2={pV1.x} y2={pV1.y} stroke="#EA580C" strokeWidth="2.4" markerEnd="url(#arrOrg)" />
              <line x1={cx} y1={cy} x2={pV2.x} y2={pV2.y} stroke="#7C3AED" strokeWidth="2.4" markerEnd="url(#arrVio)" />
              <line x1={cx} y1={cy} x2={pComb.x} y2={pComb.y} stroke="#1a1817" strokeWidth="2.8" markerEnd="url(#arrInk)" />
              <circle cx={pComb.x} cy={pComb.y} r="3.5" fill="#1a1817" />
            </svg>

            <div className="space-y-4">
              <div className="rounded-xl border border-[#eceae7] bg-white px-3.5 py-2.5 text-[14px]">
                <MathTex
                  tex={`u = ${alpha.toFixed(1)}\\,\\mathbf{v}_1 + ${beta.toFixed(1)}\\,\\mathbf{v}_2 = (${comb.x},\\; ${comb.y})`}
                />
              </div>

              <div className="space-y-3">
                <div>
                  <div className="mb-1.5 flex justify-between font-mono text-[12px]">
                    <span className="text-orange-700">α (scales v₁ = (1, 1.5))</span>
                    <span className="font-semibold text-[#1a1817]">{alpha.toFixed(1)}</span>
                  </div>
                  <Slider
                    value={[alpha]}
                    min={-2}
                    max={2}
                    step={0.1}
                    onValueChange={(v) => setAlpha(Array.isArray(v) ? v[0] : v)}
                  />
                </div>
                <div>
                  <div className="mb-1.5 flex justify-between font-mono text-[12px]">
                    <span className="text-violet-700">β (scales v₂ = (1.5, -0.5))</span>
                    <span className="font-semibold text-[#1a1817]">{beta.toFixed(1)}</span>
                  </div>
                  <Slider
                    value={[beta]}
                    min={-2}
                    max={2}
                    step={0.1}
                    onValueChange={(v) => setBeta(Array.isArray(v) ? v[0] : v)}
                  />
                </div>
              </div>

              <p className="text-[13px] leading-relaxed text-[#6b655f]">
                Every point reachable by sliding <MathTex tex="\alpha" /> and{" "}
                <MathTex tex="\beta" /> belongs to the{" "}
                <Term es="subespacio generado">span</Term>{" "}
                <MathTex tex="\operatorname{span}\{v_1, v_2\}" />.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
