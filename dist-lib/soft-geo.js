import { jsx as e, jsxs as l, Fragment as x } from "react/jsx-runtime";
import G, { createContext as T, useEffect as y, useContext as I, useState as f, useRef as P, useId as V } from "react";
const ie = [
  {
    group: "Surfaces & Borders",
    items: [
      { name: "bg/canvas", cssVar: "--sg-bg-canvas", value: "#F3F6FB" },
      { name: "bg/surface", cssVar: "--sg-bg-surface", value: "#FFFFFF" },
      { name: "bg/subtle", cssVar: "--sg-bg-surface-subtle", value: "#F8FAFC" },
      { name: "bg/navy", cssVar: "--sg-bg-navy", value: "#151D2E", darkText: !0 },
      { name: "bg/navy-elevated", cssVar: "--sg-bg-navy-elevated", value: "#1E293B", darkText: !0 },
      { name: "border/subtle", cssVar: "--sg-border-subtle", value: "#E2E8F0" }
    ]
  },
  {
    group: "Brand & Semantic Accents",
    items: [
      { name: "accent/azure", cssVar: "--sg-accent-azure", value: "#3B5BFF", darkText: !0 },
      { name: "accent/indigo", cssVar: "--sg-accent-indigo", value: "#6E82FF", darkText: !0 },
      { name: "accent/mint", cssVar: "--sg-accent-mint", value: "#2DD4BF" },
      { name: "accent/coral", cssVar: "--sg-accent-coral", value: "#FB7185", darkText: !0 },
      { name: "accent/amber", cssVar: "--sg-accent-amber", value: "#FBBF24" },
      { name: "tint/azure", cssVar: "--sg-tint-azure", value: "#EAEFFF" }
    ]
  }
], ce = [
  { token: "--sg-radius-sm", px: "12px", role: "Inputs / Inner Tiles" },
  { token: "--sg-radius-md", px: "16px", role: "Toasts / Sub-cards" },
  { token: "--sg-radius-lg", px: "24px", role: "Compact Bento / Popovers" },
  { token: "--sg-radius-xl", px: "28px", role: "Primary Bento Cards" },
  { token: "--sg-radius-2xl", px: "32px", role: "Board / Shell Containers" },
  { token: "--sg-radius-pill", px: "999px", role: "Buttons / Pills / Chips" }
], _ = {
  fileKey: "1Pszy0Kk7LFn0vNYvS0G2Y",
  fileUrl: "https://www.figma.com/design/1Pszy0Kk7LFn0vNYvS0G2Y"
}, R = [
  {
    id: "focus",
    name: "Focus Studio",
    tagline: "柔霧雲白 × 深海夜藍",
    scenario: "桌面工具 · 專注控制台 · 儀表板",
    defaultMotion: "elastic",
    previewColors: ["#F3F6FB", "#151D2E", "#3B5BFF"],
    importPath: "soft-geo/packs/focus.css"
  },
  {
    id: "creative",
    name: "Creative Brand",
    tagline: "奶油暖白 × 珊瑚莓紫",
    scenario: "品牌官網 · 創意工作室 · Landing Page",
    defaultMotion: "playful",
    previewColors: ["#FFFBF4", "#22163B", "#FF5D73"],
    importPath: "soft-geo/packs/creative.css"
  },
  {
    id: "night-ops",
    name: "Night Ops",
    tagline: "深墨暗夜 × 霓虹青靛",
    scenario: "AI 平台 · 數據監控 · 夜間開發者控制台",
    defaultMotion: "elastic",
    previewColors: ["#0B101B", "#131B2E", "#818CF8"],
    importPath: "soft-geo/packs/night-ops.css"
  },
  {
    id: "wellness",
    name: "Wellness",
    tagline: "鼠尾草綠 × 森林深墨",
    scenario: "健康紀錄 · 生活筆記 · 語言與教育應用",
    defaultMotion: "calm",
    previewColors: ["#F2F7F4", "#16302B", "#10B981"],
    importPath: "soft-geo/packs/wellness.css"
  },
  {
    id: "editorial",
    name: "Editorial Ink",
    tagline: "純淨冷白 × 曜石極簡",
    scenario: "技術文件 · 企業 SaaS 後台 · B2B 報表",
    defaultMotion: "calm",
    previewColors: ["#F8FAFC", "#0F172A", "#2563EB"],
    importPath: "soft-geo/packs/editorial.css"
  }
], $ = [
  { id: "elastic", label: "果凍 Elastic", desc: "Q 彈過衝曲線與溫和律動" },
  { id: "calm", label: "靜謐 Calm", desc: "低幅度慢呼吸，久看不累眼" },
  { id: "playful", label: "玩味 Playful", desc: "高振幅跳躍、星徽旋轉與掃光" },
  { id: "off", label: "靜態 Off", desc: "關閉主動位移與循環動畫" }
], E = T({
  edition: "focus",
  motion: "elastic"
}), de = ({
  edition: t = "focus",
  motion: r = "elastic",
  applyToRoot: a = !0,
  children: s
}) => (y(() => {
  !a || typeof document > "u" || (document.documentElement.setAttribute("data-sg-edition", t), document.documentElement.setAttribute("data-sg-motion", r));
}, [t, r, a]), /* @__PURE__ */ e(E.Provider, { value: { edition: t, motion: r }, children: /* @__PURE__ */ e("div", { "data-sg-edition": t, "data-sg-motion": r, className: "contents", children: s }) }));
function ge() {
  return I(E);
}
function c(...t) {
  return t.filter(Boolean).join(" ");
}
const D = {
  azure: "#3B5BFF",
  navy: "#151D2E",
  mint: "#2DD4BF",
  coral: "#FB7185",
  amber: "#FBBF24",
  indigo: "#6E82FF"
}, Z = {
  circle: "azure",
  squircle: "navy",
  hex: "mint",
  diamond: "coral",
  star: "amber",
  leaf: "indigo"
}, L = ({
  shape: t = "circle",
  tone: r,
  size: a = 76,
  className: s,
  children: n,
  ...o
}) => {
  const i = D[r ?? Z[t]];
  return /* @__PURE__ */ l(
    "div",
    {
      className: c(
        "inline-flex items-center justify-center select-none shrink-0 sg-anim-press",
        t === "star" && "sg-anim-star",
        s
      ),
      style: { width: a, height: a },
      ...o,
      children: [
        /* @__PURE__ */ l("svg", { width: a, height: a, viewBox: "0 0 84 84", fill: "none", "aria-hidden": "true", children: [
          t === "circle" && /* @__PURE__ */ l(x, { children: [
            /* @__PURE__ */ e("circle", { cx: "42", cy: "42", r: "38", fill: i }),
            /* @__PURE__ */ e("circle", { cx: "42", cy: "42", r: "14", fill: "#FFFFFF", fillOpacity: "0.25" })
          ] }),
          t === "squircle" && /* @__PURE__ */ l(x, { children: [
            /* @__PURE__ */ e("rect", { x: "4", y: "4", width: "76", height: "76", rx: "24", fill: i }),
            /* @__PURE__ */ e("rect", { x: "27", y: "27", width: "30", height: "30", rx: "10", fill: "#FFFFFF", fillOpacity: "0.22" })
          ] }),
          t === "hex" && /* @__PURE__ */ l(x, { children: [
            /* @__PURE__ */ e(
              "path",
              {
                d: "M36 5.5C39.7 3.4 44.3 3.4 48 5.5L73.5 20.2C77.2 22.3 79.5 26.3 79.5 30.6V53.4C79.5 57.7 77.2 61.7 73.5 63.8L48 78.5C44.3 80.6 39.7 80.6 36 78.5L10.5 63.8C6.8 61.7 4.5 57.7 4.5 53.4V30.6C4.5 26.3 6.8 22.3 10.5 20.2L36 5.5Z",
                fill: i
              }
            ),
            /* @__PURE__ */ e("polygon", { points: "42,27 55,34.5 55,49.5 42,57 29,49.5 29,34.5", fill: "#FFFFFF", fillOpacity: "0.26" })
          ] }),
          t === "diamond" && /* @__PURE__ */ l(x, { children: [
            /* @__PURE__ */ e(
              "rect",
              {
                x: "16",
                y: "16",
                width: "52",
                height: "52",
                rx: "14",
                transform: "rotate(45 42 42)",
                fill: i
              }
            ),
            /* @__PURE__ */ e("circle", { cx: "42", cy: "42", r: "11", fill: "#FFFFFF", fillOpacity: "0.3" })
          ] }),
          t === "star" && /* @__PURE__ */ l(x, { children: [
            /* @__PURE__ */ e(
              "path",
              {
                d: "M42 4C46 22 62 38 80 42C62 46 46 62 42 80C38 62 22 46 4 42C22 38 38 22 42 4Z",
                fill: i,
                stroke: i,
                strokeWidth: "4",
                strokeLinejoin: "round"
              }
            ),
            /* @__PURE__ */ e("circle", { cx: "42", cy: "42", r: "10", fill: "#FFFFFF", fillOpacity: "0.34" })
          ] }),
          t === "leaf" && /* @__PURE__ */ l(x, { children: [
            /* @__PURE__ */ e(
              "path",
              {
                d: "M42 4H68C74.6 4 80 9.4 80 16V42C80 63 63 80 42 80H16C9.4 80 4 74.6 4 68V42C4 21 21 4 42 4Z",
                fill: i
              }
            ),
            /* @__PURE__ */ e("circle", { cx: "42", cy: "42", r: "12", fill: "#FFFFFF", fillOpacity: "0.28" })
          ] })
        ] }),
        n
      ]
    }
  );
}, ue = ({
  variant: t = "ticket",
  badge: r,
  className: a,
  children: s,
  ...n
}) => t === "ticket" ? /* @__PURE__ */ l(
  "div",
  {
    className: c(
      "relative rounded-[24px] bg-[var(--sg-bg-navy)] text-white p-5 shadow-[var(--sg-shadow-navy)] overflow-hidden sg-anim-card",
      a
    ),
    ...n,
    children: [
      /* @__PURE__ */ e(
        "span",
        {
          "aria-hidden": "true",
          className: "pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent sg-anim-shimmer"
        }
      ),
      /* @__PURE__ */ e("span", { className: "absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[var(--sg-bg-canvas)]" }),
      /* @__PURE__ */ e("span", { className: "absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[var(--sg-bg-canvas)]" }),
      /* @__PURE__ */ l("div", { className: "border-b border-dashed border-white/20 pb-3 mb-3 flex items-center justify-between", children: [
        /* @__PURE__ */ e("span", { className: "w-7 h-7 rounded-[10px] bg-[var(--sg-accent-mint)] inline-block" }),
        r && /* @__PURE__ */ e("span", { className: "text-xs font-bold tracking-wide text-slate-300", children: r })
      ] }),
      s
    ]
  }
) : t === "arch" ? /* @__PURE__ */ l(
  "div",
  {
    className: c(
      "sg-arch bg-[var(--sg-accent-azure)] text-white p-6 pt-8 shadow-[var(--sg-shadow-navy)] flex flex-col items-center text-center sg-anim-card",
      a
    ),
    ...n,
    children: [
      /* @__PURE__ */ e("div", { className: "w-9 h-9 rounded-full bg-white/25 mb-3 flex items-center justify-center sg-anim-float", children: /* @__PURE__ */ e("span", { className: "w-3.5 h-3.5 rounded-full bg-white" }) }),
      s
    ]
  }
) : t === "chamfer" ? /* @__PURE__ */ l(
  "div",
  {
    className: c(
      "relative bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] p-5 border border-[var(--sg-border-subtle)] shadow-[var(--sg-shadow-bento)] sg-anim-card",
      a
    ),
    style: {
      borderRadius: "24px 8px 24px 24px",
      clipPath: "polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 0 100%)"
    },
    ...n,
    children: [
      /* @__PURE__ */ e("div", { className: "w-16 h-2.5 rounded-full bg-[var(--sg-accent-azure)] mb-3" }),
      s
    ]
  }
) : /* @__PURE__ */ l(
  "div",
  {
    className: c(
      "relative rounded-[24px] bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] p-5 border border-[var(--sg-border-subtle)] shadow-[var(--sg-shadow-bento)] sg-anim-card",
      a
    ),
    ...n,
    children: [
      /* @__PURE__ */ e(
        "span",
        {
          "aria-hidden": "true",
          className: "absolute top-1.5 right-1.5 w-8 h-8 rounded-full bg-[var(--sg-accent-coral)]/45 sg-anim-pulse-ring"
        }
      ),
      /* @__PURE__ */ e(
        "span",
        {
          "aria-hidden": "true",
          className: "absolute top-1.5 right-1.5 w-8 h-8 rounded-full bg-[var(--sg-accent-coral)] flex items-center justify-center text-white text-sm font-bold shadow-sm",
          children: "+"
        }
      ),
      /* @__PURE__ */ e("div", { className: "w-9 h-9 rounded-[12px] bg-[var(--sg-bg-canvas)] mb-3" }),
      s
    ]
  }
), H = {
  normal: "#6E82FF",
  happy: "#2DD4BF",
  alert: "#FBBF24",
  angry: "#FB7185"
}, S = ({
  mood: t = "normal",
  size: r = 84,
  className: a,
  onClick: s,
  ...n
}) => {
  const [o, i] = f(!1), d = Math.round(r * 0.875), g = H[t], u = (b) => {
    i(!0), setTimeout(() => i(!1), 480), s == null || s(b);
  };
  return /* @__PURE__ */ e(
    "div",
    {
      className: c(
        "inline-flex items-center justify-center shrink-0 select-none sg-anim-float cursor-pointer",
        o && "sg-anim-squish",
        a
      ),
      role: "img",
      "aria-label": `SoftGeo mascot ${t}`,
      onClick: u,
      ...n,
      children: /* @__PURE__ */ l("svg", { width: r, height: d, viewBox: "0 0 96 84", fill: "none", children: [
        /* @__PURE__ */ e(
          "path",
          {
            d: "M24 72C11.8497 72 2 62.1503 2 50C2 39.2 9.8 30.2 20.1 28.4C23.5 14.5 36.1 4 51 4C68.6731 4 83 18.3269 83 36C83 36.5 83 37 82.9 37.5C89.9 40.3 94 47.1 94 55C94 64.3888 86.3888 72 77 72H24Z",
            fill: g,
            className: "transition-colors duration-200"
          }
        ),
        t === "happy" ? /* @__PURE__ */ l(x, { children: [
          /* @__PURE__ */ e("path", { d: "M34 45C35.5 41.5 40.5 41.5 42 45", stroke: "#151D2E", strokeWidth: "3.5", strokeLinecap: "round" }),
          /* @__PURE__ */ e("path", { d: "M54 45C55.5 41.5 60.5 41.5 62 45", stroke: "#151D2E", strokeWidth: "3.5", strokeLinecap: "round" })
        ] }) : t === "angry" ? /* @__PURE__ */ l(x, { children: [
          /* @__PURE__ */ e("path", { d: "M33 38L42 42", stroke: "#151D2E", strokeWidth: "3.2", strokeLinecap: "round" }),
          /* @__PURE__ */ e("path", { d: "M63 38L54 42", stroke: "#151D2E", strokeWidth: "3.2", strokeLinecap: "round" }),
          /* @__PURE__ */ e("rect", { x: "35", y: "44", width: "5", height: "9", rx: "2.5", fill: "#151D2E" }),
          /* @__PURE__ */ e("rect", { x: "56", y: "44", width: "5", height: "9", rx: "2.5", fill: "#151D2E" })
        ] }) : /* @__PURE__ */ l("g", { className: "sg-anim-blink", children: [
          /* @__PURE__ */ e("rect", { x: "35", y: "40", width: "6", height: "12", rx: "3", fill: "#151D2E" }),
          /* @__PURE__ */ e("rect", { x: "55", y: "40", width: "6", height: "12", rx: "3", fill: "#151D2E" })
        ] })
      ] })
    }
  );
}, K = {
  circle: "#3B5BFF",
  squircle: "#151D2E",
  hex: "#6E82FF",
  leaf: "#2DD4BF"
}, U = {
  protected: "#2DD4BF",
  warning: "#FBBF24",
  blocked: "#FB7185",
  azure: "#3B5BFF"
}, k = ({
  shape: t = "circle",
  status: r = "protected",
  size: a = 56,
  initials: s,
  className: n,
  ...o
}) => {
  const i = K[t];
  return /* @__PURE__ */ l(
    "div",
    {
      className: c("relative inline-flex items-center justify-center shrink-0 select-none", n),
      style: { width: a, height: a },
      ...o,
      children: [
        /* @__PURE__ */ l("svg", { width: a, height: a, viewBox: "0 0 64 64", fill: "none", children: [
          t === "circle" && /* @__PURE__ */ e("circle", { cx: "32", cy: "32", r: "30", fill: i }),
          t === "squircle" && /* @__PURE__ */ e("rect", { x: "2", y: "2", width: "60", height: "60", rx: "20", fill: i }),
          t === "hex" && /* @__PURE__ */ e(
            "path",
            {
              d: "M27.5 4.2C30.3 2.6 33.7 2.6 36.5 4.2L55.3 15C58.1 16.6 59.8 19.6 59.8 22.8V41.2C59.8 44.4 58.1 47.4 55.3 49L36.5 59.8C33.7 61.4 30.3 61.4 27.5 59.8L8.7 49C5.9 47.4 4.2 44.4 4.2 41.2V22.8C4.2 19.6 5.9 16.6 8.7 15L27.5 4.2Z",
              fill: i
            }
          ),
          t === "leaf" && /* @__PURE__ */ e("path", { d: "M32 2H54C58.4 2 62 5.6 62 10V32C62 48.6 48.6 62 32 62H10C5.6 62 2 58.4 2 54V32C2 15.4 15.4 2 32 2Z", fill: i }),
          !s && /* @__PURE__ */ l(x, { children: [
            /* @__PURE__ */ e("circle", { cx: "32", cy: "24", r: "9", fill: "#FFFFFF", fillOpacity: "0.92" }),
            /* @__PURE__ */ e("path", { d: "M17 48C17 41.5 23.7 36 32 36C40.3 36 47 41.5 47 48V49C47 50.1 46.1 51 45 51H19C17.9 51 17 50.1 17 49V48Z", fill: "#FFFFFF", fillOpacity: "0.86" })
          ] })
        ] }),
        s && /* @__PURE__ */ e("span", { className: "absolute inset-0 flex items-center justify-center font-bold text-white text-sm", children: s }),
        r !== "none" && /* @__PURE__ */ e(
          "span",
          {
            className: "absolute -bottom-0.5 -right-0.5 rounded-full border-2 border-white",
            style: {
              width: Math.max(12, Math.round(a * 0.26)),
              height: Math.max(12, Math.round(a * 0.26)),
              backgroundColor: U[r]
            }
          }
        )
      ]
    }
  );
}, q = {
  plus: /* @__PURE__ */ e("path", { d: "M12 5V19M5 12H19", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round" }),
  lock: /* @__PURE__ */ l(x, { children: [
    /* @__PURE__ */ e("rect", { x: "5", y: "10", width: "14", height: "10", rx: "3", stroke: "currentColor", strokeWidth: "2.2" }),
    /* @__PURE__ */ e("path", { d: "M8 10V7C8 4.8 9.8 3 12 3C14.2 3 16 4.8 16 7V10", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round" })
  ] }),
  bolt: /* @__PURE__ */ e("path", { d: "M13 2L4 14H12L11 22L20 10H12L13 2Z", stroke: "currentColor", strokeWidth: "2.2", strokeLinejoin: "round" }),
  spark: /* @__PURE__ */ e("path", { d: "M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z", stroke: "currentColor", strokeWidth: "2.2", strokeLinejoin: "round" }),
  search: /* @__PURE__ */ l(x, { children: [
    /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "6.5", stroke: "currentColor", strokeWidth: "2.2" }),
    /* @__PURE__ */ e("path", { d: "M16 16L20 20", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round" })
  ] }),
  close: /* @__PURE__ */ e("path", { d: "M6 6L18 18M18 6L6 18", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round" })
}, he = ({
  shape: t = "circle",
  tone: r = "azure",
  preset: a = "plus",
  size: s = 48,
  className: n,
  children: o,
  type: i = "button",
  ...d
}) => {
  const g = D[r], u = r === "mint" || r === "amber" ? "#151D2E" : "#FFFFFF", b = t === "circle" ? { borderRadius: 999 } : t === "squircle" ? { borderRadius: Math.round(s * 0.34) } : t === "leaf" ? { borderRadius: `${Math.round(s * 0.48)}px ${Math.round(s * 0.16)}px` } : { clipPath: "polygon(50% 2%, 94% 25%, 94% 75%, 50% 98%, 6% 75%, 6% 25%)", borderRadius: 12 };
  return /* @__PURE__ */ e(
    "button",
    {
      type: i,
      className: c(
        "inline-flex items-center justify-center shrink-0 transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--sg-accent-azure)]/30 cursor-pointer",
        n
      ),
      style: { width: s, height: s, backgroundColor: g, color: u, ...b },
      ...d,
      children: o ?? /* @__PURE__ */ e("svg", { width: Math.round(s * 0.46), height: Math.round(s * 0.46), viewBox: "0 0 24 24", fill: "none", children: q[a] })
    }
  );
}, Y = {
  light: "bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] shadow-[var(--sg-shadow-bento)] border border-[var(--sg-border-subtle)]/70",
  navy: "bg-[var(--sg-bg-navy)] text-[var(--sg-text-on-navy)] shadow-[var(--sg-shadow-navy)] border border-white/10",
  subtle: "bg-[var(--sg-bg-surface-subtle)] text-[var(--sg-text-primary)] border border-[var(--sg-border-subtle)]"
}, X = { sm: "p-4", md: "p-6", lg: "p-7" }, be = ({
  surface: t = "light",
  padding: r = "md",
  className: a,
  children: s,
  ...n
}) => /* @__PURE__ */ e(
  "div",
  {
    className: c(
      "rounded-[var(--sg-radius-card,28px)] sg-anim-card",
      Y[t],
      X[r],
      a
    ),
    ...n,
    children: s
  }
), xe = ({
  active: t = !1,
  onRemove: r,
  dotColor: a,
  className: s,
  children: n,
  type: o = "button",
  ...i
}) => /* @__PURE__ */ l(
  "button",
  {
    type: o,
    className: c(
      "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer",
      t ? "bg-[var(--sg-tint-azure)] border-[var(--sg-accent-azure)] text-[var(--sg-accent-azure)]" : "bg-[var(--sg-bg-surface-subtle)] border-[var(--sg-border-subtle)] text-[var(--sg-text-secondary)] hover:border-slate-300",
      s
    ),
    ...i,
    children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: "w-2 h-2 rounded-full shrink-0",
          style: { backgroundColor: a ?? (t ? "#3B5BFF" : "#FB7185") }
        }
      ),
      /* @__PURE__ */ e("span", { children: n }),
      r && /* @__PURE__ */ e(
        "span",
        {
          role: "button",
          "aria-label": "Remove chip",
          onClick: (d) => {
            d.stopPropagation(), r();
          },
          className: "ml-0.5 leading-none opacity-75 hover:opacity-100 font-bold",
          children: "×"
        }
      )
    ]
  }
), pe = ({
  open: t,
  onClose: r,
  title: a,
  description: s,
  primaryLabel: n = "開始休息",
  secondaryLabel: o = "稍後",
  onPrimary: i,
  children: d
}) => (y(() => {
  if (!t) return;
  const g = (u) => {
    u.key === "Escape" && r();
  };
  return window.addEventListener("keydown", g), () => window.removeEventListener("keydown", g);
}, [t, r]), t ? /* @__PURE__ */ e(
  "div",
  {
    className: "fixed inset-0 z-50 flex items-center justify-center bg-[#151D2E]/45 backdrop-blur-xs p-4",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": a,
    onClick: r,
    children: /* @__PURE__ */ l(
      "div",
      {
        className: "w-full max-w-sm rounded-[28px] bg-[var(--sg-bg-surface)] shadow-[var(--sg-shadow-navy)] overflow-hidden border border-[var(--sg-border-subtle)] sg-anim-pop",
        onClick: (g) => g.stopPropagation(),
        children: [
          /* @__PURE__ */ l("div", { className: "h-20 bg-[var(--sg-tint-azure)] flex items-center justify-around px-8", children: [
            /* @__PURE__ */ e("span", { className: "w-6 h-6 rounded-full bg-[var(--sg-accent-mint)]" }),
            /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-xl rotate-45 bg-[var(--sg-accent-azure)] flex items-center justify-center", children: /* @__PURE__ */ e("span", { className: "w-3 h-3 rounded-full bg-white/50" }) }),
            /* @__PURE__ */ e("span", { className: "w-5 h-5 rounded-md bg-[var(--sg-accent-coral)]" })
          ] }),
          /* @__PURE__ */ l("div", { className: "p-6 text-center space-y-3", children: [
            /* @__PURE__ */ e("h3", { className: "text-lg font-bold text-[var(--sg-text-primary)]", children: a }),
            s && /* @__PURE__ */ e("p", { className: "text-xs text-[var(--sg-text-secondary)] leading-relaxed", children: s }),
            d,
            /* @__PURE__ */ l("div", { className: "pt-2 flex items-center justify-center gap-3", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: r,
                  className: "rounded-full px-5 py-2 text-xs font-semibold bg-[var(--sg-bg-canvas)] text-[var(--sg-text-secondary)] hover:bg-slate-200 transition-colors cursor-pointer",
                  children: o
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    i == null || i(), r();
                  },
                  className: "rounded-full px-5 py-2 text-xs font-bold bg-[var(--sg-bg-navy)] text-white hover:opacity-95 transition-opacity cursor-pointer",
                  children: n
                }
              )
            ] })
          ] })
        ]
      }
    )
  }
) : null), fe = ({
  brand: t = "soft-geo",
  items: r = [
    { id: "overview", label: "總覽" },
    { id: "stats", label: "統計" },
    { id: "rules", label: "規則" }
  ],
  activeId: a = "overview",
  onSelect: s,
  searchValue: n = "",
  onSearchChange: o,
  rightSlot: i
}) => /* @__PURE__ */ l("header", { className: "w-full rounded-[20px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] px-4 py-2.5 flex items-center justify-between gap-4 shadow-[var(--sg-shadow-bento)]", children: [
  /* @__PURE__ */ l("div", { className: "flex items-center gap-3 flex-wrap", children: [
    /* @__PURE__ */ l("div", { className: "flex items-center gap-2 pr-2", children: [
      /* @__PURE__ */ e(S, { size: 30, mood: "normal" }),
      /* @__PURE__ */ e("span", { className: "font-bold text-sm text-[var(--sg-text-primary)]", children: t })
    ] }),
    /* @__PURE__ */ e("nav", { className: "flex items-center gap-1", children: r.map((d) => {
      const g = d.id === a;
      return /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => s == null ? void 0 : s(d.id),
          className: c(
            "rounded-full px-3 py-1 text-xs transition-colors cursor-pointer",
            g ? "bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)] font-bold" : "text-[var(--sg-text-secondary)] font-medium hover:bg-[var(--sg-bg-canvas)]"
          ),
          children: d.label
        },
        d.id
      );
    }) })
  ] }),
  /* @__PURE__ */ l("div", { className: "flex items-center gap-2.5", children: [
    o !== void 0 ? /* @__PURE__ */ e(
      "input",
      {
        value: n,
        onChange: (d) => o(d.target.value),
        placeholder: "搜尋...",
        className: "rounded-full bg-[var(--sg-bg-canvas)] px-3.5 py-1.5 text-xs text-[var(--sg-text-primary)] placeholder:text-[var(--sg-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--sg-accent-azure)]/30 w-36"
      }
    ) : /* @__PURE__ */ e("span", { className: "rounded-full bg-[var(--sg-bg-canvas)] px-3.5 py-1.5 text-xs text-[var(--sg-text-muted)] hidden sm:inline-block", children: "搜尋..." }),
    i ?? /* @__PURE__ */ e(k, { shape: "circle", size: 32, status: "protected" })
  ] })
] }), ve = ({
  activeIndex: t = 0,
  onSelect: r,
  items: a = [
    { label: "控制中心" },
    { label: "統計儀表" },
    { label: "專注規則" },
    { label: "系統設定" }
  ],
  className: s
}) => /* @__PURE__ */ l(
  "aside",
  {
    className: c(
      "w-[68px] rounded-[24px] bg-[var(--sg-bg-navy)] py-3.5 px-2.5 flex flex-col items-center justify-between gap-4 shadow-[var(--sg-shadow-navy)] shrink-0",
      s
    ),
    children: [
      /* @__PURE__ */ l("div", { className: "flex flex-col items-center gap-2", children: [
        /* @__PURE__ */ e(S, { size: 34, mood: "normal" }),
        /* @__PURE__ */ e("div", { className: "h-px w-8 bg-white/10 my-1" }),
        a.map((n, o) => {
          const i = o === t;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              title: n.label,
              "aria-label": n.label,
              onClick: () => r == null ? void 0 : r(o),
              className: c(
                "w-10 h-9 rounded-[14px] flex items-center justify-center transition-colors cursor-pointer",
                i ? "bg-[var(--sg-accent-azure)] text-white" : "bg-[var(--sg-bg-navy-elevated)] text-slate-400 hover:text-white"
              ),
              children: n.icon ?? /* @__PURE__ */ e(
                "span",
                {
                  className: c("w-3 h-3 bg-current", o === 1 ? "rounded-full" : "rounded-[4px]")
                }
              )
            },
            n.label
          );
        })
      ] }),
      /* @__PURE__ */ e(k, { shape: "squircle", size: 36, status: "azure" })
    ]
  }
), J = ({ tabs: t, activeId: r, onChange: a, className: s }) => /* @__PURE__ */ e(
  "div",
  {
    role: "tablist",
    className: c("inline-flex items-center rounded-full bg-[var(--sg-bg-canvas)] p-1 gap-1", s),
    children: t.map((n) => {
      const o = n.id === r;
      return /* @__PURE__ */ e(
        "button",
        {
          role: "tab",
          "aria-selected": o,
          type: "button",
          onClick: () => a(n.id),
          className: c(
            "rounded-full px-4 py-1.5 text-xs transition-all cursor-pointer",
            o ? "bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] font-bold shadow-xs" : "text-[var(--sg-text-secondary)] font-medium hover:text-[var(--sg-text-primary)]"
          ),
          children: n.label
        },
        n.id
      );
    })
  }
), me = ({ items: t, className: r }) => /* @__PURE__ */ e(
  "nav",
  {
    "aria-label": "Breadcrumb",
    className: c(
      "inline-flex items-center gap-2 rounded-full bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] px-3.5 py-1.5 text-[11px]",
      r
    ),
    children: t.map((a, s) => {
      const n = s === t.length - 1;
      return /* @__PURE__ */ l(G.Fragment, { children: [
        s > 0 && /* @__PURE__ */ e("span", { className: "text-[var(--sg-text-muted)]", children: "/" }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: !a.onClick,
            onClick: a.onClick,
            className: c(
              n ? "font-bold text-[var(--sg-accent-azure)]" : "font-medium text-[var(--sg-text-secondary)]",
              a.onClick && "hover:underline cursor-pointer"
            ),
            children: a.label
          }
        )
      ] }, a.label);
    })
  }
), Q = {
  protected: { bg: "var(--sg-status-white-bg)", text: "var(--sg-status-white-text)", dot: "#2DD4BF" },
  warning: { bg: "var(--sg-status-warn-bg)", text: "var(--sg-status-warn-text)", dot: "#3B5BFF" },
  blocked: { bg: "var(--sg-status-black-bg)", text: "var(--sg-status-black-text)", dot: "#FB7185" },
  neutral: { bg: "var(--sg-status-neutral-bg)", text: "var(--sg-status-neutral-text)", dot: "#64748B" }
}, M = ({ tone: t = "protected", label: r, className: a }) => {
  const s = Q[t];
  return /* @__PURE__ */ l(
    "span",
    {
      className: c("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold shrink-0", a),
      style: { backgroundColor: s.bg, color: s.text },
      children: [
        /* @__PURE__ */ e("span", { className: "w-2 h-2 rounded-full", style: { backgroundColor: s.dot } }),
        r
      ]
    }
  );
}, A = {
  mint: "#2DD4BF",
  azure: "#3B5BFF",
  coral: "#FB7185",
  amber: "#FBBF24"
}, ye = ({
  value: t,
  color: r = "mint",
  size: a = 96,
  label: s
}) => {
  const n = Math.max(0, Math.min(100, t)), o = 38, i = 2 * Math.PI * o, d = i * (1 - n / 100);
  return /* @__PURE__ */ l("div", { className: "inline-flex flex-col items-center gap-1 select-none", children: [
    /* @__PURE__ */ l("div", { className: "relative flex items-center justify-center", style: { width: a, height: a }, children: [
      /* @__PURE__ */ l("svg", { width: a, height: a, viewBox: "0 0 96 96", className: "-rotate-90", children: [
        /* @__PURE__ */ e("circle", { cx: "48", cy: "48", r: o, fill: "none", stroke: "var(--sg-border-subtle)", strokeWidth: "11" }),
        /* @__PURE__ */ e(
          "circle",
          {
            cx: "48",
            cy: "48",
            r: o,
            fill: "none",
            stroke: A[r],
            strokeWidth: "11",
            strokeLinecap: "round",
            strokeDasharray: i,
            strokeDashoffset: d,
            className: "transition-all duration-300"
          }
        )
      ] }),
      /* @__PURE__ */ l("span", { className: "absolute sg-tabular text-base font-bold text-[var(--sg-text-primary)]", children: [
        n,
        "%"
      ] })
    ] }),
    s && /* @__PURE__ */ e("span", { className: "text-[11px] font-medium text-[var(--sg-text-secondary)]", children: s })
  ] });
}, we = ({
  value: t,
  color: r = "coral",
  width: a = 124,
  label: s
}) => {
  const n = Math.max(0, Math.min(100, t)), i = Math.PI * 46, d = i * (1 - n / 100);
  return /* @__PURE__ */ l("div", { className: "inline-flex flex-col items-center select-none", children: [
    /* @__PURE__ */ l("div", { className: "relative flex flex-col items-center justify-end", style: { width: a, height: Math.round(a * 0.58) }, children: [
      /* @__PURE__ */ l("svg", { width: a, height: Math.round(a * 0.58), viewBox: "0 0 124 72", children: [
        /* @__PURE__ */ e(
          "path",
          {
            d: "M 16 62 A 46 46 0 0 1 108 62",
            fill: "none",
            stroke: "var(--sg-border-subtle)",
            strokeWidth: "12",
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M 16 62 A 46 46 0 0 1 108 62",
            fill: "none",
            stroke: A[r],
            strokeWidth: "12",
            strokeLinecap: "round",
            strokeDasharray: i,
            strokeDashoffset: d,
            className: "transition-all duration-300"
          }
        )
      ] }),
      /* @__PURE__ */ l("span", { className: "absolute bottom-1 sg-tabular text-lg font-bold text-[var(--sg-text-primary)]", children: [
        n,
        "%"
      ] })
    ] }),
    s && /* @__PURE__ */ e("span", { className: "mt-1 text-[11px] font-medium text-[var(--sg-text-secondary)]", children: s })
  ] });
}, Fe = ({
  values: t = [38, 60, 46, 84, 68, 96, 54],
  height: r = 76
}) => {
  const a = Math.max(...t, 1), s = ["var(--sg-border-subtle)", "var(--sg-accent-azure)", "var(--sg-border-subtle)", "var(--sg-accent-mint)", "var(--sg-accent-azure)", "var(--sg-bg-navy)", "var(--sg-accent-coral)"];
  return /* @__PURE__ */ e("div", { className: "inline-flex items-end gap-2", style: { height: r }, children: t.map((n, o) => /* @__PURE__ */ e(
    "span",
    {
      className: "w-3 rounded-full transition-all duration-300 sg-anim-spark",
      style: {
        height: `${Math.max(16, Math.round(n / a * 100))}%`,
        backgroundColor: s[o % s.length],
        animationDelay: `${o * 55}ms`
      }
    },
    o
  )) });
}, Ne = ({
  values: t = [26, 52, 82, 58, 98, 64, 78, 44, 26],
  height: r = 76
}) => {
  const a = Math.max(...t, 1), s = ["var(--sg-accent-mint)", "var(--sg-accent-mint)", "var(--sg-accent-azure)", "var(--sg-accent-azure)", "var(--sg-accent-indigo)", "var(--sg-accent-azure)", "var(--sg-accent-coral)", "var(--sg-accent-coral)", "var(--sg-border-subtle)"];
  return /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-1.5", style: { height: r }, children: t.map((n, o) => /* @__PURE__ */ e(
    "span",
    {
      className: "w-2.5 rounded-full transition-all duration-300 sg-anim-wave",
      style: {
        height: `${Math.max(18, Math.round(n / a * 100))}%`,
        backgroundColor: s[o % s.length],
        animationDelay: `${o * 110}ms`
      }
    },
    o
  )) });
}, ke = ({
  title: t,
  value: r,
  delta: a = "+18%",
  footnote: s = "較昨日增加 24 分鐘"
}) => /* @__PURE__ */ l("div", { className: "rounded-[24px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-4.5 shadow-[var(--sg-shadow-bento)] flex flex-col justify-between gap-2 min-w-[200px]", children: [
  /* @__PURE__ */ l("div", { className: "flex items-center justify-between gap-2", children: [
    /* @__PURE__ */ e("span", { className: "text-xs font-bold text-[var(--sg-text-secondary)]", children: t }),
    a && /* @__PURE__ */ e("span", { className: "rounded-full px-2 py-0.5 text-[11px] font-bold bg-[var(--sg-status-white-bg)] text-[var(--sg-status-white-text)]", children: a })
  ] }),
  /* @__PURE__ */ e("div", { className: "sg-tabular text-3xl font-black text-[var(--sg-text-primary)] leading-tight", children: r }),
  s && /* @__PURE__ */ e("div", { className: "text-[11px] text-[var(--sg-text-secondary)]", children: s })
] }), Ce = ({
  days: t = [
    { day: "一", date: 2 },
    { day: "二", date: 3 },
    { day: "三", date: 4 },
    { day: "四", date: 5 },
    { day: "五", date: 6 },
    { day: "六", date: 7 },
    { day: "日", date: 8 }
  ],
  activeIndex: r,
  onSelect: a
}) => /* @__PURE__ */ e("div", { className: "rounded-[20px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-2 grid grid-cols-7 gap-1.5", children: t.map((s, n) => {
  const o = n === r;
  return /* @__PURE__ */ l(
    "button",
    {
      type: "button",
      onClick: () => a(n),
      className: c(
        "rounded-[14px] py-2 flex flex-col items-center justify-center transition-colors cursor-pointer",
        o ? "bg-[var(--sg-accent-azure)] text-white" : "bg-[var(--sg-bg-canvas)] text-[var(--sg-text-primary)] hover:bg-slate-200/70"
      ),
      children: [
        /* @__PURE__ */ e("span", { className: c("text-[10px]", o ? "text-white/85" : "text-[var(--sg-text-secondary)]"), children: s.day }),
        /* @__PURE__ */ e("span", { className: "sg-tabular text-xs font-bold", children: s.date })
      ]
    },
    `${s.day}-${s.date}`
  );
}) }), Be = ({
  title: t,
  subtitle: r,
  avatarShape: a = "squircle",
  statusTone: s = "protected",
  statusLabel: n = "正常運作中",
  trailing: o
}) => /* @__PURE__ */ l("div", { className: "rounded-[18px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-3", children: [
  /* @__PURE__ */ l("div", { className: "flex items-center gap-2.5 min-w-0", children: [
    /* @__PURE__ */ e(k, { shape: a, size: 36, status: s === "neutral" ? "none" : s }),
    /* @__PURE__ */ l("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e("div", { className: "text-xs font-bold text-[var(--sg-text-primary)] truncate", children: t }),
      /* @__PURE__ */ e("div", { className: "text-[11px] text-[var(--sg-text-secondary)] truncate", children: r })
    ] })
  ] }),
  /* @__PURE__ */ l("div", { className: "flex items-center gap-2.5 shrink-0", children: [
    /* @__PURE__ */ e(M, { tone: s, label: n }),
    o
  ] })
] }), Ee = ({ className: t }) => /* @__PURE__ */ l(
  "div",
  {
    className: c(
      "rounded-[18px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] px-3.5 py-2.5 flex items-center gap-3 animate-pulse",
      t
    ),
    children: [
      /* @__PURE__ */ e("span", { className: "w-9 h-9 rounded-[12px] bg-[var(--sg-border-subtle)] shrink-0" }),
      /* @__PURE__ */ l("div", { className: "flex-1 space-y-2", children: [
        /* @__PURE__ */ e("div", { className: "h-3 w-36 rounded-full bg-[var(--sg-border-subtle)]" }),
        /* @__PURE__ */ e("div", { className: "h-2.5 w-24 rounded-full bg-[var(--sg-bg-canvas)]" })
      ] })
    ]
  }
), De = ({
  steps: t = ["1. 基礎設定", "2. 過濾規則", "3. 連線綁定"],
  currentStep: r,
  onStepClick: a
}) => /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-2 w-full", children: t.map((s, n) => {
  const o = n + 1, i = o < r;
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      onClick: () => a == null ? void 0 : a(o),
      className: c(
        "rounded-full px-3 py-2 text-xs font-bold text-center transition-colors",
        a && "cursor-pointer",
        o === r ? "bg-[var(--sg-bg-navy)] text-white" : i ? "bg-[var(--sg-status-white-bg)] text-[var(--sg-status-white-text)]" : "bg-[var(--sg-bg-surface-subtle)] text-[var(--sg-text-secondary)]"
      ),
      children: s
    },
    s
  );
}) }), B = {
  white: "#2DD4BF",
  gray: "#6E82FF",
  black: "#FB7185"
}, Le = ({
  appName: t,
  duration: r,
  percent: a,
  category: s = "white"
}) => /* @__PURE__ */ l("div", { className: "rounded-[16px] bg-[var(--sg-bg-surface-subtle)] px-4 py-2.5 flex items-center gap-3", children: [
  /* @__PURE__ */ e("span", { className: "w-2.5 h-2.5 rounded-full shrink-0", style: { backgroundColor: B[s] } }),
  /* @__PURE__ */ e("span", { className: "text-xs font-bold text-[var(--sg-text-primary)] w-32 truncate", children: t }),
  /* @__PURE__ */ e("div", { className: "flex-1 h-2.5 rounded-full bg-[var(--sg-border-subtle)] overflow-hidden", children: /* @__PURE__ */ e(
    "div",
    {
      className: "h-full rounded-full transition-all duration-300",
      style: { width: `${Math.max(4, Math.min(100, a))}%`, backgroundColor: B[s] }
    }
  ) }),
  /* @__PURE__ */ e("span", { className: "sg-tabular text-xs font-bold text-[var(--sg-text-primary)] w-14 text-right", children: r })
] }), ee = {
  primary: "bg-[var(--sg-accent-azure)] text-white hover:brightness-105",
  navy: "bg-[var(--sg-bg-navy)] text-white hover:bg-[var(--sg-bg-navy-elevated)]",
  mint: "bg-[var(--sg-accent-mint)] text-[#151D2E] hover:brightness-95",
  coral: "bg-[var(--sg-accent-coral)] text-white hover:brightness-105",
  ghost: "bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] border border-[var(--sg-border-subtle)] hover:bg-[var(--sg-bg-canvas)]"
}, te = {
  md: "h-10 px-5 text-xs",
  sm: "h-[30px] px-3.5 text-[11px]"
}, N = ({
  variant: t = "primary",
  size: r = "md",
  className: a,
  children: s,
  type: n = "button",
  ...o
}) => /* @__PURE__ */ e(
  "button",
  {
    type: n,
    className: c(
      "inline-flex items-center justify-center gap-1.5 rounded-full font-bold sg-anim-press focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--sg-accent-azure)]/25 disabled:opacity-45 cursor-pointer shrink-0",
      ee[t],
      te[r],
      a
    ),
    ...o,
    children: s
  }
), Se = ({
  checked: t,
  onChange: r,
  label: a,
  disabled: s = !1
}) => /* @__PURE__ */ l("label", { className: c("inline-flex items-center gap-2 select-none", s ? "opacity-50 cursor-not-allowed" : "cursor-pointer"), children: [
  /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": t,
      "aria-label": a,
      disabled: s,
      onClick: () => r(!t),
      className: c(
        "relative w-12 h-7 rounded-full transition-colors p-1 shrink-0 cursor-pointer",
        t ? "bg-[var(--sg-accent-azure)]" : "bg-[var(--sg-border-subtle)]"
      ),
      children: /* @__PURE__ */ e(
        "span",
        {
          className: c(
            "block w-5 h-5 rounded-full bg-white shadow-xs transition-transform duration-300 ease-[var(--sg-motion-ease)]",
            t ? "translate-x-5" : "translate-x-0"
          )
        }
      )
    }
  ),
  a && /* @__PURE__ */ e("span", { className: "text-xs font-medium text-[var(--sg-text-primary)]", children: a })
] }), re = ({
  checked: t,
  indeterminate: r = !1,
  onChange: a,
  label: s
}) => /* @__PURE__ */ l("label", { className: "inline-flex items-center gap-2 cursor-pointer select-none", children: [
  /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "checkbox",
      "aria-checked": r ? "mixed" : t,
      "aria-label": s,
      onClick: () => a(!t),
      className: c(
        "w-7 h-7 rounded-[10px] flex items-center justify-center transition-colors border-2 cursor-pointer",
        r ? "bg-[var(--sg-bg-navy)] border-[var(--sg-bg-navy)] text-white" : t ? "bg-[var(--sg-accent-mint)] border-[var(--sg-accent-mint)] text-white" : "bg-[var(--sg-bg-surface)] border-[var(--sg-border-subtle)]"
      ),
      children: r ? /* @__PURE__ */ e("span", { className: "w-3 h-0.5 rounded-full bg-white" }) : t ? /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", children: /* @__PURE__ */ e("path", { d: "M3 8.5L6.5 12L13 4.5", stroke: "white", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", className: "sg-anim-check" }) }) : null
    }
  ),
  s && /* @__PURE__ */ e("span", { className: "text-xs font-medium text-[var(--sg-text-primary)]", children: s })
] }), Me = ({ selected: t, onSelect: r, label: a }) => /* @__PURE__ */ l("label", { className: "inline-flex items-center gap-2 cursor-pointer select-none", children: [
  /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": t,
      "aria-label": a,
      onClick: r,
      className: c(
        "w-7 h-7 rounded-full flex items-center justify-center bg-[var(--sg-bg-surface)] border-2 transition-colors cursor-pointer",
        t ? "border-[var(--sg-accent-azure)]" : "border-[var(--sg-border-subtle)]"
      ),
      children: t && /* @__PURE__ */ e("span", { className: "w-3.5 h-3.5 rounded-full bg-[var(--sg-accent-azure)]" })
    }
  ),
  a && /* @__PURE__ */ e("span", { className: "text-xs font-medium text-[var(--sg-text-primary)]", children: a })
] }), Ae = ({ options: t, value: r, onChange: a }) => /* @__PURE__ */ e("div", { className: "inline-flex items-center rounded-full bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-1 gap-1", children: t.map((s, n) => /* @__PURE__ */ e(
  "button",
  {
    type: "button",
    onClick: () => a(n),
    className: c(
      "rounded-full px-3.5 py-1 text-xs font-bold transition-colors cursor-pointer",
      r === n ? "bg-[var(--sg-bg-navy)] text-white" : "text-[var(--sg-text-secondary)] hover:text-[var(--sg-text-primary)]"
    ),
    children: s
  },
  s
)) }), ze = ({
  state: t = "default",
  errorText: r,
  disabled: a,
  className: s,
  ...n
}) => {
  const o = a || t === "disabled", i = t === "error" || !!r;
  return /* @__PURE__ */ l("div", { className: c("relative w-full", s), children: [
    /* @__PURE__ */ e(
      "input",
      {
        disabled: o,
        className: c(
          "w-full h-[42px] rounded-[14px] px-3.5 text-xs transition-all focus:outline-none",
          o ? "bg-[var(--sg-bg-canvas)] border border-[var(--sg-border-subtle)] text-[var(--sg-text-secondary)] cursor-not-allowed" : i ? "bg-[var(--sg-bg-surface)] border-2 border-[var(--sg-accent-coral)] text-[var(--sg-text-primary)]" : t === "focus" ? "bg-[var(--sg-bg-surface)] border-2 border-[var(--sg-accent-azure)] text-[var(--sg-text-primary)] shadow-[var(--sg-shadow-focus)]" : "bg-[var(--sg-bg-surface-subtle)] border border-[var(--sg-border-subtle)] text-[var(--sg-text-primary)] focus:bg-[var(--sg-bg-surface)] focus:border-2 focus:border-[var(--sg-accent-azure)] focus:shadow-[var(--sg-shadow-focus)]"
        ),
        ...n
      }
    ),
    r && /* @__PURE__ */ e("span", { className: "absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-[var(--sg-accent-coral)]", children: r })
  ] });
}, Oe = ({ length: t = 4, value: r, onChange: a }) => {
  const s = P([]), n = Array.from({ length: t }, (d, g) => r[g] ?? ""), o = (d, g) => {
    var v;
    const u = g.replace(/\D/g, "").slice(-1), b = [...n];
    b[d] = u, a(b.join("")), u && d < t - 1 && ((v = s.current[d + 1]) == null || v.focus());
  }, i = (d, g) => {
    var u;
    g.key === "Backspace" && !n[d] && d > 0 && ((u = s.current[d - 1]) == null || u.focus());
  };
  return /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-2.5", children: n.map((d, g) => /* @__PURE__ */ e(
    "input",
    {
      ref: (u) => {
        s.current[g] = u;
      },
      type: "text",
      inputMode: "numeric",
      maxLength: 1,
      "aria-label": `PIN digit ${g + 1}`,
      value: d,
      onChange: (u) => o(g, u.target.value),
      onKeyDown: (u) => i(g, u),
      className: c(
        "w-11 h-12 rounded-[14px] text-center text-base font-bold sg-tabular bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] border-2 transition-all focus:outline-none",
        "border-[var(--sg-border-subtle)]",
        "focus:border-[var(--sg-accent-azure)] focus:shadow-[var(--sg-shadow-focus)]"
      )
    },
    g
  )) });
}, We = ({
  options: t,
  selectedId: r,
  onSelect: a,
  className: s
}) => /* @__PURE__ */ e(
  "div",
  {
    role: "listbox",
    className: c(
      "rounded-[20px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-2 shadow-[var(--sg-shadow-bento)] space-y-1 min-w-[210px]",
      s
    ),
    children: t.map((n) => {
      const o = n.id === r;
      return /* @__PURE__ */ l(
        "button",
        {
          role: "option",
          "aria-selected": o,
          type: "button",
          onClick: () => a(n.id),
          className: c(
            "w-full rounded-[12px] px-3 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer",
            o ? "bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)] font-bold" : "text-[var(--sg-text-primary)] font-medium hover:bg-[var(--sg-bg-canvas)]"
          ),
          children: [
            /* @__PURE__ */ e("span", { children: n.label }),
            o && /* @__PURE__ */ e("span", { children: "✓" })
          ]
        },
        n.id
      );
    })
  }
), z = {
  mint: "#2DD4BF",
  azure: "#3B5BFF",
  coral: "#FB7185"
}, je = ({
  label: t,
  value: r,
  min: a = 0,
  max: s = 120,
  unit: n = "m",
  accent: o = "mint",
  onChange: i
}) => {
  const d = Math.max(0, Math.min(100, (r - a) / (s - a) * 100)), g = z[o];
  return /* @__PURE__ */ l("div", { className: "rounded-[20px] bg-[var(--sg-bg-navy)] text-white px-4 py-3.5 space-y-3 shadow-[var(--sg-shadow-navy)]", children: [
    /* @__PURE__ */ l("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-200", children: t }),
      /* @__PURE__ */ l("span", { className: "sg-tabular text-xs font-bold", style: { color: g }, children: [
        r,
        n
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: "relative flex items-center h-5", children: [
      /* @__PURE__ */ e("div", { className: "w-full h-2 rounded-full bg-white/15 overflow-hidden", children: /* @__PURE__ */ e("div", { className: "h-full rounded-full", style: { width: `${d}%`, backgroundColor: g } }) }),
      /* @__PURE__ */ e(
        "input",
        {
          type: "range",
          min: a,
          max: s,
          value: r,
          "aria-label": t,
          onChange: (u) => i(Number(u.target.value)),
          className: "absolute inset-0 w-full opacity-0 cursor-pointer"
        }
      ),
      /* @__PURE__ */ e(
        "span",
        {
          "aria-hidden": "true",
          className: "pointer-events-none absolute w-4 h-4 rounded-full shadow-md border-2 border-white -translate-x-1/2",
          style: { left: `${d}%`, backgroundColor: g }
        }
      )
    ] })
  ] });
}, Ge = ({ text: t, tone: r = "navy", className: a }) => /* @__PURE__ */ l("div", { className: c("relative inline-flex flex-col items-center", a), children: [
  /* @__PURE__ */ e(
    "div",
    {
      className: c(
        "rounded-[14px] px-3.5 py-1.5 text-xs font-medium shadow-sm",
        r === "navy" ? "bg-[var(--sg-bg-navy)] text-white" : "bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] border border-[var(--sg-border-subtle)]"
      ),
      children: t
    }
  ),
  /* @__PURE__ */ e(
    "span",
    {
      className: c(
        "w-2.5 h-2.5 rotate-45 -mt-1.5",
        r === "navy" ? "bg-[var(--sg-bg-navy)]" : "bg-[var(--sg-bg-surface)] border-r border-b border-[var(--sg-border-subtle)]"
      )
    }
  )
] }), Te = ({
  variant: t = "success",
  message: r,
  actionLabel: a = "OK",
  onAction: s
}) => {
  const n = t === "navy", o = t === "success" ? "#2DD4BF" : t === "alert" ? "#FB7185" : "#FBBF24";
  return /* @__PURE__ */ l(
    "div",
    {
      className: c(
        "rounded-[18px] px-3.5 py-2.5 flex items-center justify-between gap-3 border shadow-[var(--sg-shadow-bento)] sg-anim-pop",
        n ? "bg-[var(--sg-bg-navy)] border-white/10 text-white" : "bg-[var(--sg-bg-surface)] border-[var(--sg-border-subtle)] text-[var(--sg-text-primary)]"
      ),
      children: [
        /* @__PURE__ */ l("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ e("span", { className: "w-5 h-5 rounded-md rotate-45 shrink-0", style: { backgroundColor: o } }),
          /* @__PURE__ */ e("span", { className: "text-xs font-bold", children: r })
        ] }),
        a && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: s,
            className: c(
              "rounded-full px-2.5 py-1 text-[11px] font-bold transition-opacity hover:opacity-90 cursor-pointer",
              n ? "bg-[var(--sg-bg-navy-elevated)] text-white" : "bg-[var(--sg-bg-canvas)] text-[var(--sg-text-secondary)]"
            ),
            children: a
          }
        )
      ]
    }
  );
}, Ie = ({ label: t, value: r, color: a = "mint", dark: s = !1 }) => {
  const n = Math.max(0, Math.min(100, r));
  return /* @__PURE__ */ l("div", { className: "space-y-1.5 w-full", children: [
    /* @__PURE__ */ l("div", { className: "flex items-center justify-between text-xs font-bold", children: [
      /* @__PURE__ */ e("span", { className: s ? "text-white" : "text-[var(--sg-text-primary)]", children: t }),
      /* @__PURE__ */ l("span", { className: "sg-tabular", style: { color: s ? "#6E82FF" : "var(--sg-accent-azure)" }, children: [
        n,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: c("h-3 rounded-full overflow-hidden", s ? "bg-white/15" : "bg-[var(--sg-border-subtle)]"), children: /* @__PURE__ */ e(
      "div",
      {
        className: "h-full rounded-full transition-all duration-300",
        style: { width: `${n}%`, backgroundColor: z[a] }
      }
    ) })
  ] });
}, Pe = ({ message: t, actionLabel: r = "套用", onAction: a }) => /* @__PURE__ */ l("div", { className: "rounded-[18px] bg-[var(--sg-tint-azure)] border border-[var(--sg-accent-azure)]/25 px-4 py-2.5 flex items-center justify-between gap-3", children: [
  /* @__PURE__ */ l("div", { className: "flex items-center gap-2.5", children: [
    /* @__PURE__ */ e("span", { className: "w-4 h-4 rounded-xs rotate-45 bg-[var(--sg-accent-azure)] shrink-0" }),
    /* @__PURE__ */ e("span", { className: "text-xs font-bold text-[var(--sg-text-primary)]", children: t })
  ] }),
  r && /* @__PURE__ */ e(N, { size: "sm", variant: "primary", onClick: a, children: r })
] }), Ve = ({ title: t, actionLabel: r = "重新掃描", onAction: a }) => /* @__PURE__ */ l("div", { className: "rounded-[24px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-6 flex flex-col items-center justify-center text-center gap-3", children: [
  /* @__PURE__ */ e("div", { className: "w-12 h-12 rounded-[16px] bg-[var(--sg-bg-canvas)] flex items-center justify-center", children: /* @__PURE__ */ e("span", { className: "w-6 h-6 rounded-md rotate-45 bg-[var(--sg-accent-indigo)]" }) }),
  /* @__PURE__ */ e("div", { className: "text-xs font-bold text-[var(--sg-text-primary)]", children: t }),
  r && /* @__PURE__ */ e(N, { size: "sm", variant: "ghost", onClick: a, children: r })
] }), _e = ({ items: t, defaultOpenId: r }) => {
  var n;
  const [a, s] = f(r ?? ((n = t[0]) == null ? void 0 : n.id) ?? null);
  return /* @__PURE__ */ e("div", { className: "space-y-2.5 w-full", children: t.map((o) => {
    const i = a === o.id;
    return /* @__PURE__ */ l(
      "div",
      {
        className: "rounded-[20px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] overflow-hidden transition-shadow shadow-[var(--sg-shadow-bento)]",
        children: [
          /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              "aria-expanded": i,
              onClick: () => s(i ? null : o.id),
              className: "w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--sg-bg-surface-subtle)] transition-colors",
              children: [
                /* @__PURE__ */ l("div", { className: "flex items-center gap-2.5", children: [
                  /* @__PURE__ */ e(L, { shape: o.shape ?? "squircle", size: 24 }),
                  /* @__PURE__ */ e("span", { className: "text-xs font-bold text-[var(--sg-text-primary)]", children: o.title }),
                  o.badge && /* @__PURE__ */ e("span", { className: "rounded-full bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)] px-2 py-0.5 text-[10px] font-bold", children: o.badge })
                ] }),
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: c(
                      "w-6 h-6 rounded-full bg-[var(--sg-bg-canvas)] flex items-center justify-center text-xs text-[var(--sg-text-secondary)] transition-transform",
                      i && "rotate-180"
                    ),
                    children: "▾"
                  }
                )
              ]
            }
          ),
          i && /* @__PURE__ */ e("div", { className: "px-4 pb-3.5 pt-1 text-xs text-[var(--sg-text-secondary)] border-t border-[var(--sg-border-subtle)]/60", children: o.content })
        ]
      },
      o.id
    );
  }) });
}, Re = ({
  open: t,
  onClose: r,
  title: a,
  placement: s = "right",
  children: n
}) => (y(() => {
  if (!t) return;
  const o = (i) => {
    i.key === "Escape" && r();
  };
  return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
}, [t, r]), t ? /* @__PURE__ */ e(
  "div",
  {
    className: "fixed inset-0 z-50 bg-[#151D2E]/40 backdrop-blur-xs flex",
    style: { justifyContent: s === "right" ? "flex-end" : "center", alignItems: s === "bottom" ? "flex-end" : "stretch" },
    onClick: r,
    children: /* @__PURE__ */ l(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": a,
        onClick: (o) => o.stopPropagation(),
        className: c(
          "bg-[var(--sg-bg-surface)] shadow-[var(--sg-shadow-navy)] p-6 flex flex-col gap-4",
          s === "right" ? "w-full max-w-sm h-full rounded-l-[28px] sg-anim-drawer-right" : "w-full max-w-lg rounded-t-[32px] max-h-[82vh] sg-anim-drawer-bottom"
        ),
        children: [
          s === "bottom" && /* @__PURE__ */ e("span", { className: "w-12 h-1.5 rounded-full bg-[var(--sg-border-subtle)] mx-auto" }),
          /* @__PURE__ */ l("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ e("h3", { className: "text-base font-bold text-[var(--sg-text-primary)]", children: a }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: r,
                className: "w-8 h-8 rounded-full bg-[var(--sg-bg-canvas)] text-[var(--sg-text-secondary)] font-bold text-xs cursor-pointer",
                children: "✕"
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "flex-1 overflow-auto", children: n })
        ]
      }
    )
  }
) : null), $e = ({ open: t, onClose: r, commands: a }) => {
  const [s, n] = f("");
  if (y(() => {
    if (!t) {
      n("");
      return;
    }
    const i = (d) => {
      d.key === "Escape" && r();
    };
    return window.addEventListener("keydown", i), () => window.removeEventListener("keydown", i);
  }, [t, r]), !t) return null;
  const o = a.filter(
    (i) => i.label.toLowerCase().includes(s.toLowerCase()) || (i.category ?? "").toLowerCase().includes(s.toLowerCase())
  );
  return /* @__PURE__ */ e(
    "div",
    {
      className: "fixed inset-0 z-50 bg-[#151D2E]/50 backdrop-blur-xs flex items-start justify-center pt-24 px-4",
      onClick: r,
      children: /* @__PURE__ */ l(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "Command Palette",
          onClick: (i) => i.stopPropagation(),
          className: "w-full max-w-md rounded-[26px] bg-[var(--sg-bg-navy)] text-white shadow-[var(--sg-shadow-navy)] border border-white/10 overflow-hidden sg-anim-pop",
          children: [
            /* @__PURE__ */ l("div", { className: "px-4 py-3 border-b border-white/10 flex items-center gap-2.5", children: [
              /* @__PURE__ */ e("span", { className: "w-2.5 h-2.5 rounded-full bg-[var(--sg-accent-mint)]" }),
              /* @__PURE__ */ e(
                "input",
                {
                  autoFocus: !0,
                  value: s,
                  onChange: (i) => n(i.target.value),
                  placeholder: "輸入指令或搜尋組件...",
                  className: "flex-1 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
                }
              ),
              /* @__PURE__ */ e("kbd", { className: "rounded-full bg-[var(--sg-bg-navy-elevated)] px-2.5 py-0.5 text-[10px] font-bold text-slate-300", children: "ESC" })
            ] }),
            /* @__PURE__ */ e("div", { className: "p-2 max-h-64 overflow-auto space-y-1", children: o.length === 0 ? /* @__PURE__ */ e("div", { className: "py-6 text-center text-xs text-slate-400", children: "找不到符合的指令" }) : o.map((i) => /* @__PURE__ */ l(
              "button",
              {
                type: "button",
                onClick: () => {
                  i.onRun(), r();
                },
                className: "w-full rounded-[14px] px-3 py-2 flex items-center justify-between text-left hover:bg-[var(--sg-bg-navy-elevated)] transition-colors cursor-pointer",
                children: [
                  /* @__PURE__ */ l("div", { className: "flex items-center gap-2", children: [
                    i.category && /* @__PURE__ */ e("span", { className: "rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-[var(--sg-accent-mint)] font-bold", children: i.category }),
                    /* @__PURE__ */ e("span", { className: "text-xs font-medium", children: i.label })
                  ] }),
                  i.hint && /* @__PURE__ */ e("kbd", { className: "rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-slate-300", children: i.hint })
                ]
              },
              i.id
            )) })
          ]
        }
      )
    }
  );
}, Ze = ({ rows: t }) => /* @__PURE__ */ e("div", { className: "rounded-[24px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] overflow-hidden shadow-[var(--sg-shadow-bento)] w-full", children: /* @__PURE__ */ l("table", { className: "w-full text-left border-collapse", children: [
  /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ l("tr", { className: "bg-[var(--sg-bg-surface-subtle)] text-[11px] font-bold text-[var(--sg-text-secondary)]", children: [
    /* @__PURE__ */ e("th", { className: "py-2.5 px-4", children: "程式 / 規則名稱" }),
    /* @__PURE__ */ e("th", { className: "py-2.5 px-3", children: "分類" }),
    /* @__PURE__ */ e("th", { className: "py-2.5 px-3", children: "今日累積" }),
    /* @__PURE__ */ e("th", { className: "py-2.5 px-4 text-right", children: "狀態" })
  ] }) }),
  /* @__PURE__ */ e("tbody", { className: "divide-y divide-[var(--sg-border-subtle)]/70 text-xs", children: t.map((r) => /* @__PURE__ */ l("tr", { className: "hover:bg-[var(--sg-bg-canvas)]/60 transition-colors", children: [
    /* @__PURE__ */ e("td", { className: "py-2.5 px-4 font-bold text-[var(--sg-text-primary)]", children: r.name }),
    /* @__PURE__ */ e("td", { className: "py-2.5 px-3 text-[var(--sg-text-secondary)]", children: r.category }),
    /* @__PURE__ */ e("td", { className: "py-2.5 px-3 sg-tabular font-semibold text-[var(--sg-text-primary)]", children: r.duration }),
    /* @__PURE__ */ e("td", { className: "py-2.5 px-4 text-right", children: /* @__PURE__ */ e(M, { tone: r.tone, label: r.status }) })
  ] }, r.id)) })
] }) }), He = ({ totalPages: t, currentPage: r, onChange: a }) => /* @__PURE__ */ l("div", { className: "inline-flex items-center gap-1.5 rounded-full bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-1", children: [
  /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      disabled: r <= 1,
      onClick: () => a(r - 1),
      className: "w-7 h-7 rounded-full text-xs font-bold text-[var(--sg-text-secondary)] disabled:opacity-35 hover:bg-[var(--sg-bg-canvas)] cursor-pointer",
      children: "‹"
    }
  ),
  Array.from({ length: t }, (s, n) => n + 1).map((s) => {
    const n = s === r;
    return /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        "aria-label": `Page ${s}`,
        onClick: () => a(s),
        className: c(
          "w-7 h-7 rounded-full text-xs font-bold sg-tabular transition-colors cursor-pointer",
          n ? "bg-[var(--sg-bg-navy)] text-white" : "text-[var(--sg-text-secondary)] hover:bg-[var(--sg-bg-canvas)]"
        ),
        children: s
      },
      s
    );
  }),
  /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      disabled: r >= t,
      onClick: () => a(r + 1),
      className: "w-7 h-7 rounded-full text-xs font-bold text-[var(--sg-text-secondary)] disabled:opacity-35 hover:bg-[var(--sg-bg-canvas)] cursor-pointer",
      children: "›"
    }
  )
] }), Ke = ({ items: t }) => /* @__PURE__ */ e("div", { className: "space-y-4", children: t.map((r, a) => /* @__PURE__ */ l("div", { className: "flex gap-3", children: [
  /* @__PURE__ */ l("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ e(L, { shape: r.shape ?? (a === 0 ? "star" : a === t.length - 1 ? "hex" : "circle"), size: 24 }),
    a < t.length - 1 && /* @__PURE__ */ e("span", { className: "w-px flex-1 border-l-2 border-dashed border-[var(--sg-border-subtle)] my-1" })
  ] }),
  /* @__PURE__ */ l("div", { className: "pb-2", children: [
    /* @__PURE__ */ l("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ e("span", { className: "sg-tabular text-[11px] font-bold text-[var(--sg-accent-azure)]", children: r.time }),
      /* @__PURE__ */ e("span", { className: "text-xs font-bold text-[var(--sg-text-primary)]", children: r.title })
    ] }),
    r.detail && /* @__PURE__ */ e("p", { className: "text-[11px] text-[var(--sg-text-secondary)] mt-0.5", children: r.detail })
  ] })
] }, `${r.time}-${a}`)) }), Ue = ({ selectedRange: t, onChange: r }) => {
  const a = Array.from({ length: 14 }, (i, d) => d + 1), [s, n] = t, o = (i) => {
    i < s || s !== n ? r([i, i]) : r([s, i]);
  };
  return /* @__PURE__ */ l("div", { className: "rounded-[22px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-4 shadow-[var(--sg-shadow-bento)] space-y-3 w-[270px]", children: [
    /* @__PURE__ */ l("div", { className: "flex items-center justify-between text-xs font-bold", children: [
      /* @__PURE__ */ e("span", { children: "2026 年 12 月" }),
      /* @__PURE__ */ l("span", { className: "rounded-full bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)] px-2.5 py-0.5 text-[10px] sg-tabular", children: [
        s,
        "日 – ",
        n,
        "日"
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "grid grid-cols-7 gap-1 text-center", children: a.map((i) => {
      const d = i === s || i === n, g = i > s && i < n;
      return /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => o(i),
          className: c(
            "h-8 rounded-full text-xs sg-tabular font-bold transition-colors cursor-pointer",
            d ? "bg-[var(--sg-accent-azure)] text-white" : g ? "bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)]" : "text-[var(--sg-text-primary)] hover:bg-[var(--sg-bg-canvas)]"
          ),
          children: i
        },
        i
      );
    }) })
  ] });
}, qe = ({ triggerLabel: t = "更多操作", actions: r }) => {
  const [a, s] = f(!1);
  return /* @__PURE__ */ l("div", { className: "relative inline-block", children: [
    /* @__PURE__ */ l(N, { size: "sm", variant: "ghost", onClick: () => s((n) => !n), children: [
      t,
      " ▾"
    ] }),
    a && /* @__PURE__ */ e("div", { className: "absolute right-0 mt-2 z-30 min-w-[168px] rounded-[18px] bg-[var(--sg-bg-surface)] border border-[var(--sg-border-subtle)] p-1.5 shadow-[var(--sg-shadow-navy)]", children: r.map((n) => /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        onClick: () => {
          n.onClick(), s(!1);
        },
        className: c(
          "w-full rounded-[12px] px-3 py-1.5 text-left text-xs font-medium hover:bg-[var(--sg-bg-canvas)] transition-colors cursor-pointer",
          n.danger ? "text-[var(--sg-accent-coral)] font-bold" : "text-[var(--sg-text-primary)]"
        ),
        children: n.label
      },
      n.label
    )) })
  ] });
}, Ye = ({
  name: t,
  cssVar: r,
  value: a,
  darkText: s = !1
}) => {
  const [n, o] = f(!1);
  return /* @__PURE__ */ l(
    "button",
    {
      type: "button",
      onClick: async () => {
        var d;
        try {
          await ((d = navigator.clipboard) == null ? void 0 : d.writeText(`var(${r})`));
        } catch {
        }
        o(!0), setTimeout(() => o(!1), 1200);
      },
      className: c(
        "rounded-[18px] p-3.5 h-20 flex flex-col justify-between text-left border transition-transform hover:-translate-y-0.5 cursor-pointer",
        s ? "text-white border-white/10" : "text-[var(--sg-text-primary)] border-[var(--sg-border-subtle)]"
      ),
      style: { backgroundColor: a },
      children: [
        /* @__PURE__ */ l("div", { className: "flex items-center justify-between gap-2 w-full", children: [
          /* @__PURE__ */ e("span", { className: "text-[11px] font-bold", children: t }),
          /* @__PURE__ */ e("span", { className: "text-[10px] opacity-80", children: n ? "已複製!" : "Copy" })
        ] }),
        /* @__PURE__ */ e("span", { className: "text-[10px] font-mono opacity-85", children: a })
      ]
    }
  );
}, ae = [
  { id: "story", label: "幾何群島 × 鋼筆" },
  { id: "vector", label: "極簡鋼筆留白" },
  { id: "neon", label: "霓虹流光撞色" }
], se = ({
  version: t = "1.5",
  variant: r,
  onVariantChange: a,
  allowVariantSwitch: s = !1,
  editionLabel: n = "SOFT-GEO DESIGN SYSTEM",
  subtitle: o = "5 Editions · 4 Kinetic Presets · Vector Bento",
  className: i
}) => {
  const [d, g] = f("story"), u = r ?? d, b = V().replace(/:/g, ""), v = (p) => {
    r || g(p), a == null || a(p);
  };
  return /* @__PURE__ */ l(
    "div",
    {
      className: c(
        "relative w-full overflow-hidden select-none",
        u === "vector" ? "bg-[#F8E5CA]" : "bg-[#0E172A]",
        i
      ),
      children: [
        u === "story" && /* @__PURE__ */ l("svg", { viewBox: "0 0 920 280", className: "w-full aspect-[920/280] min-h-[215px] max-h-[345px] block", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true", children: [
          /* @__PURE__ */ l("defs", { children: [
            /* @__PURE__ */ l("linearGradient", { id: `${b}-sky`, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
              /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#0D162B" }),
              /* @__PURE__ */ e("stop", { offset: "52%", stopColor: "#1A2C54" }),
              /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#164E63" })
            ] }),
            /* @__PURE__ */ l("linearGradient", { id: `${b}-wave1`, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
              /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#2DD4BF", stopOpacity: "0.48" }),
              /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#3B5BFF", stopOpacity: "0.34" })
            ] }),
            /* @__PURE__ */ l("linearGradient", { id: `${b}-num`, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
              /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#FFF7ED" }),
              /* @__PURE__ */ e("stop", { offset: "42%", stopColor: "#FDE68A" }),
              /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#FB7185" })
            ] }),
            /* @__PURE__ */ l("linearGradient", { id: `${b}-frame`, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
              /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#1E293B", stopOpacity: "0.88" }),
              /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0F172A", stopOpacity: "0.92" })
            ] })
          ] }),
          /* @__PURE__ */ e("rect", { width: "920", height: "280", fill: `url(#${b}-sky)` }),
          /* @__PURE__ */ e("circle", { cx: "150", cy: "48", r: "95", fill: "#3B5BFF", fillOpacity: "0.18" }),
          /* @__PURE__ */ e("circle", { cx: "760", cy: "58", r: "120", fill: "#2DD4BF", fillOpacity: "0.16" }),
          /* @__PURE__ */ e("circle", { cx: "480", cy: "245", r: "145", fill: "#FB7185", fillOpacity: "0.14" }),
          /* @__PURE__ */ e("path", { d: "M0 198 C135 162, 260 225, 420 190 C585 152, 725 220, 920 175 L920 280 L0 280 Z", fill: `url(#${b}-wave1)` }),
          /* @__PURE__ */ e("path", { d: "M0 228 C190 250, 355 198, 550 226 C720 250, 825 210, 920 225 L920 280 L0 280 Z", fill: "#0F172A", fillOpacity: "0.72" }),
          /* @__PURE__ */ e(
            "path",
            {
              d: "M46 196 C150 96, 290 232, 438 118 C510 62, 576 92, 620 132",
              fill: "none",
              stroke: "#FBBF24",
              strokeWidth: "4.5",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ e(
            "path",
            {
              d: "M46 164 C168 232, 286 78, 466 154",
              fill: "none",
              stroke: "#5EEAD4",
              strokeWidth: "2.5",
              strokeDasharray: "6 6",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ e("line", { x1: "210", y1: "68", x2: "365", y2: "112", stroke: "#93C5FD", strokeWidth: "1.5", strokeDasharray: "4 4" }),
          /* @__PURE__ */ e("circle", { cx: "210", cy: "68", r: "5", fill: "#0F172A", stroke: "#5EEAD4", strokeWidth: "2.5" }),
          /* @__PURE__ */ e("circle", { cx: "365", cy: "112", r: "5", fill: "#0F172A", stroke: "#5EEAD4", strokeWidth: "2.5" }),
          /* @__PURE__ */ e("rect", { x: "282", y: "84", width: "12", height: "12", rx: "3", transform: "rotate(45 288 90)", fill: "#FB7185", stroke: "#FFFFFF", strokeWidth: "2" }),
          /* @__PURE__ */ l("g", { transform: "translate(414, 72) rotate(-24)", children: [
            /* @__PURE__ */ e("path", { d: "M22 0 L42 36 L29 52 L15 52 L2 36 Z", fill: "#F8FAFC", stroke: "#1E293B", strokeWidth: "2.5" }),
            /* @__PURE__ */ e("line", { x1: "22", y1: "0", x2: "22", y2: "27", stroke: "#3B5BFF", strokeWidth: "2.5" }),
            /* @__PURE__ */ e("circle", { cx: "22", cy: "29", r: "3.5", fill: "#3B5BFF" }),
            /* @__PURE__ */ e("rect", { x: "13", y: "52", width: "18", height: "10", rx: "3", fill: "#FBBF24" })
          ] }),
          /* @__PURE__ */ l("g", { transform: "translate(76, 68)", children: [
            /* @__PURE__ */ e("rect", { x: "0", y: "0", width: "134", height: "124", rx: "34", fill: "#FFFFFF", fillOpacity: "0.11", stroke: "#FFFFFF", strokeOpacity: "0.22", strokeWidth: "2" }),
            /* @__PURE__ */ l("g", { transform: "translate(19, 21)", children: [
              /* @__PURE__ */ e(
                "path",
                {
                  d: "M24 72C11.8497 72 2 62.1503 2 50C2 39.2 9.8 30.2 20.1 28.4C23.5 14.5 36.1 4 51 4C68.6731 4 83 18.3269 83 36C83 36.5 83 37 82.9 37.5C89.9 40.3 94 47.1 94 55C94 64.3888 86.3888 72 77 72H24Z",
                  fill: "#FFFFFF"
                }
              ),
              /* @__PURE__ */ e("path", { d: "M33 44C35 39.5 41 39.5 43 44", stroke: "#151D2E", strokeWidth: "4", strokeLinecap: "round" }),
              /* @__PURE__ */ e("path", { d: "M53 44C55 39.5 61 39.5 63 44", stroke: "#151D2E", strokeWidth: "4", strokeLinecap: "round" }),
              /* @__PURE__ */ e("path", { d: "M44 54C46.5 57 50.5 57 53 54", stroke: "#3B5BFF", strokeWidth: "3.2", strokeLinecap: "round" })
            ] }),
            /* @__PURE__ */ e("circle", { cx: "118", cy: "18", r: "7", fill: "#FBBF24" }),
            /* @__PURE__ */ e("rect", { x: "-8", y: "96", width: "18", height: "18", rx: "6", transform: "rotate(-14 1 105)", fill: "#2DD4BF" })
          ] }),
          /* @__PURE__ */ e("path", { d: "M320 42 L324 51 L333 55 L324 59 L320 68 L316 59 L307 55 L316 51 Z", fill: "#FDE68A" }),
          /* @__PURE__ */ e("circle", { cx: "515", cy: "195", r: "5", fill: "#2DD4BF", fillOpacity: "0.85" }),
          /* @__PURE__ */ l("g", { transform: "translate(534, 24)", children: [
            /* @__PURE__ */ e("rect", { x: "0", y: "0", width: "352", height: "232", rx: "34", fill: `url(#${b}-frame)`, stroke: "#FFFFFF", strokeOpacity: "0.22", strokeWidth: "2" }),
            /* @__PURE__ */ e("circle", { cx: "24", cy: "24", r: "5", fill: "#2DD4BF" }),
            /* @__PURE__ */ e("circle", { cx: "42", cy: "24", r: "5", fill: "#FB7185" }),
            /* @__PURE__ */ e("circle", { cx: "60", cy: "24", r: "5", fill: "#FBBF24" }),
            /* @__PURE__ */ e(
              "text",
              {
                x: "82",
                y: "28",
                fill: "#CBD5E1",
                fontSize: "11.5",
                fontWeight: "800",
                letterSpacing: "2.4",
                fontFamily: "system-ui, -apple-system, sans-serif",
                children: n
              }
            ),
            /* @__PURE__ */ e(
              "text",
              {
                x: "180",
                y: "162",
                textAnchor: "middle",
                fill: "#020617",
                fillOpacity: "0.65",
                fontSize: "132",
                fontWeight: "900",
                letterSpacing: "-5",
                fontFamily: "'Segoe UI Black', 'Arial Black', Georgia, serif",
                children: t
              }
            ),
            /* @__PURE__ */ e(
              "text",
              {
                x: "175",
                y: "156",
                textAnchor: "middle",
                fill: `url(#${b}-num)`,
                stroke: "#FFFFFF",
                strokeOpacity: "0.32",
                strokeWidth: "1.5",
                fontSize: "132",
                fontWeight: "900",
                letterSpacing: "-5",
                fontFamily: "'Segoe UI Black', 'Arial Black', Georgia, serif",
                children: t
              }
            ),
            /* @__PURE__ */ e("rect", { x: "18", y: "182", width: "316", height: "30", rx: "15", fill: "#3B5BFF" }),
            /* @__PURE__ */ e(
              "text",
              {
                x: "176",
                y: "201",
                textAnchor: "middle",
                fill: "#FFFFFF",
                fontSize: "10.8",
                fontWeight: "800",
                letterSpacing: "1.1",
                fontFamily: "system-ui, -apple-system, sans-serif",
                children: o
              }
            )
          ] })
        ] }),
        u === "vector" && /* @__PURE__ */ l("svg", { viewBox: "0 0 920 280", className: "w-full aspect-[920/280] min-h-[215px] max-h-[345px] block", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true", children: [
          /* @__PURE__ */ e("rect", { width: "920", height: "280", fill: "#FFFBF4" }),
          /* @__PURE__ */ e("rect", { width: "340", height: "280", fill: "#F8DEC0" }),
          /* @__PURE__ */ e("line", { x1: "0", y1: "242", x2: "920", y2: "242", stroke: "#151D2E", strokeWidth: "2.5" }),
          /* @__PURE__ */ l("g", { transform: "translate(32, 26)", children: [
            /* @__PURE__ */ e("rect", { x: "0", y: "0", width: "44", height: "44", rx: "14", fill: "#151D2E" }),
            /* @__PURE__ */ e("path", { d: "M13 30C9 30 6 27 6 23C6 19.5 8.5 16.6 12 16C13.1 11.4 17.2 8 22 8C27.8 8 32.5 12.7 32.5 18.5C32.5 18.7 32.5 18.8 32.5 19C34.8 19.9 36.2 22.1 36.2 24.7C36.2 27.8 33.7 30 30.6 30H13Z", fill: "#FFFFFF" }),
            /* @__PURE__ */ e("text", { x: "58", y: "21", fill: "#151D2E", fontSize: "22", fontWeight: "900", letterSpacing: "1.4", fontFamily: "Georgia, serif", children: "SOFT-GEO" }),
            /* @__PURE__ */ e("text", { x: "58", y: "40", fill: "#475569", fontSize: "13", fontStyle: "italic", fontFamily: "Georgia, serif", children: "Design System · Compose Freely." })
          ] }),
          /* @__PURE__ */ l("g", { transform: "translate(88, 128)", children: [
            /* @__PURE__ */ e("line", { x1: "0", y1: "88", x2: "215", y2: "-10", stroke: "#151D2E", strokeWidth: "14", strokeLinecap: "round" }),
            /* @__PURE__ */ e("path", { d: "M210 -12 L248 -28 L225 4 Z", fill: "#151D2E" }),
            /* @__PURE__ */ e("circle", { cx: "215", cy: "-10", r: "4", fill: "#FFFBF4" }),
            /* @__PURE__ */ e("circle", { cx: "78", cy: "18", r: "14", fill: "#151D2E" }),
            /* @__PURE__ */ e("path", { d: "M62 42 L95 42 L104 88 L56 88 Z", fill: "#151D2E" }),
            /* @__PURE__ */ e("rect", { x: "64", y: "88", width: "11", height: "26", rx: "4", fill: "#151D2E" }),
            /* @__PURE__ */ e("rect", { x: "85", y: "88", width: "11", height: "26", rx: "4", fill: "#151D2E" })
          ] }),
          /* @__PURE__ */ l("g", { stroke: "#151D2E", fill: "none", strokeLinecap: "round", children: [
            /* @__PURE__ */ e("path", { d: "M430 242 C430 170, 435 120, 425 56", strokeWidth: "2.5" }),
            /* @__PURE__ */ e("path", { d: "M428 164 C382 148, 368 106, 396 86 C416 72, 424 106, 405 110", strokeWidth: "2.2" }),
            /* @__PURE__ */ e("path", { d: "M430 132 C475 112, 495 72, 468 54 C448 40, 442 74, 460 78", strokeWidth: "2.2" }),
            /* @__PURE__ */ e("path", { d: "M430 198 C508 188, 534 114, 586 122 C634 130, 616 196, 672 204", strokeWidth: "2", strokeDasharray: "5 5" })
          ] }),
          /* @__PURE__ */ e("circle", { cx: "586", cy: "122", r: "5", fill: "#3B5BFF", stroke: "#151D2E", strokeWidth: "2" }),
          /* @__PURE__ */ e("rect", { x: "420", y: "50", width: "10", height: "10", rx: "2", fill: "#2DD4BF", stroke: "#151D2E", strokeWidth: "2" }),
          /* @__PURE__ */ e(
            "text",
            {
              x: "768",
              y: "188",
              textAnchor: "middle",
              fill: "#F1D6B6",
              fontSize: "158",
              fontWeight: "900",
              letterSpacing: "-7",
              fontFamily: "Georgia, serif",
              children: t
            }
          ),
          /* @__PURE__ */ e(
            "text",
            {
              x: "762",
              y: "182",
              textAnchor: "middle",
              fill: "#151D2E",
              fontSize: "158",
              fontWeight: "900",
              letterSpacing: "-7",
              fontFamily: "Georgia, serif",
              children: t
            }
          ),
          /* @__PURE__ */ e(
            "text",
            {
              x: "762",
              y: "222",
              textAnchor: "middle",
              fill: "#3B5BFF",
              fontSize: "13",
              fontWeight: "800",
              letterSpacing: "3",
              fontFamily: "system-ui, sans-serif",
              children: n
            }
          )
        ] }),
        u === "neon" && /* @__PURE__ */ l("svg", { viewBox: "0 0 920 280", className: "w-full aspect-[920/280] min-h-[215px] max-h-[345px] block", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true", children: [
          /* @__PURE__ */ e("defs", { children: /* @__PURE__ */ l("linearGradient", { id: `${b}-neonbg`, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
            /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#F59E0B" }),
            /* @__PURE__ */ e("stop", { offset: "55%", stopColor: "#FB7185" }),
            /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0D9488" })
          ] }) }),
          /* @__PURE__ */ e("rect", { width: "920", height: "280", fill: `url(#${b}-neonbg)` }),
          /* @__PURE__ */ e("polygon", { points: "0,190 920,40 920,96 0,248", fill: "#151D2E", fillOpacity: "0.88" }),
          /* @__PURE__ */ e("polygon", { points: "0,256 920,108 920,132 0,280", fill: "#FDE68A", fillOpacity: "0.9" }),
          /* @__PURE__ */ e("polygon", { points: "480,0 920,0 920,280 310,280", fill: "#0F172A", fillOpacity: "0.28" }),
          /* @__PURE__ */ e("circle", { cx: "520", cy: "140", r: "108", fill: "none", stroke: "#FFFFFF", strokeOpacity: "0.45", strokeWidth: "2.5", strokeDasharray: "10 8" }),
          /* @__PURE__ */ e("circle", { cx: "520", cy: "140", r: "76", fill: "#151D2E", fillOpacity: "0.72", stroke: "#2DD4BF", strokeWidth: "4" }),
          /* @__PURE__ */ l("g", { transform: "translate(472, 98)", children: [
            /* @__PURE__ */ e(
              "path",
              {
                d: "M24 72C11.8497 72 2 62.1503 2 50C2 39.2 9.8 30.2 20.1 28.4C23.5 14.5 36.1 4 51 4C68.6731 4 83 18.3269 83 36C83 36.5 83 37 82.9 37.5C89.9 40.3 94 47.1 94 55C94 64.3888 86.3888 72 77 72H24Z",
                fill: "#FFFFFF"
              }
            ),
            /* @__PURE__ */ e("rect", { x: "34", y: "40", width: "6", height: "12", rx: "3", fill: "#151D2E" }),
            /* @__PURE__ */ e("rect", { x: "54", y: "40", width: "6", height: "12", rx: "3", fill: "#151D2E" })
          ] }),
          /* @__PURE__ */ e(
            "text",
            {
              x: "48",
              y: "148",
              fill: "#151D2E",
              fontSize: "148",
              fontWeight: "900",
              letterSpacing: "-6",
              fontFamily: "'Segoe UI Black', 'Arial Black', sans-serif",
              children: t
            }
          ),
          /* @__PURE__ */ e(
            "text",
            {
              x: "42",
              y: "142",
              fill: "#FFFFFF",
              stroke: "#151D2E",
              strokeWidth: "3",
              fontSize: "148",
              fontWeight: "900",
              letterSpacing: "-6",
              fontFamily: "'Segoe UI Black', 'Arial Black', sans-serif",
              children: t
            }
          ),
          /* @__PURE__ */ e("rect", { x: "42", y: "158", width: "292", height: "26", rx: "13", fill: "#151D2E", stroke: "#FDE68A", strokeOpacity: "0.4", strokeWidth: "1.2" }),
          /* @__PURE__ */ l(
            "text",
            {
              x: "188",
              y: "175",
              textAnchor: "middle",
              fill: "#FEF3C7",
              fontSize: "12",
              fontWeight: "800",
              letterSpacing: "2",
              fontFamily: "system-ui, sans-serif",
              children: [
                n,
                " · KINETICS"
              ]
            }
          )
        ] }),
        s && /* @__PURE__ */ e("div", { className: "absolute bottom-3 left-3 z-10 inline-flex flex-wrap items-center gap-1.5 rounded-full bg-[#0F172A]/75 backdrop-blur-md border border-white/15 p-1", children: ae.map((p) => {
          const w = u === p.id;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-pressed": w,
              onClick: () => v(p.id),
              className: c(
                "rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer",
                w ? "bg-white text-[#151D2E]" : "text-slate-200 hover:text-white"
              ),
              children: p.label
            },
            p.id
          );
        }) })
      ]
    }
  );
}, le = [
  { id: "focus", title: "Focus Studio · 專注控制台", desc: "雲霧淺底與夜藍對比卡片，適合本地工具與工作效率台。" },
  { id: "night-ops", title: "Night Ops · AI 與夜間數據面板", desc: "深墨暗夜底色配霓虹青靛強調色，長時間盯盤不刺眼。" },
  { id: "creative", title: "Creative Brand · 品牌官網展示", desc: "暖白奶油配珊瑚與彈性回饋動效，呈現潮流設計質感。" },
  { id: "editorial", title: "Editorial Ink · 技術文件與後台", desc: "冷白高清晰排版節奏，聚焦文件閱讀與系統配置。" }
], Xe = ({
  open: t,
  onClose: r,
  version: a = "1.5",
  initialVariant: s = "story",
  edition: n,
  onEditionChange: o,
  motion: i,
  onMotionChange: d,
  showOnStartup: g = !0,
  onShowOnStartupChange: u,
  onQuickStart: b,
  primaryActionLabel: v = "進入展示站",
  repoUrl: p = "https://github.com/O-O1112/soft-geo",
  figmaUrl: w = _.fileUrl,
  extraSettingsSlot: C
}) => {
  const [F, O] = f("setup"), [W, j] = f(s);
  return y(() => {
    if (!t) return;
    const h = (m) => {
      m.key === "Escape" && r();
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [t, r]), t ? /* @__PURE__ */ e(
    "div",
    {
      className: "fixed inset-0 z-50 bg-[#0B1120]/65 backdrop-blur-sm flex items-center justify-center p-4",
      onClick: r,
      children: /* @__PURE__ */ l(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": `Soft-Geo ${a} Welcome`,
          onClick: (h) => h.stopPropagation(),
          className: "w-full max-w-[780px] rounded-[28px] bg-[var(--sg-bg-surface)] text-[var(--sg-text-primary)] shadow-[var(--sg-shadow-navy)] border border-[var(--sg-border-subtle)] overflow-hidden sg-anim-pop flex flex-col",
          children: [
            /* @__PURE__ */ l("div", { className: "relative", children: [
              /* @__PURE__ */ e(
                se,
                {
                  version: a,
                  variant: W,
                  onVariantChange: j,
                  allowVariantSwitch: !0,
                  editionLabel: `SOFT-GEO · VERSION ${a}`,
                  subtitle: "5 EDITIONS · 4 KINETICS · BENTO SYSTEM"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: r,
                  "aria-label": "關閉歡迎視窗",
                  className: "absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-[#0F172A]/65 hover:bg-[#0F172A]/85 text-white text-xs font-bold flex items-center justify-center border border-white/20 cursor-pointer",
                  children: "✕"
                }
              )
            ] }),
            /* @__PURE__ */ l("div", { className: "px-6 py-3 bg-[var(--sg-bg-canvas)] border-b border-[var(--sg-border-subtle)] flex items-center justify-between gap-3 flex-wrap", children: [
              /* @__PURE__ */ e(
                J,
                {
                  activeId: F,
                  onChange: (h) => O(h),
                  tabs: [
                    { id: "setup", label: "快速設定" },
                    { id: "about", label: `關於 ${a}` },
                    { id: "start", label: "開始創作" }
                  ]
                }
              ),
              /* @__PURE__ */ l("span", { className: "text-xs font-bold text-[var(--sg-text-secondary)]", children: [
                "Soft-Geo UI/UX · Release ",
                a
              ] })
            ] }),
            /* @__PURE__ */ l("div", { className: "p-6 space-y-5 min-h-[250px] max-h-[48vh] overflow-y-auto", children: [
              F === "setup" && /* @__PURE__ */ l("div", { className: "space-y-4 text-sm", children: [
                /* @__PURE__ */ l("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [
                  /* @__PURE__ */ l("div", { children: [
                    /* @__PURE__ */ e("div", { className: "font-bold", children: "場景主題外觀 (Edition Pack)" }),
                    /* @__PURE__ */ e("div", { className: "text-xs text-[var(--sg-text-secondary)]", children: "切換後即時套用對應色板、圓角階層與對比度" })
                  ] }),
                  /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5", children: R.map((h) => {
                    const m = h.id === n;
                    return /* @__PURE__ */ l(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          o(h.id), d(h.defaultMotion);
                        },
                        className: c(
                          "rounded-full px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 border cursor-pointer transition-colors",
                          m ? "bg-[var(--sg-accent-azure)] border-[var(--sg-accent-azure)] text-white" : "bg-[var(--sg-bg-canvas)] border-[var(--sg-border-subtle)] text-[var(--sg-text-primary)]"
                        ),
                        children: [
                          /* @__PURE__ */ e("span", { className: "w-2.5 h-2.5 rounded-full border border-white/70", style: { backgroundColor: h.previewColors[2] } }),
                          /* @__PURE__ */ e("span", { children: h.name })
                        ]
                      },
                      h.id
                    );
                  }) })
                ] }),
                /* @__PURE__ */ l("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[var(--sg-border-subtle)] pt-4", children: [
                  /* @__PURE__ */ l("div", { children: [
                    /* @__PURE__ */ e("div", { className: "font-bold", children: "幾何物理動效 (Motion Preset)" }),
                    /* @__PURE__ */ e("div", { className: "text-xs text-[var(--sg-text-secondary)]", children: "選擇 Elastic 彈性回彈、Playful 輕快跳躍或極簡靜止" })
                  ] }),
                  /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5", children: $.map((h) => {
                    const m = h.id === i;
                    return /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        onClick: () => d(h.id),
                        className: c(
                          "rounded-full px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors",
                          m ? "bg-[var(--sg-bg-navy)] text-white" : "bg-[var(--sg-bg-canvas)] text-[var(--sg-text-secondary)] hover:text-[var(--sg-text-primary)]"
                        ),
                        children: h.label
                      },
                      h.id
                    );
                  }) })
                ] }),
                C && /* @__PURE__ */ e("div", { className: "border-t border-[var(--sg-border-subtle)] pt-4", children: C })
              ] }),
              F === "about" && /* @__PURE__ */ l("div", { className: "space-y-4 text-sm leading-relaxed", children: [
                /* @__PURE__ */ l("p", { className: "text-[var(--sg-text-secondary)]", children: [
                  /* @__PURE__ */ l("strong", { className: "text-[var(--sg-text-primary)]", children: [
                    "Soft-Geo ",
                    a
                  ] }),
                  " 延續「柔霧幾何 Bento 卡片 × 可切換場景包」設計語言，本次正式納入版本藝術歡迎系統與巨型版本識別徽章，讓桌面端與網頁應用具備像經典創意軟體般的啟動儀式感。"
                ] }),
                /* @__PURE__ */ l("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ l(
                    "a",
                    {
                      href: p,
                      target: "_blank",
                      rel: "noreferrer",
                      className: "rounded-[20px] bg-[var(--sg-bg-canvas)] border border-[var(--sg-border-subtle)] p-4 hover:border-[var(--sg-accent-azure)] transition-colors block",
                      children: [
                        /* @__PURE__ */ e("div", { className: "font-bold text-[var(--sg-text-primary)]", children: "GitHub 開源套件庫 ↗" }),
                        /* @__PURE__ */ e("div", { className: "text-xs text-[var(--sg-text-secondary)] mt-1", children: "npx CLI 零設定初始化、純 CSS Drop-In 與完整 React 組件匯出" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ l(
                    "a",
                    {
                      href: w,
                      target: "_blank",
                      rel: "noreferrer",
                      className: "rounded-[20px] bg-[var(--sg-bg-canvas)] border border-[var(--sg-border-subtle)] p-4 hover:border-[var(--sg-accent-azure)] transition-colors block",
                      children: [
                        /* @__PURE__ */ e("div", { className: "font-bold text-[var(--sg-text-primary)]", children: "Figma 設計規範母版 ↗" }),
                        /* @__PURE__ */ e("div", { className: "text-xs text-[var(--sg-text-secondary)] mt-1", children: "29 組 Bento 元件庫、100 個 Variants 與完整 CSS Tokens 對應" })
                      ]
                    }
                  )
                ] })
              ] }),
              F === "start" && /* @__PURE__ */ e("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: le.map((h) => /* @__PURE__ */ l(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    o(h.id), b == null || b(h.id), r();
                  },
                  className: "rounded-[20px] bg-[var(--sg-bg-canvas)] border border-[var(--sg-border-subtle)] p-4 text-left hover:border-[var(--sg-accent-azure)] transition-colors cursor-pointer",
                  children: [
                    /* @__PURE__ */ e("div", { className: "text-sm font-bold text-[var(--sg-text-primary)]", children: h.title }),
                    /* @__PURE__ */ e("div", { className: "text-xs text-[var(--sg-text-secondary)] mt-1", children: h.desc })
                  ]
                },
                h.id
              )) })
            ] }),
            /* @__PURE__ */ l("div", { className: "px-6 py-4 bg-[var(--sg-bg-canvas)] border-t border-[var(--sg-border-subtle)] flex items-center justify-between gap-4", children: [
              u ? /* @__PURE__ */ e(
                re,
                {
                  checked: g,
                  onChange: u,
                  label: "每次啟動時顯示"
                }
              ) : /* @__PURE__ */ l("span", { className: "text-xs font-medium text-[var(--sg-text-secondary)]", children: [
                "MIT Open Source · Soft-Geo ",
                a
              ] }),
              /* @__PURE__ */ e(N, { variant: "primary", onClick: r, children: v })
            ] })
          ]
        }
      )
    }
  ) : null;
};
export {
  Pe as AlertBanner,
  Le as AppUsageBar,
  be as BentoCard,
  Ze as BentoTable,
  N as ButtonPill,
  re as CheckboxControl,
  xe as Chip,
  $e as CommandPalette,
  Ue as DateRangePicker,
  ye as DonutGauge,
  Ve as EmptyState,
  _e as GeoAccordion,
  k as GeoAvatar,
  me as GeoBreadcrumbs,
  ue as GeoContainer,
  Re as GeoDrawer,
  he as GeoIconButton,
  pe as GeoModal,
  fe as GeoNavbar,
  He as GeoPagination,
  L as GeoShape,
  ve as GeoSidebarRail,
  J as GeoTabs,
  Ke as GeoTimeline,
  Ge as GeoTooltip,
  ze as InputField,
  Ie as LinearProgress,
  Be as ListRow,
  S as MascotCloud,
  De as OnboardingStepper,
  Oe as PinCodeInput,
  qe as PopoverMenu,
  Me as RadioControl,
  R as SOFT_GEO_EDITIONS,
  _ as SOFT_GEO_FIGMA,
  $ as SOFT_GEO_MOTIONS,
  ce as SOFT_GEO_RADII,
  ie as SOFT_GEO_TOKENS,
  Ae as SegmentedToggle,
  We as SelectDropdown,
  we as SemiArchGauge,
  Ee as SkeletonRow,
  je as SliderRuleCard,
  de as SoftGeoProvider,
  Xe as SoftGeoWelcomeModal,
  Fe as SparkBars,
  ke as StatKPI,
  M as StatusPill,
  Se as SwitchControl,
  Te as ToastBanner,
  Ye as TokenSwatchCard,
  ae as VERSION_SPLASH_VARIANTS,
  se as VersionSplashBanner,
  Ne as WaveBars,
  Ce as WeekStrip,
  ge as useSoftGeo
};
