import Backdrop from "@/imports/Backdrop/index";

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

export default function BackdropShowcase() {
  return (
    <div className="space-y-10">

      {/* Preview */}
      <div>
        <GroupLabel>Preview</GroupLabel>
        <div className="flex flex-wrap gap-8 items-start">
          {/* Standalone swatch */}
          <div className="flex flex-col gap-2">
            <div style={{ width: 120, height: 200, borderRadius: 24, overflow: "hidden", position: "relative" }}>
              {/* Content underneath */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #f01436 0%, #02a0a4 100%)" }} />
              {/* Backdrop overlay */}
              <Backdrop />
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">Over content</span>
          </div>

          {/* Transparency demo */}
          <div className="flex flex-col gap-2">
            <div style={{ width: 120, height: 200, position: "relative", borderRadius: 24, overflow: "hidden", border: "1px solid #e7e7e7" }}>
              {/* Simulated screen */}
              <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", flexDirection: "column", gap: 8, padding: 12 }}>
                {[80, 90, 70, 85].map((w, i) => (
                  <div key={i} style={{ height: 12, borderRadius: 6, background: "#e7e7e7", width: `${w}%` }} />
                ))}
              </div>
              <Backdrop />
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">Over UI</span>
          </div>

          {/* Colour swatch */}
          <div className="flex flex-col gap-2">
            <div
              style={{ width: 120, height: 48, borderRadius: 12, background: "rgba(0,0,0,0.5)", border: "1px solid rgba(0,0,0,0.1)" }}
            />
            <span className="text-[10px] font-mono text-muted-foreground">rgba(0,0,0,0.5)</span>
          </div>
        </div>
      </div>

      {/* Anatomy */}
      <div>
        <GroupLabel>Anatomy</GroupLabel>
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
              {[
                { element: "Background",    value: "rgba(0, 0, 0, 0.5) — 50% black",     token: "—" },
                { element: "Border radius", value: "rounded-[24px]",                       token: "layout.radius" },
                { element: "Size",          value: "size-full (fills container)",           token: "—" },
                { element: "Overflow",      value: "overflow-clip",                         token: "—" },
                { element: "Usage",         value: "Placed over content to dim background", token: "—" },
              ].map((r, i) => (
                <tr key={r.element} className={i % 2 === 0 ? "bg-background" : "bg-muted/40"}>
                  <td className="px-4 py-2.5 text-xs font-semibold text-foreground whitespace-nowrap">{r.element}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{r.value}</td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground whitespace-nowrap">{r.token}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
