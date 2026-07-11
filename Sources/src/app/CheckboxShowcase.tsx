import { useState } from "react";
import CheckBox from "@/imports/CheckBox-2/index";

const TYPES   = ["Default", "Selected", "Interminate"] as const;
const STATES  = ["Enable", "Disable"] as const;
const LABELS  = ["None", "Single", "+Sub"] as const;

type CType  = typeof TYPES[number];
type CState = typeof STATES[number];
type CLabel = typeof LABELS[number];

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Box – Default Off",    value: "20×20px · #454545 outline · white fill",            token: "grayscale-800" },
    { element: "Box – Selected",       value: "20×20px · #454545 fill · white checkmark",           token: "grayscale-800" },
    { element: "Box – Interminate",    value: "20×20px · #454545 fill · white minus bar",           token: "grayscale-800" },
    { element: "Box – Disable",        value: "20×20px · #B0B0B0",                                  token: "grayscale-300" },
    { element: "Label – Single",       value: "Regular · 12px · lh 18px · #454545",                 token: "content.small · grayscale-800" },
    { element: "Title (+Sub)",         value: "SemiBold · 12px · lh 18px · #454545",                token: "caption.medium · grayscale-800" },
    { element: "Subtitle (+Sub)",      value: "Regular · 10px · lh 14px · #888",                    token: "caption.small · grayscale-400" },
    { element: "Gap",                  value: "4px",                                                token: "spacing.2xs" },
    { element: "Max width",            value: "328px",                                              token: "—" },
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
  const rows: { type: CType; state: CState; rowLabel: string }[] = [
    { type: "Default",    state: "Enable",  rowLabel: "Default · Enable"      },
    { type: "Selected",   state: "Enable",  rowLabel: "Selected · Enable"     },
    { type: "Interminate",state: "Enable",  rowLabel: "Interminate · Enable"  },
    { type: "Default",    state: "Disable", rowLabel: "Default · Disable"     },
    { type: "Selected",   state: "Disable", rowLabel: "Selected · Disable"    },
    { type: "Interminate",state: "Disable", rowLabel: "Interminate · Disable" },
  ];
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="text-left pr-6 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-44">Type · State</th>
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
                  <div className="flex justify-center">
                    <CheckBox type={type} state={state} lable={lable} />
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

const DEMO_ITEMS = [
  { id: "a", label: "گزینه اول",                  disabled: false },
  { id: "b", label: "گزینه دوم",                  disabled: false },
  { id: "c", label: "گزینه سوم",                  disabled: false },
  { id: "d", label: "گزینه غیرفعال",             disabled: true  },
];

function InteractiveDemo() {
  const [checked, setChecked] = useState<Set<string>>(new Set(["a"]));

  const toggle = (id: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  // parent checkbox: all selected → Selected, some → Interminate, none → Default
  const enabledIds = DEMO_ITEMS.filter((d) => !d.disabled).map((d) => d.id);
  const checkedCount = enabledIds.filter((id) => checked.has(id)).length;
  const parentType: CType =
    checkedCount === enabledIds.length ? "Selected"
    : checkedCount > 0 ? "Interminate"
    : "Default";

  const toggleAll = () => {
    if (checkedCount === enabledIds.length) setChecked(new Set());
    else setChecked(new Set(enabledIds));
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Parent */}
      <button
        onClick={toggleAll}
        style={{ background: "none", border: "none", padding: 0, cursor: "pointer", textAlign: "right" }}
      >
        <CheckBox type={parentType} state="Enable" lable="Single" singleLable="انتخاب همه" />
      </button>
      <div className="border-t border-border ml-6 pt-3 flex flex-col gap-3">
        {DEMO_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => !item.disabled && toggle(item.id)}
            style={{ background: "none", border: "none", padding: 0, cursor: item.disabled ? "not-allowed" : "pointer", textAlign: "right" }}
          >
            <CheckBox
              type={checked.has(item.id) ? "Selected" : "Default"}
              state={item.disabled ? "Disable" : "Enable"}
              lable="Single"
              singleLable={item.label}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────

export default function CheckboxShowcase() {
  return (
    <div className="space-y-12">

      <div>
        <GroupLabel>Interactive — click to check · parent auto-updates</GroupLabel>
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
