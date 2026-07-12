import BuildingBlocksTableRow from "@/imports/BuildingBlocksTableRow/index";
import BuildingBlocksTableCulm from "@/imports/BuildingBlocksTableCulm/index";
import Table from "@/imports/Table/index";

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "TableRow container",    value: "flex items-center justify-between · w-[300px] min-w-[300px]",  token: "—" },
    { element: "TableRow – Normal",     value: "price (Black-Small) · Regular label #454545 · 12px",           token: "price.small · content.small" },
    { element: "TableRow – Bold",       value: "price (Black-Large) · SemiBold label #111 · 12px",             token: "price.large · caption.medium" },
    { element: "TableCulm container",   value: "flex-col · gap-[4px] · items-center",                          token: "spacing.2xs" },
    { element: "TableCulm – Normal",    value: "label above · price below (Black-Small)",                      token: "caption.large · price.small" },
    { element: "TableCulm – Bold",      value: "label above · price below (Black-Large)",                      token: "caption.medium · price.large" },
    { element: "Table – title",         value: "SemiBold · 13px · lh 20px · #454545",                          token: "content.medium" },
    { element: "Table – title icon",    value: "20×20px receipt icon · #454545",                               token: "icon-size-m" },
    { element: "Table – divider",       value: "vertical 1px · #F6F6F6 · rotated",                             token: "grayscale-50" },
    { element: "Table padding",         value: "px-[16px]",                                                    token: "spacing.m" },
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

export default function TableShowcase() {
  return (
    <div className="space-y-12">

      {/* Table Row */}
      <div>
        <GroupLabel>Table Row — Normal &amp; Bold</GroupLabel>
        <div className="flex flex-col gap-4 bg-white rounded-xl border border-border p-6">
          <div className="flex flex-col gap-2">
            <BuildingBlocksTableRow style="Normal" />
            <span className="text-[10px] font-mono text-muted-foreground">Normal</span>
          </div>
          <div className="h-px bg-border" />
          <div className="flex flex-col gap-2">
            <BuildingBlocksTableRow style="Bold" />
            <span className="text-[10px] font-mono text-muted-foreground">Bold</span>
          </div>
        </div>
      </div>

      {/* Table Column */}
      <div>
        <GroupLabel>Table Column — Normal &amp; Bold</GroupLabel>
        <div className="flex gap-8 flex-wrap items-start bg-white rounded-xl border border-border p-6">
          <div className="flex flex-col gap-2">
            <BuildingBlocksTableCulm style="Normal" />
            <span className="text-[10px] font-mono text-muted-foreground">Normal</span>
          </div>
          <div className="flex flex-col gap-2">
            <BuildingBlocksTableCulm style="Bold" />
            <span className="text-[10px] font-mono text-muted-foreground">Bold</span>
          </div>
        </div>
      </div>

      {/* Full Table */}
      <div>
        <GroupLabel>Table — Full Composite</GroupLabel>
        <div className="flex flex-col gap-6 bg-white rounded-xl border border-border p-6">
          <div className="flex flex-col gap-2">
            <Table direction="Vertical" title={true} titleIcon={true} />
            <span className="text-[10px] font-mono text-muted-foreground">Vertical · with title + icon</span>
          </div>
          <div className="h-px bg-border" />
          <div className="flex flex-col gap-2">
            <Table direction="Vertical" title={false} titleIcon={false} />
            <span className="text-[10px] font-mono text-muted-foreground">Vertical · no title</span>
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
