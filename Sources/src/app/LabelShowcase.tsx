import Label from "@/imports/Label/index";

const COLORS = [
  "Primary", "Secondary", "Success", "Warning", "Error", "Info",
  "Purple", "Yellow", "Gray", "Pink", "Cyan", "Grass", "Normal", "Disable",
] as const;

type LColor = typeof COLORS[number];

const COLOR_META: Record<LColor, { bg: string; text: string }> = {
  Primary:   { bg: "#fcdbe0", text: "#f01436" },
  Secondary: { bg: "#e5f8f8", text: "#02a0a4" },
  Success:   { bg: "#f0fdf4", text: "#1a9f49" },
  Warning:   { bg: "#fff8ed", text: "#f7690a" },
  Error:     { bg: "#faecee", text: "#ca0b29" },
  Info:      { bg: "#ebf6ff", text: "#284efe" },
  Purple:    { bg: "#f5f3ff", text: "#8238ef" },
  Yellow:    { bg: "#fdfbe1", text: "#c88d06" },
  Gray:      { bg: "#e7e7e7", text: "#888"    },
  Pink:      { bg: "#fef1f9", text: "#ea1886" },
  Cyan:      { bg: "#f0faff", text: "#038fc6" },
  Grass:     { bg: "#fafee7", text: "#79a20e" },
  Normal:    { bg: "#f6f6f6", text: "#454545" },
  Disable:   { bg: "#e7e7e7", text: "#b0b0b0" },
};

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Container",    value: "rounded-[999px] · px-[8px] py-[4px] · min-h-[24px] · gap-[2px]", token: "radius.full · spacing.xs/2xs" },
    { element: "Text",         value: "Yekan Bakh SemiBold · 10px · lh 14px",                          token: "caption.small · semibold" },
    { element: "Icon",         value: "14×14px · matches text colour",                                  token: "icon-size-xs" },
    { element: "Primary",      value: "bg #fcdbe0 · text #f01436",                                      token: "primary.50 / primary.600" },
    { element: "Secondary",    value: "bg #e5f8f8 · text #02a0a4",                                      token: "secondary.50 / secondary.600" },
    { element: "Success",      value: "bg #f0fdf4 · text #1a9f49",                                      token: "green.50 / green.600" },
    { element: "Warning",      value: "bg #fff8ed · text #f7690a",                                      token: "orange.50 / orange.600" },
    { element: "Error",        value: "bg #faecee · text #ca0b29",                                      token: "primary.50 / primary.700" },
    { element: "Info",         value: "bg #ebf6ff · text #284efe",                                      token: "blue.50 / blue.600" },
    { element: "Disable",      value: "bg #e7e7e7 · text #b0b0b0",                                      token: "grayscale-100 / grayscale-300" },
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

export default function LabelShowcase() {
  return (
    <div className="space-y-10">

      {/* All colours — with icon */}
      <div>
        <GroupLabel>All Colours — with icon</GroupLabel>
        <div className="flex flex-wrap gap-3">
          {COLORS.map((color) => (
            <div key={color} className="flex flex-col items-center gap-2">
              <Label color={color} icon={true} />
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: COLOR_META[color].text }} />
                <span className="text-[10px] font-mono text-muted-foreground">{color}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Without icon */}
      <div>
        <GroupLabel>Without icon</GroupLabel>
        <div className="flex flex-wrap gap-3">
          {COLORS.map((color) => (
            <Label key={color} color={color} icon={false} />
          ))}
        </div>
      </div>

      {/* Anatomy */}
      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
