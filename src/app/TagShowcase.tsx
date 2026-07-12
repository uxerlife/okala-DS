import Tag from "@/imports/Tag/index";
import PromoTag from "@/imports/PromoTag/index";

// ── Data ───────────────────────────────────────────────────────────────────

const TAG_TYPES = [
  "Primary",
  "secondary",
  "Red",
  "Tertiary",
  "Tertiary- text1",
  "Tertiary-text2",
  "Gra",
  "Gray",
  "Error",
] as const;

const TAG_STYLES = ["Pill", "Round"] as const;

type TType  = typeof TAG_TYPES[number];
type TStyle = typeof TAG_STYLES[number];

// Which type+style combos actually render (from the component logic)
const VALID: { type: TType; style: TStyle; label: string }[] = [
  { type: "Primary",        style: "Pill",  label: "Primary · Pill" },
  { type: "Primary",        style: "Round", label: "Primary · Round" },
  { type: "secondary",      style: "Pill",  label: "Secondary · Pill" },
  { type: "secondary",      style: "Round", label: "Secondary · Round" },
  { type: "Red",            style: "Pill",  label: "Red · Pill" },
  { type: "Tertiary",       style: "Round", label: "Tertiary · Round" },
  { type: "Tertiary- text1",style: "Pill",  label: "Tertiary text1 · Pill" },
  { type: "Tertiary-text2", style: "Pill",  label: "Tertiary text2 · Pill" },
  { type: "Gra",            style: "Round", label: "Gra · Round" },
  { type: "Gray",           style: "Round", label: "Gray · Round" },
  { type: "Error",          style: "Round", label: "Error · Round" },
];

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

// ── Tag section ─────────────────────────────────────────────────────────────

function TagGrid() {
  return (
    <div className="flex flex-wrap gap-6 items-start">
      {VALID.map(({ type, style, label }) => (
        <div key={label} className="flex flex-col items-center gap-2">
          <div className="flex items-center justify-center h-10">
            <Tag type={type} style={style} size="Default" />
          </div>
          <span className="text-[10px] font-mono text-muted-foreground text-center leading-tight" style={{ maxWidth: 90 }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ── Promo Tag section ───────────────────────────────────────────────────────

function PromoTagGrid() {
  return (
    <div className="flex flex-wrap gap-8 items-start">
      {(["Large", "Medium"] as const).map((size) => (
        <div key={size} className="flex flex-col items-start gap-2">
          <PromoTag size={size} />
          <span className="text-[10px] font-mono text-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────

export default function TagShowcase() {
  return (
    <div className="space-y-12">

      {/* ══ Tag ═══════════════════════════════════════════════════════════ */}
      <div className="space-y-6">
        <div>
          <h3 className="text-base font-semibold text-foreground mb-1">Tag</h3>
          <UsageBlock rules={[
            { icon: "do",   text: "Use only on product cards where a product is represented" },
            { icon: "dont", text: "Do not use tags outside of product card contexts" },
            { icon: "dont", text: "Do not mix more than two tag types on a single card" },
          ]} />
        </div>

        <div>
          <GroupLabel>All Variants — Type × Style</GroupLabel>
          <TagGrid />
        </div>

        <div>
          <GroupLabel>Anatomy</GroupLabel>
          <AnatomyTable rows={[
            { element: "Pill height",        value: "h-[20px] · px-[8px] · rounded-[999px]",            token: "radius.full" },
            { element: "Round size",         value: "20×20px or 24×24px (type dependent)",               token: "—" },
            { element: "Primary Pill bg",    value: "#ff3151",                                           token: "primary.500" },
            { element: "Secondary Pill bg",  value: "#454545",                                           token: "grayscale-800" },
            { element: "Red Pill bg",        value: "#faecee",                                           token: "primary.50" },
            { element: "Red Pill text",      value: "#f01436 · SemiBold · 12px",                         token: "primary.600" },
            { element: "Tertiary Pill bg",   value: "#f6f6f6 · border white",                            token: "grayscale-50" },
            { element: "Round numbers",      value: "Yekan Bakh SemiBold · 12px · lh 18px",             token: "caption.medium" },
            { element: "Error Round icon",   value: "16×16px warning icon · white",                      token: "icon.neutral-inverse" },
            { element: "Tertiary text1",     value: "SemiBold · 10px · #454545 + arrow",                 token: "grayscale-800" },
            { element: "Tertiary text2",     value: "Regular · 10px · #888 + SemiBold · 10px · #454545", token: "grayscale-400" },
          ]} />
        </div>
      </div>

      {/* ══ Promo Tag ═════════════════════════════════════════════════════ */}
      <div className="space-y-6 pt-6 border-t border-border">
        <div>
          <h3 className="text-base font-semibold text-foreground mb-1">Promo Tag</h3>
          <UsageBlock rules={[
            { icon: "do",   text: "Use only on product cards to highlight promotional content" },
            { icon: "dont", text: "Do not use outside of product card contexts" },
          ]} />
        </div>

        <div>
          <GroupLabel>Sizes — Large &amp; Medium</GroupLabel>
          <PromoTagGrid />
        </div>

        <div>
          <GroupLabel>Anatomy</GroupLabel>
          <AnatomyTable rows={[
            { element: "Large container",   value: "w-[129px] · h-[32px] · rounded-bl-[12px] · overflow-clip",  token: "radius.m" },
            { element: "Medium container",  value: "w-[103px] · h-[32px] · rounded-bl-[12px] · overflow-clip",  token: "radius.m" },
            { element: "Background",        value: "linear-gradient(-0.37°, #f6f6f6 36% → transparent 96%)",     token: "grayscale-50" },
            { element: "Megaphone icon",    value: "16×16px · #888888 · positioned left-[6px] top-[10px]",       token: "grayscale-400" },
            { element: "Rounded corner",    value: "Bottom-left only (rounded-bl-[12px])",                       token: "radius.m" },
          ]} />
        </div>
      </div>

    </div>
  );
}
