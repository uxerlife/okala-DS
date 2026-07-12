import SearchBar from "@/imports/SearchBar/index";
import SearchAyout from "@/imports/SearchAyout/index";
import SearchFullScreenLayout from "@/imports/SearchFullScreenLayout/index";

// ── Data ───────────────────────────────────────────────────────────────────

const BAR_STATES  = ["Default", "Focus", "Filled", "On white BG", "Selected sction"] as const;
const BAR_TYPES   = ["Default", "Action"] as const;
const LAYOUT_STATES = ["Action", "Simple", "Double search"] as const;

// ── Helpers ────────────────────────────────────────────────────────────────

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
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

// ── Search Bar matrix ──────────────────────────────────────────────────────

function SearchBarMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="text-left pr-4 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-36">State</th>
            {BAR_TYPES.map((t) => (
              <th key={t} className="pb-3 px-6 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {BAR_STATES.map((state, si) => (
            <tr key={state} className={si % 2 === 0 ? "bg-background" : "bg-muted/20"}>
              <td className="pr-4 py-4 text-xs font-medium text-foreground align-middle whitespace-nowrap">{state}</td>
              {BAR_TYPES.map((type) => (
                <td key={type} className="px-6 py-4 align-middle">
                  <SearchBar state={state} type={type} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Suggestion layouts ─────────────────────────────────────────────────────

function SuggestionLayouts() {
  return (
    <div className="flex flex-wrap gap-8 items-start">
      {LAYOUT_STATES.map((state) => (
        <div key={state} className="flex flex-col gap-2">
          <span className="text-[10px] font-mono text-muted-foreground">{state}</span>
          <SearchAyout state={state} />
        </div>
      ))}
    </div>
  );
}

// ── Full screen layout ─────────────────────────────────────────────────────

function FullScreen() {
  return (
    <div className="rounded-2xl border border-border overflow-hidden bg-[#f6f6f6]" style={{ maxWidth: 400 }}>
      <SearchFullScreenLayout />
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────

export default function SearchShowcase() {
  return (
    <div className="space-y-12">

      {/* Search Bar states */}
      <div>
        <GroupLabel>Search Bar — All States × Types</GroupLabel>
        <SearchBarMatrix />
      </div>

      {/* Suggestion layouts */}
      <div>
        <GroupLabel>Suggestion Layouts — SearchAyout</GroupLabel>
        <SuggestionLayouts />
      </div>

      {/* Full screen */}
      <div>
        <GroupLabel>Full Screen Search Layout</GroupLabel>
        <FullScreen />
      </div>

      {/* Anatomy */}
      <div>
        <GroupLabel>Anatomy — Search Bar</GroupLabel>
        <AnatomyTable rows={[
          { element: "Container",          value: "w-[328px] · h-[40px] · bg-white · rounded-[12px]",    token: "radius.m" },
          { element: "Search icon",        value: "16×16px · #454545",                                   token: "grayscale-800" },
          { element: "Placeholder",        value: "Regular · 12px · #b0b0b0",                            token: "caption.large · grayscale-300" },
          { element: "Input text",         value: "Regular · 12px · #454545 / #111",                     token: "content.small" },
          { element: "Border – Default",   value: "none (bg-only)",                                      token: "—" },
          { element: "Border – On white",  value: "1px · #f6f6f6",                                       token: "grayscale-50" },
          { element: "Border – Focus/Fill","value": "1px · #e7e7e7",                                    token: "grayscale-100" },
          { element: "Clear icon",         value: "16×16px X · shown on Focus/Filled",                   token: "icon-size-xs" },
          { element: "Action area",        value: "72×32px · rounded-[8px] · bg-white / #454545",        token: "radius.s" },
          { element: "Cursor",             value: "0.6px black · visible in Focus state",                token: "—" },
          { element: "Padding",            value: "px-[8px] py-[4px] · gap-[8px]",                       token: "spacing.xs / spacing.2xs" },
        ]} />
      </div>

      <div>
        <GroupLabel>Anatomy — Suggestion Layout</GroupLabel>
        <AnatomyTable rows={[
          { element: "Wrapper",         value: "p-[16px] · gap-[4px] · flex-col",                       token: "spacing.m" },
          { element: "Suggestion item", value: "h varies · icon + title + optional subtitle",            token: "—" },
          { element: "Recent icon",     value: "⊗ circle-X · 16×16px",                                  token: "icon-size-xs" },
          { element: "Search icon",     value: "🔍 search · 16×16px",                                   token: "icon-size-xs" },
          { element: "Brand logo",      value: "leading element image in full-screen layout",            token: "—" },
          { element: "Selected row",    value: "checkmark ✓ on left · highlighted bg",                  token: "—" },
          { element: "Divider",         value: "1px · #F6F6F6 between items",                           token: "grayscale-50" },
        ]} />
      </div>

    </div>
  );
}
