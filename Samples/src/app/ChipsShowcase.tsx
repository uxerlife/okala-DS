import BuildingBlocksChips from "@/imports/BuildingBlocksChips-1/index";
import ChipGroups from "@/imports/ChipGroups-1/index";

const SIZES  = ["Small", "Medium", "Large"] as const;
const STATES = ["Light", "Default", "Disable"] as const;

type CSize  = typeof SIZES[number];
type CState = typeof STATES[number];

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Container",          value: "rounded-[999px] · py-[4px] · gap-[2px]",                 token: "radius.full · spacing.2xs" },
    { element: "Small",              value: "min-h-[24px] · px-[8px]",                                token: "spacing.xs" },
    { element: "Medium",             value: "h-[28px] min-h-[24px] · px-[8px]",                       token: "spacing.xs" },
    { element: "Large",              value: "min-h-[32px] · px-[12px]",                               token: "spacing.s" },
    { element: "Light bg",           value: "white · border #e7e7e7",                                 token: "white · grayscale-100" },
    { element: "Default bg",         value: "transparent · border #6d6d6d",                           token: "grayscale-600" },
    { element: "Disable bg",         value: "#e7e7e7 · no border",                                    token: "grayscale-100" },
    { element: "Text – Small",       value: "SemiBold · 10px · lh 14px",                             token: "caption.small · semibold" },
    { element: "Text – Medium",      value: "Regular · 11px · lh 16px",                              token: "caption.medium" },
    { element: "Text – Large",       value: "Regular · 12px · lh 18px",                              token: "caption.large" },
    { element: "Text colour – active","value": "#454545",                                             token: "grayscale-800" },
    { element: "Text – Disable",     value: "#b0b0b0",                                               token: "grayscale-300" },
    { element: "Icon",               value: "16×16px · matches text colour",                          token: "icon-size-xs" },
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

function ChipMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="text-left pr-4 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-24">State</th>
            {SIZES.map((s) => (
              <th key={s} className="pb-3 px-6 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">{s}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {STATES.map((state, si) => (
            <tr key={state} className={si % 2 === 0 ? "bg-background" : "bg-muted/20"}>
              <td className="pr-4 py-4 text-xs font-medium text-foreground align-middle">{state}</td>
              {SIZES.map((size) => (
                <td key={size} className="px-6 py-4 align-middle">
                  <div className="flex justify-center">
                    <BuildingBlocksChips size={size} state={state} leftIcon rightIcon />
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

function IconVariants() {
  return (
    <div className="flex flex-wrap gap-4">
      {[
        { left: true,  right: true,  label: "Left + Right" },
        { left: false, right: true,  label: "Right only" },
        { left: true,  right: false, label: "Left only" },
        { left: false, right: false, label: "Text only" },
      ].map((v) => (
        <div key={v.label} className="flex flex-col items-center gap-2">
          <BuildingBlocksChips size="Small" state="Light" leftIcon={v.left} rightIcon={v.right} />
          <span className="text-[10px] font-mono text-muted-foreground">{v.label}</span>
        </div>
      ))}
    </div>
  );
}

function ChipGroupLayouts() {
  return (
    <div className="flex flex-wrap gap-8 items-start">
      {(["Single row - scrollable", "Multiple rows - overflow"] as const).map((layout) => (
        <div key={layout} className="flex flex-col gap-2">
          <span className="text-[10px] font-mono text-muted-foreground">{layout}</span>
          <div className="rounded-xl border border-border bg-white overflow-hidden">
            <ChipGroups layout={layout} type="Input chips" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ChipsShowcase() {
  return (
    <div className="space-y-12">

      <div>
        <GroupLabel>Building Block — State × Size</GroupLabel>
        <ChipMatrix />
      </div>

      <div>
        <GroupLabel>Icon Combinations — Small / Light</GroupLabel>
        <IconVariants />
      </div>

      <div>
        <GroupLabel>Chip Groups — Layout Variants</GroupLabel>
        <ChipGroupLayouts />
      </div>

      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
