import { useState } from "react";
import Radio from "@/imports/Radio/index";

const TYPES   = ["Default", "Select"] as const;
const STATES  = ["Enable", "Disable"] as const;
const LABELS  = ["None", "Single", "+Sub"] as const;

type RType  = typeof TYPES[number];
type RState = typeof STATES[number];
type RLabel = typeof LABELS[number];

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Circle – Default Off",  value: "20×20px · #454545 outline · no fill",               token: "grayscale-800" },
    { element: "Circle – Select On",    value: "20×20px · #454545 fill · white dot inside",          token: "grayscale-800" },
    { element: "Circle – Disable",      value: "20×20px · #B0B0B0",                                  token: "grayscale-300" },
    { element: "Label – Single",        value: "Regular · 12px · lh 18px · #454545",                 token: "content.small · grayscale-800" },
    { element: "Label – Disable",       value: "Regular · 12px · #b0b0b0",                           token: "grayscale-300" },
    { element: "Title (+Sub)",          value: "SemiBold · 12px · lh 18px · #454545",                token: "caption.medium · grayscale-800" },
    { element: "Subtitle (+Sub)",       value: "Regular · 10px · lh 14px · #888",                    token: "caption.small · grayscale-400" },
    { element: "Gap (radio + label)",   value: "4px",                                                token: "spacing.2xs" },
    { element: "Max width",             value: "328px",                                              token: "—" },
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

// ── Full matrix ─────────────────────────────────────────────────────────────

function FullMatrix() {
  const rows: { type: RType; state: RState; rowLabel: string }[] = [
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
              <th key={l} className="pb-3 px-8 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">
                {l === "None" ? "No Label" : l}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ type, state, rowLabel }, ri) => (
            <tr key={rowLabel} className={ri % 2 === 0 ? "bg-background" : "bg-muted/20"}>
              <td className="pr-6 py-5 text-xs font-medium text-foreground align-middle whitespace-nowrap">{rowLabel}</td>
              {LABELS.map((lable) => (
                <td key={lable} className="px-8 py-5 align-middle">
                  <div className="flex justify-center" dir="rtl">
                    <Radio type={type} state={state} lable={lable} />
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

const DEMO_OPTIONS = [
  { id: "a", label: "گزینه اول" },
  { id: "b", label: "گزینه دوم" },
  { id: "c", label: "گزینه سوم" },
  { id: "d", label: "گزینه چهارم (غیرفعال)" },
];

function InteractiveDemo() {
  const [selected, setSelected] = useState<string>("a");
  return (
    <div className="flex flex-col gap-3">
      {DEMO_OPTIONS.map((opt) => {
        const isDisabled = opt.id === "d";
        const isSelected = selected === opt.id;
        return (
          <button
            key={opt.id}
            onClick={() => !isDisabled && setSelected(opt.id)}
            style={{ background: "none", border: "none", padding: 0, cursor: isDisabled ? "not-allowed" : "pointer", textAlign: "right" }}
          >
            <Radio
              type={isSelected ? "Select" : "Default"}
              state={isDisabled ? "Disable" : "Enable"}
              lable="Single"
              singleLable={opt.label}
            />
          </button>
        );
      })}
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────

export default function RadioShowcase() {
  return (
    <div className="space-y-12">

      <div>
        <GroupLabel>Interactive — click to select</GroupLabel>
        <div className="rounded-2xl border border-border bg-muted/20 p-8 flex justify-center">
          <InteractiveDemo />
        </div>
      </div>

      <div>
        <GroupLabel>Full Matrix — Type × State × Label</GroupLabel>
        <FullMatrix />
      </div>

      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
