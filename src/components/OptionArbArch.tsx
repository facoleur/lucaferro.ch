"use client";
import { useTheme } from "next-themes";
import { useEffect, useId, useState } from "react";

const LIGHT = {
  nodeBg: "#ffffff",
  nodeBorder: "#e2e8f0",  // slate-200
  text: "#334155",        // slate-700
  sub: "#94a3b8",         // slate-400
  edge: "#cbd5e1",        // slate-300
  edgeLabel: "#94a3b8",   // slate-400
  dashed: "#cbd5e1",      // slate-300
};

const DARK = {
  nodeBg: "#111827",      // gray-900
  nodeBorder: "#1e293b",  // slate-800
  text: "#e2e8f0",        // slate-200
  sub: "#64748b",         // slate-500
  edge: "#334155",        // slate-700
  edgeLabel: "#475569",   // slate-600
  dashed: "#334155",      // slate-700
};

export default function OptionArbArch() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const uid = useId().replace(/:/g, "");

  useEffect(() => setMounted(true), []);

  const c = mounted && resolvedTheme === "dark" ? DARK : LIGHT;
  const arrId = `a${uid}`;
  const dshId = `d${uid}`;

  const node = { rx: 5, fill: c.nodeBg, stroke: c.nodeBorder, strokeWidth: 1 } as const;

  return (
    <div className="my-7 overflow-x-auto">
      <svg
        viewBox="0 0 690 192"
        className="mx-auto block w-full max-w-3xl"
        aria-label="Option arbitrage architecture"
        style={{ fontFamily: "inherit" }}
      >
        <defs>
          <marker id={arrId} markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
            <polygon points="0 0, 7 2.5, 0 5" fill={c.edge} />
          </marker>
          <marker id={dshId} markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
            <polygon points="0 0, 7 2.5, 0 5" fill={c.dashed} />
          </marker>
        </defs>

        {/* ── Row 1: Exchanges ── */}
        <rect x={10} y={17} width={116} height={46} {...node} />
        <text x={68} y={35} textAnchor="middle" dominantBaseline="middle" fontSize={13} fontWeight={500} fill={c.text} style={{ fontFamily: "inherit" }}>Exchanges</text>
        <text x={68} y={52} textAnchor="middle" dominantBaseline="middle" fontSize={10.5} fill={c.sub} style={{ fontFamily: "inherit" }}>Deribit · Derive</text>

        {/* ── Row 1: WsManager ── */}
        <rect x={186} y={25} width={92} height={30} {...node} />
        <text x={232} y={40} textAnchor="middle" dominantBaseline="middle" fontSize={13} fill={c.text} style={{ fontFamily: "inherit" }}>WsManager</text>

        {/* ── Row 1: BookCache ── */}
        <rect x={328} y={25} width={92} height={30} {...node} />
        <text x={374} y={40} textAnchor="middle" dominantBaseline="middle" fontSize={13} fill={c.text} style={{ fontFamily: "inherit" }}>BookCache</text>

        {/* ── Row 1: Screener ── */}
        <rect x={470} y={25} width={84} height={30} {...node} />
        <text x={512} y={40} textAnchor="middle" dominantBaseline="middle" fontSize={13} fill={c.text} style={{ fontFamily: "inherit" }}>Screener</text>

        {/* ── Row 1: DB ── */}
        <rect x={604} y={25} width={76} height={30} {...node} />
        <text x={642} y={40} textAnchor="middle" dominantBaseline="middle" fontSize={13} fill={c.text} style={{ fontFamily: "inherit" }}>DB</text>

        {/* ── Row 1 edges ── */}
        {/* Exchanges → WsManager */}
        <line x1={126} y1={40} x2={186} y2={40} stroke={c.edge} strokeWidth={1.5} markerEnd={`url(#${arrId})`} />
        <text x={154} y={13} textAnchor="middle" dominantBaseline="middle" fontSize={10} fill={c.edgeLabel} style={{ fontFamily: "inherit" }}>WebSocket</text>

        {/* WsManager → BookCache */}
        <line x1={278} y1={40} x2={328} y2={40} stroke={c.edge} strokeWidth={1.5} markerEnd={`url(#${arrId})`} />

        {/* BookCache → Screener */}
        <line x1={420} y1={40} x2={470} y2={40} stroke={c.edge} strokeWidth={1.5} markerEnd={`url(#${arrId})`} />
        <text x={445} y={13} textAnchor="middle" dominantBaseline="middle" fontSize={10} fill={c.edgeLabel} style={{ fontFamily: "inherit" }}>500ms</text>

        {/* Screener → DB */}
        <line x1={554} y1={40} x2={604} y2={40} stroke={c.edge} strokeWidth={1.5} markerEnd={`url(#${arrId})`} />

        {/* ── DB → Executor (down) ── */}
        <line x1={642} y1={55} x2={642} y2={100} stroke={c.edge} strokeWidth={1.5} markerEnd={`url(#${arrId})`} />
        <text x={655} y={78} textAnchor="start" dominantBaseline="middle" fontSize={10} fill={c.edgeLabel} style={{ fontFamily: "inherit" }}>200ms</text>

        {/* ── Executor ── */}
        <rect x={430} y={100} width={250} height={52} {...node} />
        <text x={555} y={118} textAnchor="middle" dominantBaseline="middle" fontSize={13} fontWeight={500} fill={c.text} style={{ fontFamily: "inherit" }}>Executor</text>
        <text x={555} y={136} textAnchor="middle" dominantBaseline="middle" fontSize={10.5} fill={c.sub} style={{ fontFamily: "inherit" }}>L2 refetch · re-verify APR · 2× IOC</text>

        {/* ── REST dashed path: Executor → Exchanges ── */}
        <path
          d="M 555,152 L 555,172 L 68,172 L 68,63"
          stroke={c.dashed}
          strokeWidth={1.5}
          strokeDasharray="5 3"
          fill="none"
          markerEnd={`url(#${dshId})`}
        />
        <text x={306} y={184} textAnchor="middle" dominantBaseline="middle" fontSize={10} fill={c.edgeLabel} style={{ fontFamily: "inherit" }}>REST · L2 refetch · order placement</text>
      </svg>
    </div>
  );
}
