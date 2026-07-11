import { useState } from "react";
import NavigationBars from "@/imports/NavigationBars/index";
import NavigationDrawer from "@/imports/NavigationDrawer/index";

// ── Helpers ────────────────────────────────────────────────────────────────

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable({ rows }: { rows: { element: string; value: string; token: string }[] }) {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-muted border-b border-border">
            {["Element", "Value", "DS Token"].map((h) => (
              <th key={h} className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.element} className={i % 2 === 0 ? "bg-background" : "bg-muted/40"}>
              <td className="px-4 py-2.5 text-xs font-semibold text-foreground whitespace-nowrap">{r.element}</td>
              <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{r.value}</td>
              <td className="px-4 py-2.5 text-xs text-muted-foreground whitespace-nowrap">{r.token}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ══ Navigation Bars ════════════════════════════════════════════════════════

export function NavBarsSection() {
  return (
    <div className="space-y-8">
      <div>
        <GroupLabel>Bottom Navigation Bar</GroupLabel>
        <div className="rounded-xl border border-border overflow-hidden">
          <NavigationBars />
        </div>
      </div>

      <div>
        <GroupLabel>Building Blocks — Active vs Default</GroupLabel>
        <p className="text-xs text-muted-foreground mb-4">
          The bar contains 4 items. The rightmost item is <code className="text-xs bg-muted px-1 py-0.5 rounded">Active</code> (red icon + dark label); the rest are <code className="text-xs bg-muted px-1 py-0.5 rounded">Default</code> (gray icon + gray label).
        </p>
        <div className="flex gap-6 items-start flex-wrap">
          {(["Active", "Default"] as const).map((state) => (
            <div key={state} className="flex flex-col items-center gap-2">
              <div className="rounded-xl border border-border overflow-hidden">
                <div className="flex items-center justify-center px-8 py-3" style={{ background: "#fff" }}>
                  {/* Single tab item preview */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: state === "Active" ? "#f01436" : "#888", opacity: state === "Default" ? 0.6 : 1 }}>
                      <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
                        <rect x="3" y="3" width="14" height="14" rx="2" stroke="white" strokeWidth="2" fill="none"/>
                      </svg>
                    </div>
                    <span style={{ fontSize: 11, color: state === "Active" ? "#454545" : "#888", fontFamily: '"Yekan Bakh FaNum", sans-serif' }}>متن</span>
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-mono text-muted-foreground">{state}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Anatomy — Navigation Bar</GroupLabel>
        <AnatomyTable rows={[
          { element: "Container",       value: "bg-white · w-[360px] · h-[72px] · p-[8px] · gap-[8px]",  token: "—" },
          { element: "Top border",      value: "1px · #e7e7e7",                                           token: "grayscale-100" },
          { element: "Tab item",        value: "px-[32px] py-[6px] · flex-[1_0_0]",                      token: "spacing.l / spacing.2xs" },
          { element: "Icon",            value: "24×24px",                                                 token: "icon-size-m" },
          { element: "Icon – Active",   value: "#F01436",                                                 token: "primary.600" },
          { element: "Icon – Default",  value: "#888888",                                                 token: "grayscale-400" },
          { element: "Label",           value: "Regular · 11px · lh 16px · max-w-[80px]",                token: "caption.small" },
          { element: "Label – Active",  value: "#454545",                                                 token: "grayscale-800" },
          { element: "Label – Default", value: "#888",                                                    token: "grayscale-400" },
        ]} />
      </div>
    </div>
  );
}

// ══ Navigation Drawer ══════════════════════════════════════════════════════

export function NavDrawerSection() {
  const variants = [
    { label: "Full — all props",        props: { showTitle: true, subtitle: true, icon1: true, showBadge: true, showLabel: true, showArrow: true } },
    { label: "Title + subtitle + icon", props: { showTitle: true, subtitle: true, icon1: true, showBadge: false, showLabel: false, showArrow: false } },
    { label: "Title only",              props: { showTitle: true, subtitle: false, icon1: false, showBadge: false, showLabel: false, showArrow: true } },
    { label: "No arrow / no label",     props: { showTitle: true, subtitle: true, icon1: true, showBadge: true, showLabel: false, showArrow: false } },
  ] as const;

  return (
    <div className="space-y-8">
      <div>
        <GroupLabel>Variants</GroupLabel>
        <div className="flex flex-col gap-4 w-full">
          {variants.map((v) => (
            <div key={v.label} className="flex flex-col gap-1.5 w-full">
              <span className="text-[10px] font-mono text-muted-foreground">{v.label}</span>
              {/* transparent full-width container — white bg lives on the drawer itself */}
              <div className="w-full">
                <NavigationDrawer
                  {...v.props}
                  className="bg-white content-stretch flex gap-[8px] items-center justify-end max-w-[328px] min-h-[56px] min-w-[250px] px-[12px] py-[8px] relative rounded-[16px] w-[360px]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Anatomy — Navigation Drawer Row</GroupLabel>
        <AnatomyTable rows={[
          { element: "Container",    value: "min-h-[56px] · w-[328px] · px-[12px] py-[8px] · rounded-[16px]", token: "radius.l · spacing.s/xs" },
          { element: "Icon area",    value: "40×40px · rounded-[999px] · bg-[#F6F6F6]",                       token: "grayscale-50 · radius.full" },
          { element: "Icon",         value: "24×24px · #454545",                                              token: "grayscale-800" },
          { element: "Title",        value: "SemiBold · 13px · lh 20px · #111",                               token: "content.medium · grayscale-900" },
          { element: "Subtitle",     value: "Regular · 12px · lh 18px · #454545",                             token: "caption.large · grayscale-800" },
          { element: "Badge dot",    value: "8–12px · rounded-[999px] · white border",                        token: "radius.full" },
          { element: "Label pill",   value: "bg-[#fff8ed] · #F7690A · SemiBold · 10px · rounded-[999px]",    token: "orange.50 / orange.600 · radius.full" },
          { element: "Arrow",        value: "16×16px · #454545 · rotated 90°",                                token: "icon-size-xs" },
          { element: "Row gap",      value: "gap-[8px]",                                                      token: "spacing.xs" },
        ]} />
      </div>
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────

export default function NavigationShowcase() {
  const [section, setSection] = useState<"bars" | "drawer">("bars");

  return (
    <div className="space-y-8">
      {/* Sub-nav */}
      <div className="flex gap-2">
        {(["bars", "drawer"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setSection(s)}
            className="px-4 py-2 rounded-lg text-xs font-medium border transition-all"
            style={{
              background: section === s ? "#111" : "#fff",
              color: section === s ? "#fff" : "#454545",
              border: section === s ? "2px solid #111" : "2px solid #e0e0e0",
              cursor: "pointer",
            }}
          >
            {s === "bars" ? "Navigation Bar" : "Navigation Drawer"}
          </button>
        ))}
      </div>

      {section === "bars"   && <NavBarsSection />}
      {section === "drawer" && <NavDrawerSection />}
    </div>
  );
}
