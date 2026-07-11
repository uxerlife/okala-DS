import DividerHorizontal from "@/imports/DividerHorizontal/index";
import DividerVertical from "@/imports/DividerVertical/index";
import DividerCircular from "@/imports/DividerCircular/index";

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function DemoBox({ label, dark, children }: { label: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[10px] font-mono text-muted-foreground">{label}</span>
      <div
        className="rounded-xl p-4 flex items-center justify-center border"
        style={{
          background: dark ? "#111" : "#fff",
          borderColor: dark ? "#333" : "#e7e7e7",
          minWidth: 80,
        }}
      >
        {children}
      </div>
    </div>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Horizontal – Small", value: "w-[328px] · h-1px · Solid or Dash",   token: "— " },
    { element: "Horizontal – Large", value: "w-[328px] · h-[4px] · Solid",         token: "—" },
    { element: "Vertical – Small",   value: "w-1px · h-[328px] · Solid or Dash",   token: "—" },
    { element: "Vertical – Large",   value: "w-[4px] · h-[328px] · Solid",         token: "—" },
    { element: "Circular",           value: "4×4px circle",                         token: "—" },
    { element: "Colour – Default",   value: "#F6F6F6",                              token: "grayscale-50" },
    { element: "Colour – On inverse","value": "white",                              token: "white" },
    { element: "Dash – Small",       value: "strokeDasharray: 3 3",                 token: "—" },
    { element: "Dash – Large",       value: "strokeDasharray: 4 10",                token: "—" },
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

export default function DividerShowcase() {
  return (
    <div className="space-y-12">

      {/* Horizontal */}
      <div>
        <GroupLabel>Horizontal</GroupLabel>
        <div className="flex flex-wrap gap-6">
          <DemoBox label="Solid · Small"><DividerHorizontal size="Small" style="Solid" /></DemoBox>
          <DemoBox label="Solid · Large"><DividerHorizontal size="Large" style="Solid" /></DemoBox>
          <DemoBox label="Dash · Small"><DividerHorizontal size="Small" style="Dash" /></DemoBox>
          <DemoBox label="Dash · Large"><DividerHorizontal size="Large" style="Dash" /></DemoBox>
          <DemoBox label="Solid · Small (dark)" dark><DividerHorizontal size="Small" style="Solid" /></DemoBox>
        </div>
      </div>

      {/* Vertical */}
      <div>
        <GroupLabel>Vertical</GroupLabel>
        <div className="flex flex-wrap gap-6 items-end">
          {[
            { size: "Small" as const, style: "Solid" as const, label: "Solid · Small" },
            { size: "Large" as const, style: "Solid" as const, label: "Solid · Large" },
            { size: "Small" as const, style: "Dash"  as const, label: "Dash · Small"  },
            { size: "Large" as const, style: "Dash"  as const, label: "Dash · Large"  },
          ].map((v) => (
            <DemoBox key={v.label} label={v.label}>
              <div style={{ height: 80, display: "flex", alignItems: "center" }}>
                <DividerVertical size={v.size} style={v.style} className={`content-stretch flex flex-col h-[80px] relative ${v.style === "Solid" && v.size === "Large" ? "items-center justify-center max-h-[4px] min-h-[4px] min-w-[4px] w-[4px]" : "items-center justify-center max-h-px min-h-px w-px"}`} />
              </div>
            </DemoBox>
          ))}
        </div>
      </div>

      {/* Circular */}
      <div>
        <GroupLabel>Circular (Dot)</GroupLabel>
        <div className="flex gap-6 flex-wrap">
          <DemoBox label="Default"><DividerCircular state="Default" /></DemoBox>
          <DemoBox label="On inverse" dark><DividerCircular state="On inverse" /></DemoBox>
          {/* Typical usage in a row of text */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono text-muted-foreground">Inline usage example</span>
            <div className="rounded-xl border border-border bg-white p-4 flex items-center gap-2">
              <span className="text-xs text-foreground">متن اول</span>
              <DividerCircular state="Default" />
              <span className="text-xs text-foreground">متن دوم</span>
              <DividerCircular state="Default" />
              <span className="text-xs text-foreground">متن سوم</span>
            </div>
          </div>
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
