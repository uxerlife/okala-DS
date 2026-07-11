import { useState } from "react";
import Toggle from "@/imports/Toggle-1/index";

// ── Data ───────────────────────────────────────────────────────────────────

const TYPES   = ["Default", "Select"] as const;
const STATES  = ["Enable", "Disable"] as const;
const LABELS  = ["None", "Single", "+Sub"] as const;

type TType  = typeof TYPES[number];
type TState = typeof STATES[number];
type TLabel = typeof LABELS[number];

// ── Helpers ────────────────────────────────────────────────────────────────

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Track — Default Off",  value: "33×20px · #F6F6F6 (light gray)",          token: "grayscale-50" },
    { element: "Track — Select On",    value: "33×20px · #454545 (dark)",                 token: "grayscale-800" },
    { element: "Track — Disable",      value: "33×20px · #B0B0B0",                        token: "grayscale-300" },
    { element: "Thumb",                value: "white circle · moves on type change",       token: "white" },
    { element: "Check icon",           value: "visible when type=Select",                  token: "—" },
    { element: "Label — None",         value: "no text",                                   token: "—" },
    { element: "Label — Single",       value: "Regular · 12px · lh 18px · #454545",        token: "content.small · grayscale-800" },
    { element: "Label — Disable",      value: "Regular · 12px · #b0b0b0",                  token: "grayscale-300" },
    { element: "Title (+Sub)",         value: "SemiBold · 12px · lh 18px · #454545",       token: "caption.medium · grayscale-800" },
    { element: "Subtitle (+Sub)",      value: "Regular · 10px · lh 14px · #888",           token: "caption.small · grayscale-400" },
    { element: "Gap (toggle + label)", value: "4px",                                       token: "spacing.2xs" },
    { element: "Padding",             value: "2px",                                        token: "—" },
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

// ── Full matrix ────────────────────────────────────────────────────────────

function FullMatrix() {
  const rows: { type: TType; state: TState; rowLabel: string }[] = [
    { type: "Default", state: "Enable",  rowLabel: "Default · Enable"  },
    { type: "Select",  state: "Enable",  rowLabel: "Select · Enable"   },
    { type: "Default", state: "Disable", rowLabel: "Default · Disable" },
    { type: "Select",  state: "Disable", rowLabel: "Select · Disable"  },
  ];
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="text-left pr-6 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-36">Type · State</th>
            {LABELS.map((l) => (
              <th key={l} className="pb-3 px-8 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">{l === "None" ? "No Label" : l}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ type, state, rowLabel }, ri) => (
            <tr key={rowLabel} className={ri % 2 === 0 ? "bg-background" : "bg-muted/20"}>
              <td className="pr-6 py-5 text-xs font-medium text-foreground align-middle whitespace-nowrap">{rowLabel}</td>
              {LABELS.map((lable) => (
                <td key={lable} className="px-8 py-5 align-middle">
                  <div className="flex justify-center">
                    <Toggle type={type} state={state} lable={lable} />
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

// ── Interactive demo ────────────────────────────────────────────────────────

type DemoItem = { id: number; label: string; type: TType; state: TState };

const DEMO_ITEMS: DemoItem[] = [
  { id: 1, label: "اعلان‌ها",        type: "Default", state: "Enable"  },
  { id: 2, label: "حالت تاریک",      type: "Default", state: "Disable" },
  { id: 3, label: "پس‌زمینه داده",   type: "Default", state: "Enable"  },
  { id: 4, label: "ذخیره خودکار",    type: "Default", state: "Enable"  },
];

function InteractiveDemo() {
  const [items, setItems] = useState<DemoItem[]>(DEMO_ITEMS);

  const toggle = (id: number) =>
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, type: item.type === "Default" ? "Select" : "Default" }
          : item
      )
    );

  return (
    <div className="flex flex-col gap-4 max-w-xs" dir="rtl">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => toggle(item.id)}
          className="flex items-center justify-between w-full text-right bg-transparent border-none cursor-pointer p-0"
        >
          <Toggle
            type={item.type}
            state={item.state}
            lable="Single"
            singleLable={item.label}
          />
        </button>
      ))}
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────

export default function SwitchShowcase() {
  return (
    <div className="space-y-12">

      {/* Interactive */}
      <div>
        <GroupLabel>Interactive — click to toggle</GroupLabel>
        <div className="rounded-2xl border border-border bg-muted/20 p-8 flex justify-center">
          <InteractiveDemo />
        </div>
      </div>

      {/* Full matrix */}
      <div>
        <GroupLabel>Full Matrix — Type × State × Label</GroupLabel>
        <FullMatrix />
      </div>

      {/* Anatomy */}
      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
