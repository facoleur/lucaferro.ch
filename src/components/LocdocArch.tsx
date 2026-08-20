"use client";
import { useTheme } from "next-themes";
import { useEffect, useId, useState } from "react";

const LIGHT = {
  nodeBg: "#ffffff",
  nodeBorder: "#e2e8f0",
  text: "#334155",
  sub: "#94a3b8",
  edge: "#cbd5e1",
  edgeLabel: "#94a3b8",
};
const DARK = {
  nodeBg: "#111827",
  nodeBorder: "#1e293b",
  text: "#e2e8f0",
  sub: "#64748b",
  edge: "#334155",
  edgeLabel: "#475569",
};

type Colors = typeof LIGHT;

function Node({
  x, y, w, h, label, sub, c,
}: {
  x: number; y: number; w: number; h: number;
  label: string; sub?: string; c: Colors;
}) {
  const cx = x + w / 2;
  const cy = sub ? y + h / 2 - 8 : y + h / 2;
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={5} fill={c.nodeBg} stroke={c.nodeBorder} strokeWidth={1} />
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize={13} fill={c.text} style={{ fontFamily: "inherit" }}>
        {label}
      </text>
      {sub && (
        <text x={cx} y={cy + 17} textAnchor="middle" dominantBaseline="middle" fontSize={10} fill={c.sub} style={{ fontFamily: "inherit" }}>
          {sub}
        </text>
      )}
    </>
  );
}

export default function LocdocArch() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const uid = useId().replace(/:/g, "");
  useEffect(() => setMounted(true), []);

  const c = mounted && resolvedTheme === "dark" ? DARK : LIGHT;
  const arrId = `la${uid}`;

  const lx = 20;   // left column x
  const lw = 190;  // left column width
  const lcx = lx + lw / 2; // left column center x = 115
  const rx = 260;  // right column x
  const rw = 180;  // right column width

  // Arrow helper
  const Arrow = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c.edge} strokeWidth={1.5} markerEnd={`url(#${arrId})`} />
  );

  return (
    <div className="my-7 overflow-x-auto">
      <svg
        viewBox="0 0 460 306"
        className="mx-auto block w-full max-w-xl"
        aria-label="Locdoc architecture"
        style={{ fontFamily: "inherit" }}
      >
        <defs>
          <marker id={arrId} markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
            <polygon points="0 0, 7 2.5, 0 5" fill={c.edge} />
          </marker>
        </defs>

        {/* ── Browser / SSR ── */}
        <Node x={lx} y={8} w={lw} h={32} label="Browser / SSR" c={c} />

        {/* Browser → routes */}
        <Arrow x1={lcx} y1={40} x2={lcx} y2={70} />
        <text x={lcx} y={55} textAnchor="middle" dominantBaseline="middle" fontSize={9.5} fill={c.edgeLabel} style={{ fontFamily: "inherit" }}>REST + httpOnly cookies</text>

        {/* ── routes ── */}
        <Node x={lx} y={70} w={lw} h={44} label="routes" sub="validate · call service · return" c={c} />

        {/* routes → services */}
        <Arrow x1={lcx} y1={114} x2={lcx} y2={134} />

        {/* ── services ── */}
        <Node x={lx} y={134} w={lw} h={44} label="services" sub="orchestrate · no DB access" c={c} />

        {/* services → repositories */}
        <Arrow x1={lcx} y1={178} x2={lcx} y2={198} />

        {/* ── repositories ── */}
        <Node x={lx} y={198} w={lw} h={44} label="repositories" sub="DB reads/writes · ownership checks" c={c} />

        {/* repositories → Postgres */}
        <Arrow x1={lcx} y1={242} x2={lcx} y2={262} />

        {/* ── Postgres ── */}
        <Node x={lx} y={262} w={lw} h={32} label="Postgres" c={c} />

        {/* ── routes → BackgroundTask (horizontal) ── */}
        <Arrow x1={lx + lw} y1={92} x2={rx} y2={92} />
        <text x={(lx + lw + rx) / 2} y={81} textAnchor="middle" dominantBaseline="middle" fontSize={9.5} fill={c.edgeLabel} style={{ fontFamily: "inherit" }}>spawns</text>

        {/* ── BackgroundTask ── */}
        <Node x={rx} y={77} w={rw} h={30} label="BackgroundTask" c={c} />

        {/* BackgroundTask → extractor */}
        <Arrow x1={rx + rw / 2} y1={107} x2={rx + rw / 2} y2={134} />

        {/* ── extractor.py ── */}
        <Node x={rx} y={134} w={rw} h={44} label="extractor.py" sub="Claude vision · pure I/O" c={c} />

        {/* extractor → scorer */}
        <Arrow x1={rx + rw / 2} y1={178} x2={rx + rw / 2} y2={198} />

        {/* ── scorer.py ── */}
        <Node x={rx} y={198} w={rw} h={44} label="scorer.py" sub="pure function · no I/O" c={c} />
      </svg>
    </div>
  );
}
