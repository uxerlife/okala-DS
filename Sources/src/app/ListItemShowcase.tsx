import ListItem from "@/imports/ListItem/index";

const STATES = ["Default", "Hover", "Pressed", "Select", "Active", "Disable"] as const;
const TYPES  = ["Single", "Double"] as const;

type LState = typeof STATES[number];
type LType  = typeof TYPES[number];

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Container",          value: "w-[328px] · rounded-[12px] · p-[12px]",              token: "radius.m · spacing.s" },
    { element: "Single height",      value: "h-[44px]",                                            token: "—" },
    { element: "Double min-height",  value: "min-h-[48px]",                                        token: "—" },
    { element: "BG – Default",       value: "transparent",                                         token: "—" },
    { element: "BG – Hover/Pressed", value: "#f6f6f6",                                             token: "grayscale-50" },
    { element: "BG – Select/Active", value: "#ffffff",                                             token: "white" },
    { element: "Title",              value: "SemiBold · 13px · lh 20px",                          token: "content.medium" },
    { element: "Subtitle",           value: "Regular · 12px · lh 18px · #454545",                 token: "caption.large · grayscale-800" },
    { element: "Subtitle hint",      value: "Regular · 12px · #888",                              token: "grayscale-400" },
    { element: "Right element",      value: "24×24px icon/control",                               token: "icon-size-m" },
    { element: "Left element",       value: "24×24px icon/control",                               token: "icon-size-m" },
    { element: "Select checkmark",   value: "16px · left aligned",                                token: "—" },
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

function StateMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="text-left pr-4 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-24">State</th>
            {TYPES.map((t) => (
              <th key={t} className="pb-3 px-6 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {STATES.map((state, si) => (
            <tr key={state} className={si % 2 === 0 ? "bg-background" : "bg-muted/20"}>
              <td className="pr-4 py-3 text-xs font-medium text-foreground align-middle">{state}</td>
              {TYPES.map((type) => (
                <td key={type} className="px-6 py-3 align-middle">
                  <ListItem state={state} type={type} leftElement={true} rightElement={true} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ElementVariants() {
  const combos = [
    { left: true,  right: true,  label: "Left + Right" },
    { left: false, right: true,  label: "Right only" },
    { left: true,  right: false, label: "Left only" },
    { left: false, right: false, label: "No elements" },
  ] as const;
  return (
    <div className="flex flex-wrap gap-6 items-start">
      {combos.map((c) => (
        <div key={c.label} className="flex flex-col gap-2">
          <ListItem state="Default" type="Double" leftElement={c.left} rightElement={c.right} />
          <span className="text-[10px] font-mono text-muted-foreground">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function ListItemShowcase() {
  return (
    <div className="space-y-12">

      <div>
        <GroupLabel>All States × Types</GroupLabel>
        <StateMatrix />
      </div>

      <div>
        <GroupLabel>Left &amp; Right Element Combinations — Double / Default</GroupLabel>
        <ElementVariants />
      </div>

      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
