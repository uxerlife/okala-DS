import { useState } from "react";
import BuildingBlocksTab from "@/imports/BuildingBlocksTab/index";
import Tab from "@/imports/Tab/index";

// ── Data ───────────────────────────────────────────────────────────────────

const SIZES  = ["Small", "Large", "+Description"] as const;
const STATES = ["Default-BG", "Default+BG", "Select"] as const;

type TSize  = typeof SIZES[number];
type TState = typeof STATES[number];

const STATE_LABEL: Record<TState, string> = {
  "Default-BG":  "Default (no BG)",
  "Default+BG":  "Default (with BG)",
  "Select":      "Selected",
};

// ── Helpers ────────────────────────────────────────────────────────────────

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function UsageBlock({ rules }: { rules: { icon: "do" | "dont"; text: string }[] }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {rules.map((r, i) => (
        <div
          key={i}
          className={`flex items-start gap-2 text-xs px-3 py-2 rounded-lg border ${
            r.icon === "do"
              ? "bg-[rgb(229,248,248)] border-[rgb(2,160,164)]/20 text-[rgb(7,121,126)]"
              : "bg-[rgb(250,236,238)] border-[rgb(240,20,54)]/20 text-[rgb(167,13,37)]"
          }`}
          style={{ maxWidth: 340 }}
        >
          <span className="shrink-0 font-bold">{r.icon === "do" ? "✓" : "✕"}</span>
          <span>{r.text}</span>
        </div>
      ))}
    </div>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Tab item gap",      value: "gap-[8px] between divider + content",             token: "spacing.xs" },
    { element: "Divider",           value: "1px vertical · #E7E7E7 · h-[16px]",               token: "grayscale-100" },
    { element: "Content",           value: "rounded-[8px] · px-[12px] py-[8px] (Small)",      token: "radius.s · spacing.s/xs" },
    { element: "Content Large",     value: "px-[16px] py-[12px]",                             token: "spacing.m/s" },
    { element: "Selected bg",       value: "#454545 · rounded-[8px]",                         token: "grayscale-900 · radius.s" },
    { element: "Default+BG bg",     value: "#ffffff · rounded-[8px]",                         token: "white · radius.s" },
    { element: "Label – unselected","value": "Yekan Bakh SemiBold · 12px · #454545",         token: "caption.medium · grayscale-800" },
    { element: "Label – selected",  value: "Yekan Bakh SemiBold · 12px · white",              token: "caption.medium · white" },
    { element: "Description",       value: "Yekan Bakh Regular · 10px · #888 / #d1d1d1",      token: "caption.small · grayscale-400/200" },
    { element: "Icon",              value: "16×16px · #454545 unselected / white selected",    token: "icon-size-xs" },
    { element: "Num tag",           value: "20×20px Round tag · Primary (red)",                token: "tag.primary.round" },
  ];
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

// ── Building block matrix ──────────────────────────────────────────────────

function BuildingBlockMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="text-left pr-4 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-32">State</th>
            {SIZES.map((s) => (
              <th key={s} className="pb-3 px-6 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">{s}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {STATES.map((state, si) => (
            <tr key={state} className={si % 2 === 0 ? "bg-background" : "bg-muted/20"}>
              <td className="pr-4 py-4 text-xs font-medium text-foreground align-middle whitespace-nowrap">
                {STATE_LABEL[state]}
              </td>
              {SIZES.map((size) => (
                <td key={size} className="px-6 py-4 align-middle">
                  <div className="flex justify-center">
                    <BuildingBlocksTab size={size} state={state} />
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Interactive tab bar ────────────────────────────────────────────────────

const DEMO_TABS = [
  { id: 0, text: "همه" },
  { id: 1, text: "پوشاک" },
  { id: 2, text: "الکترونیک" },
  { id: 3, text: "خانه" },
  { id: 4, text: "ورزشی" },
];

function InteractiveTabs({ size }: { size: TSize }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex items-center bg-[#f6f6f6] rounded-xl p-2 overflow-x-auto gap-1" dir="rtl">
      {DEMO_TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActive(tab.id)}
          style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
        >
          <BuildingBlocksTab
            size={size}
            state={active === tab.id ? "Select" : "Default+BG"}
            text={tab.text}
            numTag={false}
            icon={false}
            divider={false}
          />
        </button>
      ))}
    </div>
  );
}

// ── Assembled Tab import ────────────────────────────────────────────────────

function AssembledTab() {
  return (
    <div className="overflow-x-auto bg-[#f6f6f6] rounded-xl p-3" dir="rtl">
      <Tab />
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────

export default function TabShowcase() {
  return (
    <div className="space-y-12">

      {/* Usage */}
      <div>
        <UsageBlock rules={[
          { icon: "do",   text: "Use only once per page — tabs appear a single time per screen" },
          { icon: "do",   text: "Use to switch between top-level sections of a single page" },
          { icon: "dont", text: "Do not repeat a tab bar within the same screen" },
          { icon: "dont", text: "Do not use tabs for multi-step flows or wizards" },
          { icon: "dont", text: "Do not nest tab bars inside each other" },
        ]} />
      </div>

      {/* Assembled Tab from import */}
      <div>
        <GroupLabel>Assembled Tab (8 items)</GroupLabel>
        <AssembledTab />
      </div>

      {/* Interactive demos */}
      <div className="space-y-6">
        <GroupLabel>Interactive — Small</GroupLabel>
        <InteractiveTabs size="Small" />

        <GroupLabel>Interactive — Large</GroupLabel>
        <InteractiveTabs size="Large" />

        <GroupLabel>Interactive — +Description</GroupLabel>
        <InteractiveTabs size="+Description" />
      </div>

      {/* Building block matrix */}
      <div>
        <GroupLabel>Building Block — All Sizes × States</GroupLabel>
        <BuildingBlockMatrix />
      </div>

      {/* Anatomy */}
      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
