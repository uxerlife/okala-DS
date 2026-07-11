import Price from "@/imports/Price/index";

const TYPES = ["Black-Large", "Black-Small", "White-Large", "White-Small"] as const;
type PType = typeof TYPES[number];

const TYPE_META: Record<PType, { dark: boolean; size: string; weight: string }> = {
  "Black-Large": { dark: false, size: "15px", weight: "Bold" },
  "Black-Small": { dark: false, size: "12px", weight: "SemiBold" },
  "White-Large": { dark: true,  size: "15px", weight: "Bold" },
  "White-Small": { dark: true,  size: "12px", weight: "SemiBold" },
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
    { element: "Amount – Large",  value: "Yekan Bakh Bold · 15px · lh 24px",       token: "price.large" },
    { element: "Amount – Small",  value: "Yekan Bakh SemiBold · 12px · lh 20px",   token: "price.small" },
    { element: "Unit label",      value: "Yekan Bakh Regular · 10px · lh 14px",    token: "caption.small" },
    { element: "Amount – Black",  value: "#111",                                    token: "grayscale-900" },
    { element: "Unit – Black",    value: "#454545",                                 token: "grayscale-800" },
    { element: "Amount – White",  value: "white",                                   token: "white" },
    { element: "Unit – White",    value: "white",                                   token: "white" },
    { element: "Layout",          value: "gap-[2px] · items-center · flex-row",     token: "spacing.none" },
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

export default function PriceShowcase() {
  return (
    <div className="space-y-10">

      {/* All types × with/without unit */}
      <div>
        <GroupLabel>All Types — with &amp; without unit</GroupLabel>
        <div className="flex flex-wrap gap-4">
          {TYPES.map((type) => {
            const isDark = TYPE_META[type].dark;
            return (
              <div key={type} className="flex flex-col gap-3">
                {/* With unit */}
                <div
                  className="rounded-xl px-5 py-4 flex flex-col gap-3 border"
                  style={{ background: isDark ? "#111" : "#fff", borderColor: isDark ? "#333" : "#e7e7e7", minWidth: 160 }}
                >
                  <Price type={type} unit={true} />
                  <Price type={type} unit={false} />
                </div>
                <div className="text-center">
                  <span className="text-[10px] font-mono text-muted-foreground">{type}</span>
                  <br />
                  <span className="text-[10px] text-muted-foreground/60">{TYPE_META[type].size} · {TYPE_META[type].weight}</span>
                </div>
              </div>
            );
          })}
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
