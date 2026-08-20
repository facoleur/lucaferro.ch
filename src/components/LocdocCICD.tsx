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
  groupBg: "#f8fafc",
  groupBorder: "#e2e8f0",
  groupLabel: "#94a3b8",
  accent: "#f1f5f9",
  accentBorder: "#cbd5e1",
};
const DARK = {
  nodeBg: "#111827",
  nodeBorder: "#1e293b",
  text: "#e2e8f0",
  sub: "#64748b",
  edge: "#334155",
  edgeLabel: "#475569",
  groupBg: "#0f172a",
  groupBorder: "#1e293b",
  groupLabel: "#475569",
  accent: "#0f172a",
  accentBorder: "#1e293b",
};

type C = typeof LIGHT;

function Box({ x, y, w, h, label, sub, c }: { x: number; y: number; w: number; h: number; label: string; sub?: string; c: C }) {
  const cx = x + w / 2;
  const cy = sub ? y + h / 2 - 8 : y + h / 2;
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={5} fill={c.nodeBg} stroke={c.nodeBorder} strokeWidth={1} />
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize={12} fill={c.text} style={{ fontFamily: "inherit" }}>{label}</text>
      {sub && <text x={cx} y={cy + 16} textAnchor="middle" dominantBaseline="middle" fontSize={9.5} fill={c.sub} style={{ fontFamily: "inherit" }}>{sub}</text>}
    </>
  );
}

function Label({ x, y, text, c }: { x: number; y: number; text: string; c: C }) {
  return <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize={9.5} fill={c.edgeLabel} style={{ fontFamily: "inherit" }}>{text}</text>;
}

export default function LocdocCICD() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const uid = useId().replace(/:/g, "");
  useEffect(() => setMounted(true), []);

  const c = mounted && resolvedTheme === "dark" ? DARK : LIGHT;
  const arrId = `ci${uid}`;

  const arr = { stroke: c.edge, strokeWidth: 1.5, markerEnd: `url(#${arrId})` } as const;

  // Layout constants
  const GX = 10;       // group x start
  const GW = 700;      // total width

  // PR pipeline group: y=8, h=148
  // Release pipeline group: y=172, h=196

  // PR row 1: trigger + parallel jobs at y=30
  // PR row 2: contracts at y=90

  const prGY = 8;
  const prGH = 152;

  const relGY = 172;
  const relGH = 186;

  return (
    <div className="my-7 overflow-x-auto">
      <svg
        viewBox="0 0 720 368"
        className="mx-auto block w-full max-w-3xl"
        aria-label="CI/CD pipeline"
        style={{ fontFamily: "inherit" }}
      >
        <defs>
          <marker id={arrId} markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
            <polygon points="0 0, 7 2.5, 0 5" fill={c.edge} />
          </marker>
        </defs>

        {/* ══════════════════ PR PIPELINE ══════════════════ */}
        <rect x={GX} y={prGY} width={GW} height={prGH} rx={7} fill={c.groupBg} stroke={c.groupBorder} strokeWidth={1} />
        <text x={GX + 12} y={prGY + 14} dominantBaseline="middle" fontSize={10} fill={c.groupLabel} fontWeight={500} style={{ fontFamily: "inherit" }}>PR pipeline</text>

        {/* git push trigger */}
        <Box x={22} y={28} w={80} h={28} label="git push" c={c} />

        {/* path detection */}
        <Box x={140} y={28} w={110} h={28} label="path detection" sub="frontend/** · backend/**" c={c} />
        <line x1={102} y1={42} x2={140} y2={42} {...arr} />

        {/* three parallel jobs */}
        {/* backend job */}
        <Box x={292} y={18} w={118} h={44} label="backend" sub="ruff · pytest / SQLite" c={c} />
        {/* frontend job */}
        <Box x={292} y={72} w={118} h={44} label="frontend" sub="tsc · lint · vitest · build" c={c} />
        {/* contracts job */}
        <Box x={292} y={126} w={118} h={26} label="contracts" sub="generate-api-types · git diff" c={c} />

        {/* path detection → 3 jobs */}
        <line x1={250} y1={42} x2={292} y2={40} {...arr} />
        <line x1={250} y1={42} x2={292} y2={94} {...arr} />
        <line x1={250} y1={42} x2={292} y2={139} {...arr} />

        {/* ── merge gate ── */}
        <Box x={454} y={72} w={90} h={28} label="merge gate" c={c} />
        <line x1={410} y1={40} x2={454} y2={86} {...arr} />
        <line x1={410} y1={94} x2={454} y2={86} {...arr} />
        <line x1={410} y1={139} x2={454} y2={86} {...arr} />

        {/* ══════════════════ RELEASE PIPELINE ══════════════════ */}
        <rect x={GX} y={relGY} width={GW} height={relGH} rx={7} fill={c.groupBg} stroke={c.groupBorder} strokeWidth={1} />
        <text x={GX + 12} y={relGY + 14} dominantBaseline="middle" fontSize={10} fill={c.groupLabel} fontWeight={500} style={{ fontFamily: "inherit" }}>Release pipeline  ·  v*.*.* tag</text>

        {/* Full CI re-run */}
        <Box x={22} y={relGY + 24} w={80} h={28} label="full CI" c={c} />

        {/* Parallel Docker builds */}
        <Box x={148} y={relGY + 14} w={104} h={22} label="backend image" c={c} />
        <Box x={148} y={relGY + 42} w={104} h={22} label="frontend image" sub="env baked in" c={c} />
        <line x1={102} y1={relGY + 38} x2={148} y2={relGY + 25} {...arr} />
        <line x1={102} y1={relGY + 38} x2={148} y2={relGY + 53} {...arr} />
        <Label x={124} y={relGY + 25} text="push GHCR" c={c} />

        {/* Manual approval */}
        <Box x={298} y={relGY + 24} w={108} h={28} label="manual approval" sub="GitHub: production env" c={c} />
        <line x1={252} y1={relGY + 25} x2={298} y2={relGY + 38} {...arr} />
        <line x1={252} y1={relGY + 53} x2={298} y2={relGY + 38} {...arr} />

        {/* SSH deploy steps */}
        <Box x={454} y={relGY + 14} w={108} h={26} label="write .env" sub="from GitHub secrets" c={c} />
        <Box x={454} y={relGY + 48} w={108} h={26} label="pull + pg_isready" sub="wait for DB" c={c} />
        <Box x={454} y={relGY + 82} w={108} h={26} label="alembic upgrade" c={c} />
        <Box x={454} y={relGY + 116} w={108} h={26} label="restart services" sub="--no-deps · prune images" c={c} />
        <line x1={406} y1={relGY + 38} x2={454} y2={relGY + 27} {...arr} />
        <line x1={562} y1={relGY + 40} x2={562} y2={relGY + 48} {...arr} />
        <line x1={562} y1={relGY + 74} x2={562} y2={relGY + 82} {...arr} />
        <line x1={562} y1={relGY + 108} x2={562} y2={relGY + 116} {...arr} />

        {/* Smoke test + release */}
        <Box x={614} y={relGY + 24} w={90} h={22} label="smoke test" sub="/health" c={c} />
        <Box x={614} y={relGY + 58} w={90} h={22} label="GH release" sub="auto notes" c={c} />
        <line x1={562} y1={relGY + 129} x2={659} y2={relGY + 35} {...arr} />
        <line x1={659} y1={relGY + 46} x2={659} y2={relGY + 58} {...arr} />
      </svg>
    </div>
  );
}
