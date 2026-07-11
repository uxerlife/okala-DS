import { useState } from "react";
import AccordionShowcase from "./AccordionShowcase";
import ButtonShowcase from "./ButtonShowcase";
import FabShowcase from "./FabShowcase";
import AddToCartShowcase from "./AddToCartShowcase";
import TooltipShowcase from "./TooltipShowcase";
import ToastShowcase from "./ToastShowcase";
import TextFieldShowcase from "./TextFieldShowcase";
import TagShowcase from "./TagShowcase";
import TabShowcase from "./TabShowcase";
import SwitchShowcase from "./SwitchShowcase";
import SnackbarShowcase from "./SnackbarShowcase";
import SearchShowcase from "./SearchShowcase";
import ProgressShowcase from "./ProgressShowcase";
import RadioShowcase from "./RadioShowcase";
import { NavBarsSection, NavDrawerSection } from "./NavigationShowcase";
import ListItemShowcase from "./ListItemShowcase";
import LabelShowcase from "./LabelShowcase";
import PriceShowcase from "./PriceShowcase";
import DividerShowcase from "./DividerShowcase";
import CheckboxShowcase from "./CheckboxShowcase";
import ChatShowcase from "./ChatShowcase";
import ChipsShowcase from "./ChipsShowcase";
import BackdropShowcase from "./BackdropShowcase";
import TableShowcase from "./TableShowcase";

// ── Types ──────────────────────────────────────────────────────────────────

type ColorSwatch = { name: string; value: string; text?: "light" | "dark" };
type TokenRow = { name: string; value: string; preview?: string };

// ── Color data ─────────────────────────────────────────────────────────────

const COLOR_PALETTES: { label: string; swatches: ColorSwatch[] }[] = [
  {
    label: "Primary (Red)",
    swatches: [
      { name: "50", value: "rgb(250,236,238)", text: "dark" },
      { name: "100", value: "rgb(252,219,224)", text: "dark" },
      { name: "200", value: "rgb(255,193,201)", text: "dark" },
      { name: "300", value: "rgb(255,155,170)", text: "dark" },
      { name: "400", value: "rgb(255,98,122)", text: "light" },
      { name: "500", value: "rgb(255,49,81)", text: "light" },
      { name: "600 ★", value: "rgb(240,20,54)", text: "light" },
      { name: "700", value: "rgb(202,11,41)", text: "light" },
      { name: "800", value: "rgb(167,13,37)", text: "light" },
      { name: "900", value: "rgb(138,18,37)", text: "light" },
    ],
  },
  {
    label: "Secondary (Teal)",
    swatches: [
      { name: "50", value: "rgb(229,248,248)", text: "dark" },
      { name: "100", value: "rgb(204,250,245)", text: "dark" },
      { name: "200", value: "rgb(123,236,227)", text: "dark" },
      { name: "300", value: "rgb(70,230,223)", text: "dark" },
      { name: "400", value: "rgb(28,220,217)", text: "dark" },
      { name: "500", value: "rgb(7,196,197)", text: "light" },
      { name: "600 ★", value: "rgb(2,160,164)", text: "light" },
      { name: "700", value: "rgb(7,121,126)", text: "light" },
      { name: "800", value: "rgb(11,96,100)", text: "light" },
      { name: "900", value: "rgb(14,80,83)", text: "light" },
    ],
  },
  {
    label: "Blue",
    swatches: [
      { name: "50", value: "rgb(235,246,255)", text: "dark" },
      { name: "100", value: "rgb(219,236,255)", text: "dark" },
      { name: "200", value: "rgb(190,220,255)", text: "dark" },
      { name: "300", value: "rgb(151,195,255)", text: "dark" },
      { name: "400", value: "rgb(110,159,255)", text: "light" },
      { name: "500", value: "rgb(77,123,255)", text: "light" },
      { name: "600", value: "rgb(40,78,254)", text: "light" },
      { name: "700", value: "rgb(33,64,225)", text: "light" },
      { name: "800", value: "rgb(30,56,181)", text: "light" },
      { name: "900", value: "rgb(33,55,142)", text: "light" },
    ],
  },
  {
    label: "Green",
    swatches: [
      { name: "50", value: "rgb(240,253,244)", text: "dark" },
      { name: "100", value: "rgb(221,251,230)", text: "dark" },
      { name: "200", value: "rgb(189,245,207)", text: "dark" },
      { name: "300", value: "rgb(137,236,171)", text: "dark" },
      { name: "400", value: "rgb(78,218,126)", text: "dark" },
      { name: "500 ★", value: "rgb(40,200,96)", text: "light" },
      { name: "600", value: "rgb(26,159,73)", text: "light" },
      { name: "700", value: "rgb(24,125,60)", text: "light" },
      { name: "800", value: "rgb(24,99,52)", text: "light" },
      { name: "900", value: "rgb(22,81,44)", text: "light" },
    ],
  },
  {
    label: "Orange",
    swatches: [
      { name: "50", value: "rgb(255,248,237)", text: "dark" },
      { name: "100", value: "rgb(255,240,212)", text: "dark" },
      { name: "200", value: "rgb(255,220,168)", text: "dark" },
      { name: "300", value: "rgb(255,194,113)", text: "dark" },
      { name: "400", value: "rgb(255,158,56)", text: "dark" },
      { name: "500 ★", value: "rgb(253,128,18)", text: "light" },
      { name: "600", value: "rgb(247,105,10)", text: "light" },
      { name: "700", value: "rgb(197,75,9)", text: "light" },
      { name: "800", value: "rgb(157,59,15)", text: "light" },
      { name: "900", value: "rgb(126,50,16)", text: "light" },
    ],
  },
  {
    label: "Yellow",
    swatches: [
      { name: "50", value: "rgb(253,251,225)", text: "dark" },
      { name: "100", value: "rgb(253,250,196)", text: "dark" },
      { name: "200", value: "rgb(255,238,144)", text: "dark" },
      { name: "300", value: "rgb(253,224,63)", text: "dark" },
      { name: "400", value: "rgb(255,215,56)", text: "dark" },
      { name: "500 ★", value: "rgb(255,200,1)", text: "dark" },
      { name: "600", value: "rgb(200,141,6)", text: "dark" },
      { name: "700", value: "rgb(160,101,8)", text: "light" },
      { name: "800", value: "rgb(132,80,15)", text: "light" },
      { name: "900", value: "rgb(112,65,19)", text: "light" },
    ],
  },
  {
    label: "Purple",
    swatches: [
      { name: "50", value: "rgb(245,243,255)", text: "dark" },
      { name: "100", value: "rgb(238,233,254)", text: "dark" },
      { name: "200", value: "rgb(222,214,254)", text: "dark" },
      { name: "300", value: "rgb(199,180,254)", text: "dark" },
      { name: "400", value: "rgb(170,138,251)", text: "light" },
      { name: "500", value: "rgb(148,96,248)", text: "light" },
      { name: "600 ★", value: "rgb(130,56,239)", text: "light" },
      { name: "700", value: "rgb(116,38,219)", text: "light" },
      { name: "800", value: "rgb(97,31,184)", text: "light" },
      { name: "900", value: "rgb(81,28,150)", text: "light" },
    ],
  },
  {
    label: "Pink",
    swatches: [
      { name: "50", value: "rgb(254,241,249)", text: "dark" },
      { name: "100", value: "rgb(254,229,245)", text: "dark" },
      { name: "200", value: "rgb(255,203,236)", text: "dark" },
      { name: "300", value: "rgb(255,161,221)", text: "dark" },
      { name: "400", value: "rgb(255,103,195)", text: "light" },
      { name: "500", value: "rgb(250,80,178)", text: "light" },
      { name: "600 ★", value: "rgb(234,24,134)", text: "light" },
      { name: "700", value: "rgb(204,10,107)", text: "light" },
      { name: "800", value: "rgb(168,12,88)", text: "light" },
      { name: "900", value: "rgb(140,15,75)", text: "light" },
    ],
  },
  {
    label: "Grayscale",
    swatches: [
      { name: "0 (white)", value: "rgb(255,255,255)", text: "dark" },
      { name: "50", value: "rgb(246,246,246)", text: "dark" },
      { name: "100", value: "rgb(231,231,231)", text: "dark" },
      { name: "200", value: "rgb(209,209,209)", text: "dark" },
      { name: "300", value: "rgb(176,176,176)", text: "dark" },
      { name: "400", value: "rgb(136,136,136)", text: "light" },
      { name: "500", value: "rgb(109,109,109)", text: "light" },
      { name: "600", value: "rgb(93,93,93)", text: "light" },
      { name: "700", value: "rgb(79,79,79)", text: "light" },
      { name: "800", value: "rgb(69,69,69)", text: "light" },
      { name: "900", value: "rgb(17,17,17)", text: "light" },
      { name: "1000 (black)", value: "rgb(0,0,0)", text: "light" },
    ],
  },
];

const SEMANTIC_COLORS: ColorSwatch[] = [
  { name: "Error (primary-600)", value: "rgb(240,20,54)", text: "light" },
  { name: "Success (green-500)", value: "rgb(40,200,96)", text: "light" },
  { name: "Warning (orange-500)", value: "rgb(253,128,18)", text: "light" },
  { name: "Info (blue-600)", value: "rgb(40,78,254)", text: "light" },
  { name: "Error subtle", value: "rgb(250,236,238)", text: "dark" },
  { name: "Success subtle", value: "rgb(229,248,248)", text: "dark" },
  { name: "Warning subtle", value: "rgb(255,248,237)", text: "dark" },
  { name: "Info subtle", value: "rgb(235,246,255)", text: "dark" },
];

// ── Token table data ────────────────────────────────────────────────────────

const SPACING_TOKENS: TokenRow[] = [
  { name: "spacing.2xs", value: "4px" },
  { name: "spacing.xs", value: "8px" },
  { name: "spacing.s", value: "12px" },
  { name: "spacing.m", value: "16px" },
  { name: "spacing.l", value: "24px" },
  { name: "spacing.xl", value: "24px" },
  { name: "spacing.2xl", value: "32px" },
  { name: "spacing.3xl", value: "40px" },
  { name: "spacing.4xl", value: "72px" },
  { name: "spacing.5xl", value: "96px" },
];

const RADIUS_TOKENS: TokenRow[] = [
  { name: "radius.xs", value: "4px" },
  { name: "radius.s", value: "8px" },
  { name: "radius.m", value: "12px" },
  { name: "radius.l", value: "16px" },
  { name: "radius.xl", value: "20px" },
  { name: "radius.2xl", value: "32px" },
  { name: "radius.full", value: "999px (pill)" },
];

const TYPOGRAPHY_TOKENS: (TokenRow & { size: string; weight: string; lineHeight: string })[] = [
  { name: "display.large", value: "48px", size: "48px", weight: "700", lineHeight: "54px" },
  { name: "display.medium", value: "32px", size: "32px", weight: "600", lineHeight: "40px" },
  { name: "display.small", value: "20px", size: "20px", weight: "600", lineHeight: "24px" },
  { name: "heading.h1", value: "32px", size: "32px", weight: "600", lineHeight: "54px" },
  { name: "heading.h2", value: "16px", size: "16px", weight: "400", lineHeight: "24px" },
  { name: "heading.h3", value: "15px", size: "15px", weight: "600", lineHeight: "24px" },
  { name: "heading.h4", value: "14px", size: "14px", weight: "600", lineHeight: "20px" },
  { name: "heading.h5", value: "13px", size: "13px", weight: "700", lineHeight: "20px" },
  { name: "heading.h6", value: "12px", size: "12px", weight: "600", lineHeight: "18px" },
  { name: "content.large", value: "14px", size: "14px", weight: "400", lineHeight: "20px" },
  { name: "content.medium", value: "13px", size: "13px", weight: "600", lineHeight: "20px" },
  { name: "content.small", value: "13px", size: "13px", weight: "400", lineHeight: "20px" },
  { name: "caption.large", value: "12px", size: "12px", weight: "400", lineHeight: "18px" },
  { name: "caption.medium", value: "12px", size: "12px", weight: "600", lineHeight: "18px" },
  { name: "caption.small", value: "11px", size: "11px", weight: "400", lineHeight: "16px" },
  { name: "buttons.large", value: "16px", size: "16px", weight: "600", lineHeight: "20px" },
  { name: "buttons.medium", value: "14px", size: "14px", weight: "600", lineHeight: "20px" },
  { name: "buttons.small", value: "13px", size: "13px", weight: "600", lineHeight: "20px" },
];

const LAYOUT_TOKENS: TokenRow[] = [
  { name: "layout.breakpoint (mobile)", value: "360px" },
  { name: "layout.breakpoint (tablet)", value: "768px" },
  { name: "layout.breakpoint (desktop)", value: "960px" },
  { name: "layout.margin (mobile)", value: "16px" },
  { name: "layout.margin (tablet)", value: "24px" },
  { name: "layout.gutter (mobile)", value: "16px" },
  { name: "layout.gutter (tablet)", value: "24px" },
  { name: "layout.columns (mobile)", value: "2" },
  { name: "layout.columns (tablet)", value: "4" },
  { name: "layout.radius (mobile)", value: "24px" },
  { name: "layout.radius (tablet)", value: "32px" },
];

// ── Sub-components ─────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12 rounded-2xl shadow-sm border border-black/8 p-6" style={{ background: "#E8E8EF" }}>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-1 h-5 rounded-full" style={{ background: "#f01436" }} />
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Chip({ label, variant = "default" }: { label: string; variant?: "default" | "success" | "warning" }) {
  const cls =
    variant === "success"
      ? "bg-[rgb(229,248,248)] text-[rgb(7,121,126)]"
      : variant === "warning"
      ? "bg-[rgb(255,248,237)] text-[rgb(197,75,9)]"
      : "bg-muted text-muted-foreground";
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${cls}`}>
      {label}
    </span>
  );
}

function ColorPalette({ label, swatches }: { label: string; swatches: ColorSwatch[] }) {
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">{label}</p>
      <div className="flex gap-1 flex-wrap">
        {swatches.map((s) => (
          <div
            key={s.name}
            className="relative group flex-1 min-w-[52px] max-w-[72px]"
            onMouseEnter={() => setHovered(s.name)}
            onMouseLeave={() => setHovered(null)}
          >
            <div
              className="h-10 rounded-lg border border-black/5 transition-transform group-hover:scale-105 cursor-default"
              style={{ background: s.value }}
            />
            <p
              className={`mt-1 text-[10px] leading-tight truncate ${
                hovered === s.name ? "text-foreground font-medium" : "text-muted-foreground"
              }`}
            >
              {s.name}
            </p>
            {hovered === s.name && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-10 whitespace-nowrap bg-foreground text-background text-[10px] px-2 py-1 rounded-md shadow-lg pointer-events-none">
                {s.value}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function TokenTable({ rows }: { rows: TokenRow[] }) {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-muted border-b border-border">
            <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide w-1/2">
              Token
            </th>
            <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Value
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.name} className={i % 2 === 0 ? "bg-background" : "bg-muted/40"}>
              <td className="px-4 py-2.5 font-mono text-xs text-foreground">{row.name}</td>
              <td className="px-4 py-2.5 text-xs text-muted-foreground">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TypographyTable() {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-muted border-b border-border">
            <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Token</th>
            <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Size</th>
            <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Weight</th>
            <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Line-H</th>
            <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide w-1/3">Preview</th>
          </tr>
        </thead>
        <tbody>
          {TYPOGRAPHY_TOKENS.map((row, i) => (
            <tr key={row.name} className={i % 2 === 0 ? "bg-background" : "bg-muted/40"}>
              <td className="px-4 py-2 font-mono text-xs text-foreground">{row.name}</td>
              <td className="px-4 py-2 text-xs text-muted-foreground">{row.size}</td>
              <td className="px-4 py-2 text-xs text-muted-foreground">{row.weight}</td>
              <td className="px-4 py-2 text-xs text-muted-foreground">{row.lineHeight}</td>
              <td className="px-4 py-2">
                <span
                  style={{
                    fontSize: row.size,
                    fontWeight: row.weight,
                    lineHeight: row.lineHeight,
                    display: "block",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    maxWidth: 260,
                    direction: "rtl",
                    fontFamily: '"Yekan Bakh FaNum", sans-serif',
                  }}
                  className="text-foreground"
                >
                  سیستم طراحی اوکالا
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RadiusSwatches() {
  return (
    <div className="flex flex-wrap gap-4">
      {RADIUS_TOKENS.map((r) => {
        const px = parseInt(r.value);
        const radius = isNaN(px) ? 9999 : Math.min(px, 9999);
        return (
          <div key={r.name} className="flex flex-col items-center gap-2">
            <div
              className="w-12 h-12 border-2 border-primary bg-primary/10"
              style={{ borderRadius: radius }}
            />
            <p className="text-[10px] font-mono text-muted-foreground text-center leading-tight">
              {r.name.replace("radius.", "")}
              <br />
              {r.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function SpacingSwatches() {
  return (
    <div className="flex flex-wrap gap-6 items-end">
      {SPACING_TOKENS.map((s) => {
        const px = parseInt(s.value);
        const visual = Math.min(px, 96);
        return (
          <div key={s.name} className="flex flex-col items-center gap-1">
            <div className="bg-primary/20 border border-primary/40" style={{ width: visual, height: visual }} />
            <p className="text-[10px] font-mono text-muted-foreground text-center leading-tight">
              {s.name.split(".")[1]}
              <br />
              {s.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState<"colors" | "typography" | "spacing" | "layout" | "components" | "changelog">("colors");

  const tabs = [
    { key: "colors", label: "Colors" },
    { key: "typography", label: "Typography" },
    { key: "spacing", label: "Spacing & Radius" },
    { key: "layout", label: "Layout" },
    { key: "components", label: "Components" },
    { key: "changelog", label: "Version History" },
  ] as const;

  return (
    <div className="min-h-screen text-foreground" style={{ background: "#f4f4f6" }}>

      {/* ── Hero header ── */}
      <header className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #111 0%, #1a1a2e 60%, #16213e 100%)" }}>
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #f01436, transparent 70%)", transform: "translate(30%, -40%)" }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-8" style={{ background: "radial-gradient(circle, #02a0a4, transparent 70%)", transform: "translate(-30%, 40%)" }} />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 py-10">
          <div className="flex items-start justify-between gap-6">
            {/* Brand */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: "#f01436" }}>
                <span className="text-white text-lg font-bold" style={{ fontFamily: '"Yekan Bakh FaNum", sans-serif' }}>O</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white leading-tight">Okala Design System</h1>
                <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>Design Token Inventory · v1.6.0</p>
              </div>
            </div>
            {/* Stats */}
            <div className="hidden sm:flex items-center gap-6">
              {[
                { label: "Components", value: "20+" },
                { label: "Tokens", value: "400+" },
                { label: "Breakpoints", value: "3" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-2xl font-bold text-white">{s.value}</p>
                  <p className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Description + badges */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-end gap-4">
            <p className="text-sm max-w-xl leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              Imported from{" "}
              <code className="text-xs px-1.5 py-0.5 rounded font-mono" style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.85)" }}>tokens.json</code>
              {" "}· W3C/DTCG format · Light, Dark & Monochrome themes · Font: Yekan Bakh FaNum
            </p>
            <div className="flex items-center gap-2 flex-wrap shrink-0">
              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.12)" }}>W3C/DTCG</span>
              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(2,160,164,0.15)", color: "#5ee8ec", border: "1px solid rgba(2,160,164,0.25)" }}>Light + Dark</span>
              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(247,105,10,0.15)", color: "#ffb07c", border: "1px solid rgba(247,105,10,0.25)" }}>Multi-breakpoint</span>
            </div>
          </div>
        </div>

        {/* Tab nav — inside header, bottom-pinned */}
        <div className="relative max-w-6xl mx-auto px-6 flex items-end gap-1 mt-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="px-4 py-2.5 text-sm font-medium transition-all relative"
              style={{
                color: activeTab === tab.key ? "white" : "rgba(255,255,255,0.45)",
                background: "none",
                border: "none",
                cursor: "pointer",
                borderBottom: activeTab === tab.key ? "2px solid #f01436" : "2px solid transparent",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* ── Content ── */}
      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Colors tab */}
        {activeTab === "colors" && (
          <>
            <Section title="Brand Palettes">
              <div className="grid grid-cols-1 gap-2">
                {COLOR_PALETTES.map((p) => (
                  <ColorPalette key={p.label} {...p} />
                ))}
              </div>
            </Section>

            <Section title="Semantic Colors">
              <div className="flex flex-wrap gap-3">
                {SEMANTIC_COLORS.map((s) => (
                  <div key={s.name} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 min-w-[200px]">
                    <div
                      className="w-5 h-5 rounded-md border border-black/10 shrink-0"
                      style={{ background: s.value }}
                    />
                    <div>
                      <p className="text-xs font-medium text-foreground leading-tight">{s.name}</p>
                      <p className="text-[10px] font-mono text-muted-foreground">{s.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Theme Mode Overrides">
              <p className="text-sm text-muted-foreground mb-4">
                All palette tokens have dark-mode overrides defined in{" "}
                <code className="text-xs bg-accent px-1 py-0.5 rounded">$extensions.com.okala.themeModes.dark</code>.
                Additional modes: <strong className="text-foreground">monochrome-lt</strong>,{" "}
                <strong className="text-foreground">monochrome-dk</strong>, <strong className="text-foreground">zoom</strong>.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {(["light", "dark", "monochrome-lt", "monochrome-dk"] as const).map((mode) => (
                  <div
                    key={mode}
                    className="rounded-xl border border-border p-4 flex flex-col gap-2"
                    style={{
                      background:
                        mode === "dark" ? "rgb(17,17,17)"
                        : mode === "monochrome-lt" ? "rgb(255,255,255)"
                        : mode === "monochrome-dk" ? "rgb(33,33,33)"
                        : "rgb(255,255,255)",
                    }}
                  >
                    <div className="flex gap-1.5">
                      {[
                        mode === "dark" ? "rgb(255,82,109)" : "rgb(240,20,54)",
                        mode === "dark" ? "rgb(28,220,217)" : "rgb(2,160,164)",
                        mode === "dark" ? "rgb(110,159,255)" : "rgb(40,78,254)",
                      ].map((c, i) => (
                        <div key={i} className="w-4 h-4 rounded-full" style={{ background: c }} />
                      ))}
                    </div>
                    <p
                      className="text-xs font-semibold"
                      style={{ color: mode === "dark" || mode === "monochrome-dk" ? "#fff" : "#111" }}
                    >
                      {mode}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </>
        )}

        {/* Typography tab */}
        {activeTab === "typography" && (
          <>
            <Section title="Font Family">
              <div className="flex flex-wrap gap-4 mb-6">
                {[
                  { name: "family.font-family", value: "Yekan Bakh FaNum", note: "Primary — self-hosted" },
                  { name: "static.font-brand", value: "Roboto", note: "Latin fallback" },
                ].map((f) => (
                  <div key={f.name} className="rounded-xl border border-border p-4 min-w-[220px]">
                    <p className="font-mono text-xs text-muted-foreground mb-1">{f.name}</p>
                    <p className="text-lg font-semibold text-foreground">{f.value}</p>
                    <p className="text-[11px] text-muted-foreground mt-1">{f.note}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Font Weights">
              <div className="flex gap-3 mb-6 flex-wrap">
                {[
                  { name: "Thin", token: "weight.thin", value: "100" },
                  { name: "Light", token: "weight.light", value: "300" },
                  { name: "Regular", token: "weight.regular", value: "400" },
                  { name: "SemiBold", token: "weight.semi-bold", value: "600" },
                  { name: "Bold", token: "weight.bold", value: "700" },
                  { name: "ExtraBold", token: "weight.extra-bold", value: "800" },
                  { name: "Black", token: "weight.black", value: "900" },
                  { name: "ExtraBlack", token: "weight.extra-black", value: "950" },
                ].map((w) => (
                  <div key={w.name} className="rounded-xl border border-border px-4 py-3 flex items-center gap-3 min-w-[160px]">
                    <span
                      style={{ fontWeight: Number(w.value), fontSize: 22, fontFamily: '"Yekan Bakh FaNum", Inter, sans-serif', direction: "rtl" }}
                      className="text-foreground leading-none"
                    >
                      آا
                    </span>
                    <div>
                      <p className="font-mono text-[10px] text-muted-foreground">{w.token}</p>
                      <p className="text-sm font-semibold text-foreground">{w.name}</p>
                      <p className="text-[11px] text-muted-foreground">{w.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Type Scale (Desktop / Default)">
              <TypographyTable />
            </Section>
          </>
        )}

        {/* Spacing & Radius tab */}
        {activeTab === "spacing" && (
          <>
            <Section title="Spacing Scale">
              <p className="text-sm text-muted-foreground mb-4">
                Named spacing tokens (desktop). Mobile values are ~75% of tablet values.
              </p>
              <SpacingSwatches />
              <div className="mt-6">
                <TokenTable rows={SPACING_TOKENS} />
              </div>
            </Section>

            <Section title="Border Radius">
              <RadiusSwatches />
              <div className="mt-6">
                <TokenTable rows={RADIUS_TOKENS} />
              </div>
            </Section>

            <Section title="Border Widths">
              <div className="flex gap-6 items-end mb-4">
                {[
                  { name: "border-s", value: "1px" },
                  { name: "border-m", value: "2px" },
                  { name: "border-l", value: "4px" },
                ].map((b) => (
                  <div key={b.name} className="flex flex-col items-center gap-2">
                    <div
                      className="w-16 h-16 rounded-lg border-primary"
                      style={{ borderWidth: b.value, borderStyle: "solid", borderColor: "rgb(240,20,54)" }}
                    />
                    <p className="text-[10px] font-mono text-muted-foreground text-center">
                      {b.name}
                      <br />
                      {b.value}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </>
        )}

        {/* Layout tab */}
        {activeTab === "layout" && (
          <>
            <Section title="Breakpoints & Grid">
              <TokenTable rows={LAYOUT_TOKENS} />
            </Section>

            <Section title="Component Spacing Tokens">
              <p className="text-sm text-muted-foreground mb-4">
                Component-level spacing is defined per breakpoint (small/large modes) under{" "}
                <code className="text-xs bg-accent px-1 py-0.5 rounded">$extensions.com.okala.themeModes</code>.
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  { component: "Buttons", tokens: ["h-padding: spacing.l", "v-padding: spacing.m", "radius: radius.full", "gutter: spacing.s"] },
                  { component: "Cards", tokens: ["h-padding-l: 8–12px", "v-padding-l: 8–12px", "radius-l: radius.l", "gutter-m: 6–8px"] },
                  { component: "Inputs", tokens: ["textfield-v-padding: spacing.xs–s", "dropdown-h-padding: 12px", "dropdown-radius: 12px"] },
                  { component: "Tabs", tokens: ["h-padding-l: 16px", "v-padding-l: 12px", "gutter: 4px", "radius-m: 8px"] },
                  { component: "Chips", tokens: ["h-padding-s: 8px", "v-padding-l: 4px", "radius-l: radius.full"] },
                  { component: "Alerts", tokens: ["padding: 8px", "radius: 8–12px", "gutter-s: 4–6px", "icon-size: 20–24px"] },
                ].map((c) => (
                  <div key={c.component} className="rounded-xl border border-border p-4">
                    <p className="text-xs font-semibold text-foreground mb-2">{c.component}</p>
                    <ul className="space-y-1">
                      {c.tokens.map((t) => (
                        <li key={t} className="text-[11px] font-mono text-muted-foreground">{t}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Governance Summary">
              <div className="rounded-xl bg-[rgb(229,248,248)] border border-[rgb(2,160,164)]/30 p-5">
                <p className="text-sm font-semibold text-[rgb(7,121,126)] mb-3">Design System Inventory — Confirmed Complete</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 text-xs text-[rgb(11,96,100)]">
                  {[
                    ["Color palettes", "10 (primary, secondary, blue, green, orange, yellow, purple, pink, cyan, grayscale)"],
                    ["Semantic colors", "4 states × 2 variants (bold/subtle)"],
                    ["Theme modes", "Light, Dark, Monochrome-LT, Monochrome-DK, Zoom"],
                    ["Typography styles", "18 named styles across 7 categories"],
                    ["Font families", "Yekan Bakh FaNum (primary), Roboto (fallback)"],
                    ["Font weights", "Regular (400), Medium (500), SemiBold (600), Bold (700)"],
                    ["Spacing tokens", "10 named steps (2xs → 5xl)"],
                    ["Border radius", "7 steps (xs → full)"],
                    ["Breakpoints", "Mobile (360px), Tablet (768px), Desktop (960px)"],
                    ["Component tokens", "Buttons, Cards, Inputs, Tabs, Chips, Alerts, Headers, FAB, Navigator, Table, Widget…"],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-lg bg-white/60 px-3 py-2">
                      <p className="font-semibold">{k}</p>
                      <p className="mt-0.5 opacity-80 leading-snug">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Section>
          </>
        )}

        {/* Components tab */}
        {activeTab === "components" && (
          <ComponentsTab />
        )}

        {activeTab === "changelog" && (
          <ChangelogTab />
        )}
      </div>
    </div>
  );
}

// ── Components tab with horizontal sub-nav ─────────────────────────────────

const COMPONENT_TABS = [
  { key: "accordion", label: "Accordion", labelFa: "آکاردئون" },
  { key: "buttons",   label: "Buttons",   labelFa: "دکمه‌ها" },
  { key: "fab",       label: "FAB",       labelFa: "دکمه شناور" },
  { key: "addtocart", label: "Add to Cart", labelFa: "افزودن به سبد" },
  { key: "tooltip",   label: "Tooltip",     labelFa: "راهنمای ابزار" },
  { key: "toast",     label: "Toast",       labelFa: "اعلان" },
  { key: "textfield", label: "Text Field",  labelFa: "فیلد متن" },
  { key: "tags",      label: "Tags",        labelFa: "برچسب‌ها" },
  { key: "tabs",      label: "Tabs",        labelFa: "تب‌ها" },
  { key: "switch",    label: "Switch",      labelFa: "سوئیچ" },
  { key: "snackbar",  label: "Snackbar",    labelFa: "اسنک‌بار" },
  { key: "search",    label: "Search",      labelFa: "جستجو" },
  { key: "progress",  label: "Progress",    labelFa: "پیشرفت" },
  { key: "radio",     label: "Radio",       labelFa: "رادیو" },
  { key: "navbars",   label: "Nav Bar",     labelFa: "نوار ناوبری" },
  { key: "navdrawer", label: "Nav Drawer",  labelFa: "کشوی ناوبری" },
  { key: "listitem",  label: "List Item",   labelFa: "آیتم لیست" },
  { key: "label",     label: "Label",       labelFa: "برچسب" },
  { key: "price",     label: "Price",       labelFa: "قیمت" },
  { key: "divider",   label: "Divider",     labelFa: "جداکننده" },
  { key: "checkbox",  label: "Checkbox",    labelFa: "چک‌باکس" },
  { key: "chat",      label: "Chat Bubble", labelFa: "حباب گفتگو" },
  { key: "chips",     label: "Chips",       labelFa: "تراشه‌ها" },
  { key: "backdrop",  label: "Backdrop",    labelFa: "پس‌زمینه" },
  { key: "table",     label: "Table",       labelFa: "جدول" },
] as const;

function ComponentsTab() {
  const [active, setActive] = useState<"accordion" | "buttons" | "fab" | "addtocart" | "tooltip" | "toast" | "textfield" | "tags" | "tabs" | "switch" | "snackbar" | "search" | "progress" | "radio" | "navbars" | "navdrawer" | "listitem" | "label" | "price" | "divider" | "checkbox" | "chat" | "chips" | "backdrop" | "table">("accordion");

  return (
    <>
      {/* Horizontal scrollable component sub-nav */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8" style={{ scrollbarWidth: "none" }}>
        {COMPONENT_TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className="flex-none flex flex-col items-center gap-1 px-4 py-3 rounded-xl transition-all"
            style={{
              border: active === tab.key ? "2px solid #f01436" : "2px solid #e0e0e0",
              background: active === tab.key ? "#f01436" : "#fff",
              boxShadow: active === tab.key ? "0 2px 8px rgba(240,20,54,0.25)" : "0 1px 3px rgba(0,0,0,0.06)",
              cursor: "pointer",
              minWidth: 90,
            }}
          >
            <span style={{
              fontSize: 13,
              fontWeight: 600,
              color: active === tab.key ? "#fff" : "#111",
              whiteSpace: "nowrap",
            }}>
              {tab.label}
            </span>
            <span style={{
              fontSize: 11,
              fontWeight: 400,
              color: active === tab.key ? "rgba(255,255,255,0.75)" : "#888",
              fontFamily: '"Yekan Bakh FaNum", sans-serif',
              direction: "rtl",
              whiteSpace: "nowrap",
            }}>
              {tab.labelFa}
            </span>
          </button>
        ))}
      </div>

      {active === "accordion" && (
        <Section title="Accordion">
          <AccordionShowcase />
        </Section>
      )}

      {active === "buttons" && (
        <Section title="Buttons">
          <ButtonShowcase />
        </Section>
      )}

      {active === "fab" && (
        <Section title="FAB — Floating Action Button">
          <FabShowcase />
        </Section>
      )}

      {active === "addtocart" && (
        <Section title="Add to Cart">
          <AddToCartShowcase />
        </Section>
      )}

      {active === "tooltip" && (
        <Section title="Tooltip">
          <TooltipShowcase />
        </Section>
      )}

      {active === "toast" && (
        <Section title="Toast Notification">
          <ToastShowcase />
        </Section>
      )}

      {active === "textfield" && (
        <Section title="Text Field">
          <TextFieldShowcase />
        </Section>
      )}

      {active === "tags" && (
        <Section title="Tags & Promo Tag">
          <TagShowcase />
        </Section>
      )}

      {active === "tabs" && (
        <Section title="Tabs">
          <TabShowcase />
        </Section>
      )}

      {active === "switch" && (
        <Section title="Switch">
          <SwitchShowcase />
        </Section>
      )}

      {active === "snackbar" && (
        <Section title="Snackbar">
          <SnackbarShowcase />
        </Section>
      )}

      {active === "search" && (
        <Section title="Search">
          <SearchShowcase />
        </Section>
      )}

      {active === "progress" && (
        <Section title="Progress Bar">
          <ProgressShowcase />
        </Section>
      )}

      {active === "radio" && (
        <Section title="Radio">
          <RadioShowcase />
        </Section>
      )}

      {active === "navbars" && (
        <Section title="Navigation Bar">
          <NavBarsSection />
        </Section>
      )}

      {active === "navdrawer" && (
        <Section title="Navigation Drawer">
          <NavDrawerSection />
        </Section>
      )}

      {active === "listitem" && (
        <Section title="List Item">
          <ListItemShowcase />
        </Section>
      )}

      {active === "label" && (
        <Section title="Label">
          <LabelShowcase />
        </Section>
      )}

      {active === "price" && (
        <Section title="Price">
          <PriceShowcase />
        </Section>
      )}

      {active === "divider" && (
        <Section title="Divider">
          <DividerShowcase />
        </Section>
      )}

      {active === "checkbox" && (
        <Section title="Checkbox">
          <CheckboxShowcase />
        </Section>
      )}

      {active === "chat" && (
        <Section title="Chat Bubble">
          <ChatShowcase />
        </Section>
      )}

      {active === "chips" && (
        <Section title="Chips">
          <ChipsShowcase />
        </Section>
      )}

      {active === "backdrop" && (
        <Section title="Backdrop">
          <BackdropShowcase />
        </Section>
      )}

      {active === "table" && (
        <Section title="Table">
          <TableShowcase />
        </Section>
      )}
    </>
  );
}

// ── Changelog tab ───────────────────────────────────────────────────────────

const CHANGELOG: {
  version: string;
  date: string;
  author: string;
  tag: "major" | "minor" | "patch";
  changes: string[];
}[] = [
  {
    version: "1.6.0",
    date: "2026-06-27",
    author: "Mohsen",
    tag: "minor",
    changes: [
      "Added Add to Cart Basket component (AddToBasket) with interactive Small & Large variants",
      "Added interactive section to Add to Cart Basket with shared state across sizes",
    ],
  },
  {
    version: "1.5.0",
    date: "2026-06-27",
    author: "Mohsen",
    tag: "minor",
    changes: [
      "Added Add to Cart component with full state machine (Default → Loading → Add One → Add More → No More)",
      "Interactive demo with expand animation and overlay tap targets",
    ],
  },
  {
    version: "1.4.0",
    date: "2026-06-27",
    author: "Mohsen",
    tag: "minor",
    changes: [
      "Added FAB (Floating Action Button) component with scroll-to-top behaviour",
      "FAB variants: Icon/Without Icon × With Effect/No Effect",
    ],
  },
  {
    version: "1.3.0",
    date: "2026-06-27",
    author: "Mohsen",
    tag: "minor",
    changes: [
      "Added Buttons component showcase with all 8 types × 3 sizes × 4 states",
      "Added Icon Only variation row",
      "Loading button: ripple ring animation + blinking icon (inline keyframes)",
      "Split Button/index.tsx → ButtonLarge/Medium/Small to resolve Babel 500KB limit",
    ],
  },
  {
    version: "1.2.0",
    date: "2026-06-27",
    author: "Mohsen",
    tag: "minor",
    changes: [
      "Added Accordion component showcase with interactive open/close state",
      "Added Components main tab with horizontal sub-nav",
      "Fixed Yekan Bakh FaNum font mapping for Figma-exported class names",
    ],
  },
  {
    version: "1.1.0",
    date: "2026-06-27",
    author: "Mohsen",
    tag: "minor",
    changes: [
      "Added 8 @font-face declarations for Yekan Bakh FaNum (Thin → ExtraBlack)",
      "Updated theme.css with full Okala token set (primary red, secondary teal, grayscale)",
      "Persian text previews in Typography tab",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-06-27",
    author: "Mohsen",
    tag: "major",
    changes: [
      "Initial import of Okala Design System tokens from tokens.json (W3C/DTCG format)",
      "Design System Inventory: Colors, Typography, Spacing & Radius, Layout tabs",
      "Light + Dark mode, multi-breakpoint token support",
    ],
  },
];

const TAG_STYLES: Record<string, string> = {
  major: "bg-primary/10 text-primary",
  minor: "bg-[rgb(229,248,248)] text-[rgb(7,121,126)]",
  patch: "bg-muted text-muted-foreground",
};

function ChangelogTab() {
  return (
    <div className="max-w-3xl space-y-1">
      {CHANGELOG.map((entry, i) => (
        <div key={entry.version} className={`rounded-2xl border border-border p-6 ${i === 0 ? "bg-background" : "bg-muted/20"}`}>
          {/* Header row */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-lg font-bold text-foreground font-mono">v{entry.version}</span>
              <span className={`text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full ${TAG_STYLES[entry.tag]}`}>
                {entry.tag}
              </span>
              {i === 0 && (
                <span className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full bg-primary text-white">
                  Latest
                </span>
              )}
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs font-semibold text-foreground">{entry.author}</p>
              <p className="text-[11px] text-muted-foreground">{entry.date}</p>
            </div>
          </div>

          {/* Changes */}
          <ul className="space-y-1.5">
            {entry.changes.map((c, j) => (
              <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                <span className="text-primary mt-0.5 shrink-0">–</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
