import TextField from "@/imports/TextField-1/index";

// ── Multiline wrapper — real textarea at 150px min-height ──────────────────

const BORDER_BY_STATE: Record<string, string> = {
  "Default- on primary": "1px solid #f6f6f6",
  "Fill":                "1px solid #e7e7e7",
  "Focus":               "1px solid #e7e7e7",
  "Error":               "1px solid #ca0b29",
  "Success":             "1px solid #02a0a4",
  "Disable":             "none",
};

function MultilineField({ state }: { state: string }) {
  const isDisable = state === "Disable";
  const isFocus   = state === "Focus";
  return (
    <div style={{ width: 328, display: "flex", flexDirection: "column", gap: 8 }}>
      {/* Title */}
      <p style={{ fontSize: 12, color: isDisable ? "#b0b0b0" : "#454545", fontFamily: '"Yekan Bakh FaNum", sans-serif', textAlign: "right", lineHeight: "18px" }}>
        عنوان
      </p>
      {/* Textarea box */}
      <div style={{
        background: isDisable ? "#e7e7e7" : "#fff",
        border: BORDER_BY_STATE[state] ?? "1px solid #e7e7e7",
        borderRadius: 12,
        padding: "8px 8px",
        minHeight: 150,
        display: "flex",
        flexDirection: "column",
      }}>
        <textarea
          disabled={isDisable}
          placeholder={isDisable ? "" : "متن آزمایشی"}
          autoFocus={isFocus}
          style={{
            flex: 1,
            minHeight: 130,
            background: "transparent",
            border: "none",
            outline: "none",
            resize: "none",
            fontFamily: '"Yekan Bakh FaNum", sans-serif',
            fontSize: 13,
            color: isDisable ? "#b0b0b0" : "#111",
            direction: "rtl",
            textAlign: "right",
            lineHeight: "20px",
          }}
        />
      </div>
    </div>
  );
}

// ── Data ───────────────────────────────────────────────────────────────────

const STATES = [
  "Default- on primary",
  "Fill",
  "Focus",
  "Error",
  "Success",
  "Disable",
] as const;

const TYPES = ["Basic", "Multiline", "OTP"] as const;

type TState = typeof STATES[number];
type TType  = typeof TYPES[number];

const STATE_META: Record<TState, { label: string; color: string; border: string }> = {
  "Default- on primary": { label: "Default",  color: "text-muted-foreground",        border: "border-border" },
  "Fill":                { label: "Fill",     color: "text-foreground",              border: "border-border" },
  "Focus":               { label: "Focus",    color: "text-muted-foreground",        border: "border-border" },
  "Error":               { label: "Error",    color: "text-primary",                 border: "border-primary/30" },
  "Success":             { label: "Success",  color: "text-[rgb(2,160,164)]",        border: "border-[rgb(2,160,164)]/30" },
  "Disable":             { label: "Disable",  color: "text-muted-foreground/50",     border: "border-border/30" },
};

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
    { element: "Container",        value: "w-[328px] · flex-col · gap-[8px]",                           token: "—" },
    { element: "Input area",       value: "min-h-[40px] · bg-white · rounded-[12px] · px-[8px] py-[4px]", token: "radius.m · spacing.xs/2xs" },
    { element: "Title",            value: "Yekan Bakh Regular · 12px · lh 18px · #454545",              token: "caption.large · grayscale-800" },
    { element: "Input text",       value: "Yekan Bakh Regular · 13px · lh 20px",                        token: "content.small" },
    { element: "Placeholder",      value: "#b0b0b0",                                                    token: "grayscale-300" },
    { element: "Border – Default", value: "1px · #f6f6f6",                                              token: "grayscale-50" },
    { element: "Border – Focus",   value: "1px · #e7e7e7",                                              token: "grayscale-100" },
    { element: "Border – Error",   value: "1px · #ca0b29",                                              token: "primary.700" },
    { element: "Border – Success", value: "1px · #02a0a4",                                              token: "secondary.600" },
    { element: "BG – Disable",     value: "#e7e7e7 (no border)",                                        token: "grayscale-100" },
    { element: "Prefix/Suffix",    value: "18×18px rounded-[999px] icon button",                        token: "radius.full" },
    { element: "OTP cell",         value: "40×40px per digit · rounded-[12px]",                         token: "radius.m" },
    { element: "Multiline",        value: "min-h-[96px] (grows with content)",                          token: "—" },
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

// ── Sections ───────────────────────────────────────────────────────────────

function StatesBadge({ state }: { state: TState }) {
  const m = STATE_META[state];
  return (
    <span className={`text-[10px] font-semibold border px-2 py-0.5 rounded-full ${m.color} ${m.border}`}>
      {m.label}
    </span>
  );
}

function StatesGrid() {
  return (
    <div className="flex flex-wrap gap-6">
      {STATES.map((state) => (
        <div key={state} className="flex flex-col gap-2">
          <TextField
            state={state}
            type="Basic"
            onBackground="Primary"
            prefix={true}
            suffix={true}
            title={true}
          />
          <StatesBadge state={state} />
        </div>
      ))}
    </div>
  );
}

function TypesGrid() {
  return (
    <div className="flex flex-wrap gap-6 items-start">
      {TYPES.map((type) => (
        <div key={type} className="flex flex-col gap-2">
          {type === "Multiline" ? (
            <MultilineField state="Fill" />
          ) : (
            <TextField
              state="Fill"
              type={type}
              onBackground="Primary"
              prefix={false}
              suffix={false}
              title={true}
            />
          )}
          <span className="text-[10px] font-mono text-muted-foreground">{type}</span>
        </div>
      ))}
    </div>
  );
}

function PrefixSuffixGrid() {
  const combos = [
    { prefix: false, suffix: false, label: "No prefix / no suffix" },
    { prefix: true,  suffix: false, label: "Prefix only" },
    { prefix: false, suffix: true,  label: "Suffix only" },
    { prefix: true,  suffix: true,  label: "Both" },
  ] as const;
  return (
    <div className="flex flex-wrap gap-6">
      {combos.map((c) => (
        <div key={c.label} className="flex flex-col gap-2">
          <TextField
            state="Fill"
            type="Basic"
            onBackground="Primary"
            prefix={c.prefix}
            suffix={c.suffix}
            title={true}
          />
          <span className="text-[10px] font-mono text-muted-foreground">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

function FullMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="text-left pr-4 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-28">State</th>
            {TYPES.map((t) => (
              <th key={t} className="pb-3 px-4 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {STATES.map((state, si) => (
            <tr key={state} className={si % 2 === 0 ? "bg-background" : "bg-muted/20"}>
              <td className="pr-4 py-4 align-top">
                <StatesBadge state={state} />
              </td>
              {TYPES.map((type) => (
                <td key={type} className="px-4 py-4 align-top">
                  {type === "Multiline" ? (
                    <MultilineField state={state} />
                  ) : (
                    <TextField
                      state={state}
                      type={type}
                      onBackground="Primary"
                      prefix={true}
                      suffix={true}
                      title={true}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Main export ────────────────────────────────────────────────────────────

export default function TextFieldShowcase() {
  return (
    <div className="space-y-12">

      {/* States — Basic */}
      <div>
        <GroupLabel>States — Basic / with prefix &amp; suffix</GroupLabel>
        <StatesGrid />
      </div>

      {/* Types */}
      <div>
        <GroupLabel>Types — Basic · Multiline · OTP</GroupLabel>
        <TypesGrid />
      </div>

      {/* Prefix / Suffix */}
      <div>
        <GroupLabel>Prefix &amp; Suffix combinations</GroupLabel>
        <PrefixSuffixGrid />
      </div>

      {/* Full matrix */}
      <div>
        <GroupLabel>Full Matrix — All States × Types</GroupLabel>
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
