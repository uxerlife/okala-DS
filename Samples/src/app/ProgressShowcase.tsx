import LinearDeterminateProgressIndicator from "@/imports/LinearDeterminateProgressIndicator/index";

const STATES = ["0", "12", "25", "50", "75", "100"] as const;
const TYPES  = ["Default", "On inverse"] as const;

type PState = typeof STATES[number];
type PType  = typeof TYPES[number];

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Track",              value: "w-[360px] · bg-white (Default) / transparent (On inverse)", token: "—" },
    { element: "Height – Default",   value: "1px",                                                       token: "—" },
    { element: "Height – On inverse","value": "2px",                                                     token: "—" },
    { element: "Progress – Default", value: "#F01436 (primary-600)",                                     token: "primary.600" },
    { element: "Track – Default",    value: "#F6F6F6 (grayscale-50)",                                    token: "grayscale-50" },
    { element: "Progress – inverse", value: "white",                                                     token: "white" },
    { element: "Remaining – inverse","value": "#6D6D6D",                                                 token: "grayscale-600" },
    { element: "Cap",                value: "round strokeLinecap",                                       token: "—" },
    { element: "States",             value: "0 / 12 / 25 / 50 / 75 / 100 (%)",                          token: "—" },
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

function ProgressGrid() {
  return (
    <div className="space-y-10">
      {/* Default */}
      <div>
        <GroupLabel>Default</GroupLabel>
        <div className="flex flex-col gap-5 bg-white rounded-xl border border-border p-6">
          {STATES.map((state) => (
            <div key={state} className="flex items-center gap-4">
              <span className="text-[10px] font-mono text-muted-foreground w-8 text-right shrink-0">{state}%</span>
              <LinearDeterminateProgressIndicator type="Default" state={state} />
            </div>
          ))}
        </div>
      </div>

      {/* On inverse */}
      <div>
        <GroupLabel>On Inverse (dark background)</GroupLabel>
        <div className="flex flex-col gap-5 bg-[#111] rounded-xl p-6">
          {STATES.map((state) => (
            <div key={state} className="flex items-center gap-4">
              <span className="text-[10px] font-mono text-[#888] w-8 text-right shrink-0">{state}%</span>
              <LinearDeterminateProgressIndicator type="On inverse" state={state} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Interactive demo ────────────────────────────────────────────────────────

function InteractiveDemo() {
  const [idx, setIdx] = [
    0,
    (v: number) => {
      /* managed below */
      void v;
    },
  ];
  return null; // replaced below
}

import { useState, useEffect } from "react";

function AnimatedProgress() {
  const steps: PState[] = ["0", "12", "25", "50", "75", "100"];
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (step >= steps.length - 1) { setRunning(false); return; }
    const t = setTimeout(() => setStep((s) => s + 1), 600);
    return () => clearTimeout(t);
  }, [running, step]);

  const reset = () => { setStep(0); setRunning(false); };
  const start = () => { if (step >= steps.length - 1) reset(); setRunning(true); };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-muted-foreground w-12 text-right">{steps[step]}%</span>
          <LinearDeterminateProgressIndicator type="Default" state={steps[step]} />
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono text-[#888] w-12 text-right">{steps[step]}%</span>
          <div className="bg-[#111] rounded-lg px-3 py-2">
            <LinearDeterminateProgressIndicator type="On inverse" state={steps[step]} />
          </div>
        </div>
      </div>
      <div className="flex gap-3">
        <button
          onClick={start}
          disabled={running}
          className="px-4 py-1.5 rounded-lg text-xs font-medium bg-primary text-white disabled:opacity-40"
        >
          {step >= steps.length - 1 ? "Restart" : running ? "Running…" : "Play"}
        </button>
        <button onClick={reset} className="px-4 py-1.5 rounded-lg text-xs font-medium border border-border text-muted-foreground hover:text-foreground">
          Reset
        </button>
        {/* Manual step buttons */}
        <div className="flex gap-1 ml-2">
          {steps.map((s, i) => (
            <button
              key={s}
              onClick={() => { setRunning(false); setStep(i); }}
              className={`px-2 py-1 rounded text-[10px] font-mono border transition-colors ${i === step ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:text-foreground"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProgressShowcase() {
  return (
    <div className="space-y-12">

      <div>
        <GroupLabel>Interactive</GroupLabel>
        <AnimatedProgress />
      </div>

      <ProgressGrid />

      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
