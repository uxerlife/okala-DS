import PlainTooltip from "@/imports/PlainTooltip/index";
import RichTooltip from "@/imports/RichTooltip/index";

// ── Data ───────────────────────────────────────────────────────────────────

const DIRECTIONS  = ["Up", "Down", "Left", "Right"] as const;
const PLACEMENTS  = ["Center", "Start", "End"] as const;

type Dir = typeof DIRECTIONS[number];
type Plc = typeof PLACEMENTS[number];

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
          style={{ maxWidth: 300 }}
        >
          <span className="shrink-0 font-bold">{r.icon === "do" ? "✓" : "✕"}</span>
          <span>{r.text}</span>
        </div>
      ))}
    </div>
  );
}

// ── Anatomy table ──────────────────────────────────────────────────────────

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

// ── Plain Tooltip grid ─────────────────────────────────────────────────────

// Padding so the arrow that overflows the tooltip box is visible
const DIR_PAD: Record<Dir, string> = {
  Up:    "pt-3",
  Down:  "pb-3",
  Left:  "pl-3",
  Right: "pr-3",
};

function PlainGrid() {
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="text-left pr-4 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-20">Direction</th>
            {PLACEMENTS.map((p) => (
              <th key={p} className="pb-3 px-6 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">{p}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DIRECTIONS.map((dir, di) => (
            <tr key={dir} className={di % 2 === 0 ? "bg-background" : "bg-muted/20"}>
              <td className="pr-4 py-4 text-xs font-medium text-foreground align-middle">{dir}</td>
              {PLACEMENTS.map((plc) => (
                <td key={plc} className={`px-6 py-4 align-middle ${DIR_PAD[dir]}`}>
                  <div className="flex items-center justify-center">
                    <PlainTooltip direction={dir} placement={plc} />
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

// ── Rich Tooltip grid ──────────────────────────────────────────────────────

const RICH_DIR_PAD: Record<Dir, string> = {
  Up:    "pt-4",
  Down:  "pb-4",
  Left:  "pl-4",
  Right: "pr-4",
};

function RichGrid({ withActions }: { withActions: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="text-left pr-4 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-20">Direction</th>
            {PLACEMENTS.map((p) => (
              <th key={p} className="pb-3 px-4 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">{p}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DIRECTIONS.map((dir, di) => (
            <tr key={dir} className={di % 2 === 0 ? "bg-background" : "bg-muted/20"}>
              <td className="pr-4 py-6 text-xs font-medium text-foreground align-middle">{dir}</td>
              {PLACEMENTS.map((plc) => (
                <td key={plc} className={`px-4 py-6 align-middle ${RICH_DIR_PAD[dir]}`}>
                  <div className="flex items-center justify-center">
                    <RichTooltip
                      property2={dir}
                      property3={plc}
                      action={withActions}
                      title="عنوان"
                      description="توضیح"
                    />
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

// ── Main export ────────────────────────────────────────────────────────────

export default function TooltipShowcase() {
  return (
    <div className="space-y-14">

      {/* ══ Plain Tooltip ══════════════════════════════════════════════════ */}
      <div className="space-y-6">
        <div>
          <h3 className="text-base font-semibold text-foreground mb-1">Plain Tooltip</h3>
          <p className="text-xs text-muted-foreground mb-4">
            Dark pill · single line text · 4 directions × 3 placements
          </p>
          <UsageBlock rules={[
            { icon: "do",   text: "Briefly describe a UI element" },
            { icon: "do",   text: "Best for icon-only buttons and label-free fields" },
            { icon: "dont", text: "Avoid wrapping text to multiple lines" },
          ]} />
        </div>

        <div>
          <GroupLabel>All Variants — Direction × Placement</GroupLabel>
          <PlainGrid />
        </div>

        <div>
          <GroupLabel>Anatomy</GroupLabel>
          <AnatomyTable rows={[
            { element: "Container",   value: "bg-[#454545] · rounded-[8px] · p-[8px]",         token: "grayscale-800 · radius.s" },
            { element: "Text",        value: "Yekan Bakh Regular · 12px · lh 18px · white",     token: "caption.large" },
            { element: "Max width",   value: "312px",                                           token: "—" },
            { element: "Arrow size",  value: "8×4px",                                           token: "—" },
            { element: "Arrow Up",    value: "top-[-4px] · centered or offset per placement",   token: "—" },
            { element: "Arrow Down",  value: "bottom-[-4px]",                                   token: "—" },
            { element: "Arrow Left",  value: "left-[-4px]",                                     token: "—" },
            { element: "Arrow Right", value: "right-[-4px]",                                    token: "—" },
            { element: "Shadow",      value: "drop-shadow 0 2px 4px rgba(93,93,93,0.08)",       token: "elevation.low" },
          ]} />
        </div>
      </div>

      {/* ══ Rich Tooltip ═══════════════════════════════════════════════════ */}
      <div className="space-y-6">
        <div>
          <h3 className="text-base font-semibold text-foreground mb-1">Rich Tooltip</h3>
          <p className="text-xs text-muted-foreground mb-4">
            White card · title + description + optional actions · 4 directions × 3 placements
          </p>
          <UsageBlock rules={[
            { icon: "do",   text: "Best for definitions or feature explanations" },
            { icon: "do",   text: "Keep subheads to one line" },
            { icon: "do",   text: "Include subhead when tooltip auto-appears on page load" },
            { icon: "do",   text: "Supports optional link and up to two action buttons" },
            { icon: "dont", text: "Avoid using without a title when actions are present" },
          ]} />
        </div>

        <div>
          <GroupLabel>With Actions</GroupLabel>
          <RichGrid withActions={true} />
        </div>

        <div>
          <GroupLabel>Without Actions</GroupLabel>
          <RichGrid withActions={false} />
        </div>

        <div>
          <GroupLabel>Anatomy</GroupLabel>
          <AnatomyTable rows={[
            { element: "Container",       value: "bg-white · rounded-[8px] · p-[8px] · w-[328px]",    token: "radius.s" },
            { element: "Title",           value: "Yekan Bakh SemiBold · 12px · lh 18px · #454545",    token: "caption.medium · grayscale-800" },
            { element: "Description",     value: "Yekan Bakh Regular · 10px · lh 14px · #888",        token: "caption.small · grayscale-400" },
            { element: "Close button",    value: "24×24px · rounded-[999px] · border #D1D1D1",        token: "radius.full · grayscale-200" },
            { element: "Primary action",  value: "bg-primary-600 · h-[24px] · rounded-[999px]",       token: "primary.600 · radius.full" },
            { element: "Secondary action","value": "border #D1D1D1 · h-[24px] · rounded-[999px]",    token: "grayscale-200 · radius.full" },
            { element: "Action text",     value: "Yekan Bakh SemiBold · 12px · lh 18px",             token: "caption.medium" },
            { element: "Arrow size",      value: "12×6px",                                            token: "—" },
            { element: "Shadow",          value: "drop-shadow 0 2px 4px rgba(93,93,93,0.08)",         token: "elevation.low" },
          ]} />
        </div>
      </div>

    </div>
  );
}
