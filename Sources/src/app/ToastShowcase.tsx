import { useState } from "react";
import ToastNotif from "@/imports/ToastNotif/index";

// ── Data ───────────────────────────────────────────────────────────────────

const STATES   = ["Error", "Warning", "Info", "Success"] as const;
const VARIANTS = ["two line", "One line"] as const;

type ToastState = typeof STATES[number];
type ToastText  = typeof VARIANTS[number];

const STATE_META: Record<ToastState, { color: string; label: string }> = {
  Error:   { color: "text-primary",                    label: "Error"   },
  Warning: { color: "text-[rgb(197,75,9)]",             label: "Warning" },
  Info:    { color: "text-[rgb(40,78,254)]",            label: "Info"    },
  Success: { color: "text-[rgb(2,160,164)]",            label: "Success" },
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
          style={{ maxWidth: 320 }}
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
    { element: "Container",     value: "bg-[#111] · rounded-[12px] · p-[8px] · w-[328px]",    token: "grayscale-900 · radius.m" },
    { element: "One-line h",    value: "min-h-[32px]",                                         token: "—" },
    { element: "Two-line h",    value: "min-h-[48px] (content driven)",                        token: "—" },
    { element: "Body text",     value: "Yekan Bakh Regular · 11px · lh 16px · white",          token: "caption.small · white" },
    { element: "Error icon",    value: "16×16px · #CA0B29",                                    token: "primary.700" },
    { element: "Warning icon",  value: "16×16px · #F7690A",                                    token: "orange.600" },
    { element: "Info icon",     value: "16×16px · #284EFE",                                    token: "blue.600" },
    { element: "Success icon",  value: "16×16px · #02A0A4",                                    token: "secondary.600" },
    { element: "Close button",  value: "16×16px · white X icon",                               token: "icon.neutral-inverse" },
    { element: "Shadow",        value: "0 2px 4px rgba(93,93,93,0.08)",                        token: "elevation.low" },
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


// ── Interactive demo ────────────────────────────────────────────────────────

type LiveToast = { id: number; state: ToastState; text: ToastText };
let nextId = 1;

function InteractiveDemo() {
  const [toasts, setToasts] = useState<LiveToast[]>([]);

  const dismiss = (id: number) =>
    setToasts((t) => t.filter((x) => x.id !== id));

  const fire = (state: ToastState, text: ToastText) => {
    const id = nextId++;
    setToasts((t) => [{ id, state, text }, ...t].slice(0, 6));
    setTimeout(() => dismiss(id), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Trigger buttons */}
      <div className="flex flex-wrap gap-3">
        {STATES.map((state) => (
          <div key={state} className="flex flex-col gap-2">
            {VARIANTS.map((text) => (
              <button
                key={text}
                onClick={() => fire(state, text)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  state === "Error"   ? "border-primary/30 text-primary hover:bg-primary/5"
                  : state === "Warning" ? "border-orange-500/30 text-[rgb(197,75,9)] hover:bg-orange-50"
                  : state === "Info"    ? "border-blue-500/30 text-[rgb(40,78,254)] hover:bg-blue-50"
                  : "border-teal-500/30 text-[rgb(2,160,164)] hover:bg-teal-50"
                }`}
              >
                {state} · {text === "two line" ? "2-line" : "1-line"}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Toast stack */}
      <div className="relative min-h-[80px]">
        <div className="flex flex-col gap-2">
          {toasts.map((t, i) => (
            <div
              key={t.id}
              style={{ animation: "toast-in 0.3s cubic-bezier(0.4,0,0.2,1) both" }}
            >
              <style>{`@keyframes toast-in{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}`}</style>
              <ToastNotif
                state={t.state}
                text={t.text}
                action={true}
              />
            </div>
          ))}
          {toasts.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-6">
              Click a button above to fire a toast
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main export ────────────────────────────────────────────────────────────

// Fix typo in StaticGrid render
function ToastGrid({ text, action }: { text: ToastText; action: boolean }) {
  return (
    <div className="flex flex-wrap gap-4">
      {STATES.map((state) => (
        <div key={state} className="flex flex-col gap-2">
          <ToastNotif state={state} text={text} action={action} />
          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] font-semibold ${STATE_META[state].color}`}>{STATE_META[state].label}</span>
            <span className="text-[10px] text-muted-foreground">· {text} · {action ? "with close" : "no close"}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ToastShowcase() {
  return (
    <div className="space-y-10">

      {/* Usage */}
      <div>
        <UsageBlock rules={[
          { icon: "do",   text: "Choose the variant based on message length and the urgency of feedback needed" },
          { icon: "do",   text: "One-line for brief confirmations and quick status updates" },
          { icon: "do",   text: "Two-line for messages that need additional context" },
          { icon: "do",   text: "Always include a close action for manual dismissal" },
          { icon: "dont", text: "Don't stack more than 3 toasts simultaneously" },
          { icon: "dont", text: "Don't use for critical errors that block the user" },
        ]} />
      </div>

      {/* Interactive */}
      <div>
        <GroupLabel>Interactive — click to fire a toast</GroupLabel>
        <div className="rounded-2xl border border-border bg-muted/20 p-6">
          <InteractiveDemo />
        </div>
      </div>

      {/* Two-line with action */}
      <div>
        <GroupLabel>Two-line · With Close</GroupLabel>
        <ToastGrid text="two line" action={true} />
      </div>

      {/* Two-line without action */}
      <div>
        <GroupLabel>Two-line · Without Close</GroupLabel>
        <ToastGrid text="two line" action={false} />
      </div>

      {/* One-line with action */}
      <div>
        <GroupLabel>One-line · With Close</GroupLabel>
        <ToastGrid text="One line" action={true} />
      </div>

      {/* One-line without action */}
      <div>
        <GroupLabel>One-line · Without Close</GroupLabel>
        <ToastGrid text="One line" action={false} />
      </div>

      {/* Anatomy */}
      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
