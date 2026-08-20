"use client";
import mermaid from "mermaid";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

let counter = 0;

const lightVars = {
  background: "#f1f5f9",        // slate-100
  primaryColor: "#f8fafc",      // slate-50 — node fill
  primaryBorderColor: "#cbd5e1",// slate-300
  primaryTextColor: "#334155",  // slate-700
  secondaryColor: "#e2e8f0",    // slate-200
  tertiaryColor: "#f1f5f9",     // slate-100
  lineColor: "#94a3b8",         // slate-400
  edgeLabelBackground: "#ffffff",
  fontFamily: "inherit",
  fontSize: "12px",
};

const darkVars = {
  background: "#020617",        // slate-950
  primaryColor: "#1e293b",      // slate-800 — node fill
  primaryBorderColor: "#334155",// slate-700
  primaryTextColor: "#e2e8f0",  // slate-200
  secondaryColor: "#0f172a",    // slate-900
  tertiaryColor: "#1e293b",     // slate-800
  lineColor: "#475569",         // slate-600
  edgeLabelBackground: "#0f172a",
  fontFamily: "inherit",
  fontSize: "12px",
};

export default function Mermaid({ chart }: { chart: string }) {
  const { resolvedTheme } = useTheme();
  const id = useRef(`mermaid-${++counter}`);
  const [svg, setSvg] = useState<string>("");

  useEffect(() => {
    const isDark = resolvedTheme === "dark";
    mermaid.initialize({
      startOnLoad: false,
      theme: "base",
      themeVariables: isDark ? darkVars : lightVars,
      flowchart: {
        nodeSpacing: 35,
        rankSpacing: 50,
      },
    });
    mermaid.render(id.current, chart).then(({ svg: rendered }) => {
      setSvg(rendered);
    });
  }, [chart, resolvedTheme]);

  if (!svg) return null;

  return (
    <div
      className="my-7 flex justify-center overflow-x-auto"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
