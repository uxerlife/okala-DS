import { useState, useEffect, useRef } from "react";
import Button from "@/imports/Button/index";
import ButtonPrimaryLarge from "@/imports/Button-1/index";

// ── Data ───────────────────────────────────────────────────────────────────

const TYPES = ["Primary", "Secondary", "Tertiary", "Outline", "Utility", "Destructive", "Link", "Ghost"] as const;
const SIZES = ["Large", "Medium", "Small"] as const;
const STATES = ["Default", "Pressed", "Disable", "Loading"] as const;

type BType  = typeof TYPES[number];
type BSize  = typeof SIZES[number];
type BState = typeof STATES[number];

const TYPE_LABELS: Record<BType, string> = {
  Primary:     "Primary",
  Secondary:   "Secondary",
  Tertiary:    "Tertiary",
  Outline:     "Outline",
  Utility:     "Utility",
  Destructive: "Destructive",
  Link:        "Link",
  Ghost:       "Ghost",
};

const ANATOMY_ROWS = [
  { element: "Container",      value: "rounded-[999px] · pill shape",                     token: "radius.full" },
  { element: "Size — Large",   value: "h-40px · px-16px · py-12px · gap-8px",             token: "spacing.m / spacing.l" },
  { element: "Size — Medium",  value: "h-32px · px-12px · py-8px · gap-4px",              token: "spacing.s / spacing.xs" },
  { element: "Size — Small",   value: "h-24px · px-12px · py-4px · gap-2px",              token: "spacing.s / spacing.2xs" },
  { element: "Label text",     value: "Yekan Bakh FaNum SemiBold · 13px · lh 20px",       token: "buttons.medium" },
  { element: "Primary bg",     value: "#f01436 (primary-600)",                             token: "primary.600" },
  { element: "Secondary bg",   value: "#454545 (grayscale-800)",                           token: "grayscale.800" },
  { element: "Tertiary bg",    value: "#faecee (primary-50)",                              token: "primary.50" },
  { element: "Ghost bg",       value: "rgba(231,231,231,0.5)",                             token: "grayscale.100 / 50%" },
  { element: "Pressed state",  value: "#ca0b29 (primary-700)",                             token: "primary.700" },
  { element: "Disabled bg",    value: "#e7e7e7 · label #b0b0b0",                           token: "grayscale.100 / grayscale.300" },
  { element: "Icon size",      value: "24px (Large) · 20px (Medium) · 16px (Small)",       token: "icon-size-m/s/xs" },
];

// ── Section header ─────────────────────────────────────────────────────────

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{children}</p>
  );
}

// ── Anatomy table ──────────────────────────────────────────────────────────

function AnatomyTable() {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-muted border-b border-border">
            {["Element", "Value", "DS Token"].map((h) => (
              <th key={h} className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ANATOMY_ROWS.map((r, i) => (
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

// ── Main export ────────────────────────────────────────────────────────────

// ── Interactive demo ───────────────────────────────────────────────────────

type ActiveState = "Default" | "Pressed" | "Loading";

function InteractiveDemo() {
  const [selectedSize, setSelectedSize] = useState<"Large" | "Medium" | "Small">("Large");
  const [selectedType, setSelectedType] = useState<
    "Primary" | "Secondary" | "Tertiary" | "Outline" | "Utility" | "Destructive" | "Link" | "Ghost"
  >("Primary");
  const [activeState, setActiveState] = useState<ActiveState>("Default");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Measure button width once at Default state and lock it
  const [lockedWidth, setLockedWidth] = useState<number | null>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  // Lock width after first Default render
  useEffect(() => {
    if (activeState === "Default" && btnRef.current) {
      const w = btnRef.current.getBoundingClientRect().width;
      if (w > 0) setLockedWidth(w);
    }
  }, [selectedType, selectedSize, activeState]);

  // Reset when size/type changes
  useEffect(() => {
    setActiveState("Default");
    setLockedWidth(null);
  }, [selectedType, selectedSize]);

  const handleActiveClick = () => {
    if (activeState !== "Default") return;
    // Default → Pressed
    setActiveState("Pressed");
    timerRef.current = setTimeout(() => {
      // Pressed → Loading
      setActiveState("Loading");
      timerRef.current = setTimeout(() => {
        // Loading → Default
        setActiveState("Default");
      }, 1400);
    }, 200);
  };

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const selectorBtn = (active: boolean, onClick: () => void, label: string) => (
    <button
      key={label}
      onClick={onClick}
      style={{
        padding: "4px 12px",
        borderRadius: 8,
        border: active ? "2px solid #f01436" : "2px solid #e0e0e0",
        background: active ? "#f01436" : "#fff",
        color: active ? "#fff" : "#454545",
        fontSize: 11,
        fontWeight: 600,
        cursor: "pointer",
        transition: "all 0.15s",
      }}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Selectors */}
      <div className="flex flex-wrap gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Size</p>
          <div className="flex gap-1.5 flex-wrap">
            {(["Large", "Medium", "Small"] as const).map((s) =>
              selectorBtn(selectedSize === s, () => setSelectedSize(s), s)
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Type</p>
          <div className="flex gap-1.5 flex-wrap">
            {(["Primary","Secondary","Tertiary","Outline","Utility","Destructive","Link","Ghost"] as const).map((t) =>
              selectorBtn(selectedType === t, () => setSelectedType(t), t)
            )}
          </div>
        </div>
      </div>

      {/* Button demos */}
      <div className="flex flex-wrap gap-8 items-end" dir="rtl">
        {/* Active flow */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Active — {activeState}
          </p>
          {/* Lock width via wrapper */}
          <div
            ref={btnRef}
            style={{ minWidth: lockedWidth ?? undefined, display: "inline-flex", overflow: "hidden", borderRadius: 9999 }}
            onClick={handleActiveClick}
            className="cursor-pointer"
          >
            <Button
              type={selectedType}
              size={selectedSize}
              state={activeState}
              leftIcon={false}
              rightIcon={false}
            />
          </div>
          <p className="text-[10px] text-muted-foreground text-center">
            {activeState === "Default" ? "Click to trigger" : activeState === "Pressed" ? "Pressed…" : "Loading…"}
          </p>
        </div>

        {/* Disabled */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Disabled
          </p>
          <div style={{ minWidth: lockedWidth ?? undefined, display: "inline-flex" }}>
            <Button
              type={selectedType}
              size={selectedSize}
              state="Disable"
              leftIcon={false}
              rightIcon={false}
            />
          </div>
          <p className="text-[10px] text-muted-foreground">State: Disable</p>
        </div>
      </div>

      {/* State flow indicator */}
      <div className="flex items-center gap-2 flex-wrap">
        {(["Default", "Pressed", "Loading"] as ActiveState[]).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className="px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all"
              style={{
                background: activeState === s ? "#f01436" : "#e7e7e7",
                color: activeState === s ? "#fff" : "#888",
              }}
            >
              {s}
            </div>
            {i < 2 && <span className="text-muted-foreground text-[10px]">→</span>}
          </div>
        ))}
        <span className="text-muted-foreground text-[10px]">→ Default</span>
      </div>
    </div>
  );
}

export default function ButtonShowcase() {
  return (
    <div className="space-y-10">

      {/* ── Interactive demo ── */}
      <div>
        <GroupLabel>Interactive Demo</GroupLabel>
        <div className="rounded-2xl border border-border bg-muted/20 p-6">
          <InteractiveDemo />
        </div>
      </div>

      {/* ── 1. All types at Large / Default ── */}
      <div>
        <GroupLabel>Types — Large / Default</GroupLabel>
        <div className="flex flex-wrap gap-3 items-center" dir="rtl">
          {/* Primary — using Secondary layout with primary color */}
          <div className="flex flex-col items-center gap-2">
            <Button type="Secondary" size="Large" state="Default"
              className="bg-[#f01436] content-stretch flex gap-[8px] items-center justify-center max-h-[40px] min-h-[40px] min-w-[96px] px-[16px] py-[12px] relative rounded-[999px]"
            />
          </div>

          {TYPES.map((type) => (
            <div key={type} className="flex flex-col items-center gap-2">
              <Button type={type} size="Large" state="Default" />
            </div>
          ))}
        </div>
      </div>

      {/* ── 2. Sizes — Primary / Default ── */}
      <div>
        <GroupLabel>Sizes — Primary / Default</GroupLabel>
        <div className="flex flex-wrap gap-4 items-end" dir="rtl">
          {SIZES.filter((size) => size !== "Large").map((size) => (
            <div key={size} className="flex flex-col items-center gap-2">
              <Button type="Primary" size={size} state="Default" />
              <span className="text-[10px] font-mono text-muted-foreground">{size}</span>
            </div>
          ))}
          {/* Large — with both icons */}
          <div className="flex flex-col items-center gap-2 order-first">
            <div className="w-[160px] h-[40px]"><ButtonPrimaryLarge /></div>
            <span className="text-[10px] font-mono text-muted-foreground">Large · ±icon</span>
          </div>
        </div>
      </div>

      {/* ── 3. States — Primary / Large ── */}
      <div>
        <GroupLabel>States — Primary / Large</GroupLabel>
        <div className="flex flex-wrap gap-4 items-center" dir="rtl">
          {STATES.filter((state) => state !== "Default").map((state) => (
            <div key={state} className="flex flex-col items-center gap-2">
              <Button type="Primary" size="Large" state={state} />
              <span className="text-[10px] font-mono text-muted-foreground">{state}</span>
            </div>
          ))}
          {/* Large — with both icons (Default state) */}
          <div className="flex flex-col items-center gap-2 order-first">
            <div className="w-[160px] h-[40px]"><ButtonPrimaryLarge /></div>
            <span className="text-[10px] font-mono text-muted-foreground">Large · ±icon</span>
          </div>
        </div>
      </div>

      {/* ── 4. Icon Only — all types × all sizes ── */}
      <div>
        <GroupLabel>Icon Only — All Types × Sizes / Default</GroupLabel>
        <div className="overflow-x-auto">
          <table className="border-collapse">
            <thead>
              <tr>
                <th className="text-left pr-6 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-28">
                  Type
                </th>
                {SIZES.map((s) => (
                  <th key={s} className="pb-3 px-4 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TYPES.map((type) => (
                <tr key={type}>
                  <td className="pr-6 py-3 text-xs font-medium text-foreground align-middle">
                    {TYPE_LABELS[type]}
                  </td>
                  {SIZES.map((size) => (
                    <td key={size} className="px-4 py-3 text-center align-middle" dir="rtl">
                      <Button type={type} size={size} state="Default" iconOnly />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 5. Full matrix: all types × all sizes at Default ── */}
      <div>
        <GroupLabel>Full Matrix — All Types × Sizes / Default</GroupLabel>
        <div className="overflow-x-auto">
          <table className="border-collapse">
            <thead>
              <tr>
                <th className="text-left pr-6 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-28">
                  Type
                </th>
                {SIZES.map((s) => (
                  <th key={s} className="pb-3 px-4 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TYPES.map((type, ti) => (
                <tr key={type} className={ti % 2 === 0 ? "" : ""}>
                  <td className="pr-6 py-3 text-xs font-medium text-foreground align-middle">
                    {TYPE_LABELS[type]}
                  </td>
                  {SIZES.map((size) => (
                    <td key={size} className="px-4 py-3 text-center align-middle" dir="rtl">
                      <Button type={type} size={size} state="Default" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Anatomy ── */}
      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
