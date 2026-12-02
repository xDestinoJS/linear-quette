"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MathTex } from "@/components/Math";

interface MapCase {
  id: string;
  label: string;
  dimKer: number;
  dimIm: number;
  kerDesc: string;
  imDesc: string;
  injective: boolean;
  surjective: boolean;
  invertible: boolean;
}

const CASES: MapCase[] = [
  {
    id: "rank2",
    label: "T(x,y) = (y, x) · Rank 2",
    dimKer: 0,
    dimIm: 2,
    kerDesc: "ker(T) = {(0, 0)} (only the origin maps to zero)",
    imDesc: "Im(T) = ℝ² (every point in the codomain is reachable)",
    injective: true,
    surjective: true,
    invertible: true,
  },
  {
    id: "rank1",
    label: "T(x,y) = (x, x) · Rank 1",
    dimKer: 1,
    dimIm: 1,
    kerDesc: "ker(T) = {(0, y)} = span{(0, 1)} (the entire Y-axis dies at 0)",
    imDesc: "Im(T) = {(x, x)} = span{(1, 1)} (the diagonal line)",
    injective: false,
    surjective: false,
    invertible: false,
  },
  {
    id: "rank0",
    label: "T(x,y) = (0, 0) · Rank 0",
    dimKer: 2,
    dimIm: 0,
    kerDesc: "ker(T) = ℝ² (every single vector collapses to zero)",
    imDesc: "Im(T) = {(0, 0)} (only the origin)",
    injective: false,
    surjective: false,
    invertible: false,
  },
];

const DAC_STEPS = [
  {
    step: 1,
    title: "1st: C acts (rightmost)",
    desc: "Translates input coordinates from the new basis B'_V into the old basis B_V (where we already know A).",
  },
  {
    step: 2,
    title: "2nd: A acts (middle)",
    desc: "Applies the linear map using the known matrix A: sends B_V coordinates in the domain to B_W coordinates in the codomain.",
  },
  {
    step: 3,
    title: "3rd: D acts (leftmost)",
    desc: "Translates output coordinates from the old basis B_W into the new basis B'_W. Matrix composition multiplies right-to-left: A' = D·A·C.",
  },
];

export function KernelImageLab() {
  const [caseId, setCaseId] = useState("rank1");
  const [dacStep, setDacStep] = useState(1);

  const cur = CASES.find((c) => c.id === caseId) ?? CASES[1];

  return (
    <div className="my-7 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-[#7c7670]">
          Interactive Lab · Day 5
        </span>
        <span className="rounded-full bg-violet-50 px-2.5 py-0.5 font-mono text-[11px] text-violet-700">
          C21 · C22
        </span>
      </div>

      <Tabs defaultValue="kerim" className="w-full">
        <TabsList className="mb-4 grid w-full grid-cols-2 rounded-xl bg-[#efeeec] p-1">
          <TabsTrigger value="kerim" className="rounded-lg text-[13px] cursor-pointer">
            Kernel & Image (TL #12)
          </TabsTrigger>
          <TabsTrigger value="dac" className="rounded-lg text-[13px] cursor-pointer">
            Diagram A&apos; = D · A · C
          </TabsTrigger>
        </TabsList>

        <TabsContent value="kerim" className="mt-0">
          <div className="mb-4 flex flex-wrap gap-1.5">
            {CASES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCaseId(c.id)}
                className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  c.id === cur.id
                    ? "bg-[#1a1817] text-white"
                    : "border border-[#e5e2de] bg-white text-[#544f4b] hover:border-[#bfb9b2]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#eceae7] bg-white p-3 text-center">
              <div className="mb-1 font-mono text-[11px] text-rose-700">
                Domain V = ℝ² · ker(T) in red
              </div>
              <svg viewBox="0 0 160 140" className="mx-auto h-[130px] w-full max-w-[160px]">
                <line x1="16" y1="70" x2="144" y2="70" stroke="#e5e2de" strokeWidth="1.2" />
                <line x1="80" y1="12" x2="80" y2="128" stroke="#e5e2de" strokeWidth="1.2" />
                {cur.dimKer === 2 && (
                  <rect x="16" y="12" width="128" height="116" rx="8" fill="#FB7185" opacity="0.22" />
                )}
                {cur.dimKer === 1 && (
                  <line x1="80" y1="14" x2="80" y2="126" stroke="#E11D48" strokeWidth="3.5" />
                )}
                <circle cx="80" cy="70" r={cur.dimKer === 0 ? 5.5 : 4} fill="#E11D48" />
              </svg>
              <div className="mt-1 font-mono text-[12px] font-semibold text-[#1a1817]">
                dim(ker T) = {cur.dimKer}
              </div>
            </div>

            <div className="rounded-xl border border-[#eceae7] bg-white p-3 text-center">
              <div className="mb-1 font-mono text-[11px] text-emerald-700">
                Codomain W = ℝ² · Im(T) in green
              </div>
              <svg viewBox="0 0 160 140" className="mx-auto h-[130px] w-full max-w-[160px]">
                <line x1="16" y1="70" x2="144" y2="70" stroke="#e5e2de" strokeWidth="1.2" />
                <line x1="80" y1="12" x2="80" y2="128" stroke="#e5e2de" strokeWidth="1.2" />
                {cur.dimIm === 2 && (
                  <rect x="16" y="12" width="128" height="116" rx="8" fill="#34D399" opacity="0.22" />
                )}
                {cur.dimIm === 1 && (
                  <line x1="22" y1="128" x2="138" y2="12" stroke="#059669" strokeWidth="3.5" />
                )}
                <circle cx="80" cy="70" r={cur.dimIm === 0 ? 5.5 : 4} fill="#059669" />
              </svg>
              <div className="mt-1 font-mono text-[12px] font-semibold text-[#1a1817]">
                dim(Im T) = {cur.dimIm}
              </div>
            </div>
          </div>

          <div className="mt-3 space-y-2.5 rounded-xl border border-[#eceae7] bg-white p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <MathTex
                tex={`\\dim(\\mathbb{R}^2) = 2 = \\underbrace{${cur.dimKer}}_{\\dim\\ker T} + \\underbrace{${cur.dimIm}}_{\\dim\\operatorname{Im} T}`}
              />
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                <span className={`rounded-full px-2.5 py-0.5 ${cur.injective ? "bg-emerald-100 text-emerald-800" : "bg-[#f2f0ed] text-[#8a847e]"}`}>
                  Injective: {cur.injective ? "Yes" : "No"}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 ${cur.surjective ? "bg-emerald-100 text-emerald-800" : "bg-[#f2f0ed] text-[#8a847e]"}`}>
                  Surjective: {cur.surjective ? "Yes" : "No"}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 ${cur.invertible ? "bg-violet-100 text-violet-800" : "bg-rose-100 text-rose-800"}`}>
                  Invertible: {cur.invertible ? "Yes" : "No"}
                </span>
              </div>
            </div>
            <div className="space-y-1 text-[13px] text-[#5c5651]">
              <div>• {cur.kerDesc}</div>
              <div>• {cur.imDesc}</div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="dac" className="mt-0">
          <div className="rounded-xl border border-[#eceae7] bg-white p-4">
            <svg viewBox="0 0 420 185" className="mx-auto w-full max-w-[420px]">
              <defs>
                <marker id="dacArr" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#1a1817" />
                </marker>
                <marker id="dacHi" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#7C3AED" />
                </marker>
              </defs>

              <rect x="44" y="20" width="90" height="40" rx="12" fill={dacStep === 1 || dacStep === 2 ? "#F5F3FF" : "#FAF9F8"} stroke={dacStep === 1 || dacStep === 2 ? "#7C3AED" : "#DCD8D3"} strokeWidth="1.6" />
              <text x="89" y="45" textAnchor="middle" fontSize="14" fontWeight="600" fill="#1a1817">B_V (old)</text>

              <rect x="286" y="20" width="90" height="40" rx="12" fill={dacStep === 2 || dacStep === 3 ? "#F5F3FF" : "#FAF9F8"} stroke={dacStep === 2 || dacStep === 3 ? "#7C3AED" : "#DCD8D3"} strokeWidth="1.6" />
              <text x="331" y="45" textAnchor="middle" fontSize="14" fontWeight="600" fill="#1a1817">B_W (old)</text>

              <rect x="44" y="126" width="90" height="40" rx="12" fill={dacStep === 1 ? "#F5F3FF" : "#FAF9F8"} stroke={dacStep === 1 ? "#7C3AED" : "#DCD8D3"} strokeWidth="1.6" />
              <text x="89" y="151" textAnchor="middle" fontSize="14" fontWeight="600" fill="#1a1817">B&apos;_V (new)</text>

              <rect x="286" y="126" width="90" height="40" rx="12" fill={dacStep === 3 ? "#F5F3FF" : "#FAF9F8"} stroke={dacStep === 3 ? "#7C3AED" : "#DCD8D3"} strokeWidth="1.6" />
              <text x="331" y="151" textAnchor="middle" fontSize="14" fontWeight="600" fill="#1a1817">B&apos;_W (new)</text>

              <line x1="89" y1="124" x2="89" y2="64" stroke={dacStep === 1 ? "#7C3AED" : "#A8A29E"} strokeWidth={dacStep === 1 ? 3 : 1.8} markerEnd={dacStep === 1 ? "url(#dacHi)" : "url(#dacArr)"} />
              <text x="72" y="98" textAnchor="end" fontSize="13" fontWeight="600" fill={dacStep === 1 ? "#7C3AED" : "#635d58"}>1st C</text>

              <line x1="138" y1="40" x2="280" y2="40" stroke={dacStep === 2 ? "#7C3AED" : "#A8A29E"} strokeWidth={dacStep === 2 ? 3 : 1.8} markerEnd={dacStep === 2 ? "url(#dacHi)" : "url(#dacArr)"} />
              <text x="210" y="30" textAnchor="middle" fontSize="13" fontWeight="600" fill={dacStep === 2 ? "#7C3AED" : "#635d58"}>2nd A</text>

              <line x1="331" y1="62" x2="331" y2="122" stroke={dacStep === 3 ? "#7C3AED" : "#A8A29E"} strokeWidth={dacStep === 3 ? 3 : 1.8} markerEnd={dacStep === 3 ? "url(#dacHi)" : "url(#dacArr)"} />
              <text x="348" y="98" textAnchor="start" fontSize="13" fontWeight="600" fill={dacStep === 3 ? "#7C3AED" : "#635d58"}>3rd D</text>

              <line x1="138" y1="146" x2="280" y2="146" stroke="#1a1817" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#dacArr)" />
              <text x="210" y="168" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1a1817">A&apos; = D · A · C</text>
            </svg>

            <div className="mt-3 flex justify-center gap-2">
              {DAC_STEPS.map((s) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setDacStep(s.step)}
                  className={`rounded-full px-3 py-1 font-mono text-[12px] font-medium transition-colors cursor-pointer ${
                    dacStep === s.step
                      ? "bg-[#7C3AED] text-white"
                      : "bg-[#f4f3f1] text-[#635d58] hover:bg-[#e8e5e1]"
                  }`}
                >
                  Step {s.step}
                </button>
              ))}
            </div>

            {(() => {
              const info = DAC_STEPS[dacStep - 1];
              return (
                <div className="mt-3 rounded-xl bg-[#faf9f8] p-3.5 text-[13.5px] leading-relaxed text-[#544f4b]">
                  <div className="font-medium text-[#1a1817]">{info.title}</div>
                  <p className="mt-1">{info.desc}</p>
                </div>
              );
            })()}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
