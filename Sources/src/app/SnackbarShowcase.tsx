import { useState } from "react";
import Snackbar from "@/imports/Snackbar/index";

// ── Data ───────────────────────────────────────────────────────────────────

const STYLES = ["Default", "Light", "Gray", "Black", "Secondary"] as const;
type SStyle = typeof STYLES[number];

const STYLE_META: Record<SStyle, { label: string; bg: string }> = {
  Default:   { label: "Default",   bg: "bg-white border border-border" },
  Light:     { label: "Light",     bg: "bg-[rgb(246,246,246)]" },
  Gray:      { label: "Gray",      bg: "bg-[#454545]" },
  Black:     { label: "Black",     bg: "bg-[#111]" },
  Secondary: { label: "Secondary", bg: "bg-[rgb(2,160,164)]" },
};

// ── Helpers ────────────────────────────────────────────────────────────────

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Container",         value: "w-[360px] · p-[12px] · gap-[4px]",                 token: "spacing.s / spacing.2xs" },
    { element: "Default bg",        value: "white · border-top #e7e7e7",                        token: "white · grayscale-100" },
    { element: "Light bg",          value: "#f6f6f6",                                           token: "grayscale-50" },
    { element: "Gray bg",           value: "#454545",                                           token: "grayscale-800" },
    { element: "Black bg",          value: "#111",                                              token: "grayscale-900" },
    { element: "Secondary bg",      value: "#02a0a4",                                           token: "secondary.600" },
    { element: "Title",             value: "Regular · 15px · lh 24px",                         token: "content.large+" },
    { element: "Subtitle",          value: "Regular · 12px · lh 18px · w-[226px]",             token: "caption.large" },
    { element: "Text colour light", value: "#111 title / #454545 subtitle",                    token: "grayscale-900 / grayscale-800" },
    { element: "Text colour dark",  value: "white (Gray, Black, Secondary)",                   token: "white" },
    { element: "Action btn (light)","value": "#454545 bg · white text · h-[24px] · rounded-[999px]", token: "grayscale-900 · radius.full" },
    { element: "Action btn (dark)", value: "rgba(231,231,231,0.5) bg · #111 text",             token: "grayscale-100/50%" },
    { element: "Close icon",        value: "16×16px X · #4F4F4F (light) / #F6F6F6 (dark)",    token: "—" },
    { element: "Icon",              value: "16×16px · top-aligned",                            token: "icon-size-xs" },
    { element: "Position",          value: "fixed · bottom: 0 · full width",                  token: "—" },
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

// ── Live demo — pinned to bottom of viewport ────────────────────────────────

function LiveDemo() {
  const [active, setActive] = useState<SStyle | null>(null);
  const [visible, setVisible] = useState(false);

  const fire = (style: SStyle) => {
    setActive(style);
    setVisible(true);
  };

  const dismiss = () => setVisible(false);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Click a style to show its snackbar pinned to the bottom of the screen.
        It dismisses on close or after 4 s.
      </p>
      <div className="flex flex-wrap gap-3">
        {STYLES.map((style) => (
          <button
            key={style}
            onClick={() => fire(style)}
            className={`px-4 py-2 rounded-lg text-xs font-medium border transition-colors ${STYLE_META[style].bg} ${
              ["Gray","Black","Secondary"].includes(style) ? "text-white border-transparent" : "text-foreground border-border"
            }`}
          >
            {style}
          </button>
        ))}
      </div>

      {/* Fixed snackbar — pinned to bottom */}
      {visible && active && (
        <div
          className="fixed bottom-0 left-0 right-0 z-50 flex justify-center"
          style={{ animation: "snack-up 0.3s cubic-bezier(0.4,0,0.2,1) both" }}
        >
          <style>{`@keyframes snack-up{from{opacity:0;transform:translateY(100%)}to{opacity:1;transform:translateY(0)}}`}</style>
          <AutoDismiss key={active} onDismiss={dismiss} delay={4000}>
            <div className="relative">
              <Snackbar style={active} />
              {/* Transparent close overlay */}
              <button
                onClick={dismiss}
                style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 40, background: "none", border: "none", cursor: "pointer" }}
                aria-label="Dismiss"
              />
            </div>
          </AutoDismiss>
        </div>
      )}
    </div>
  );
}

function AutoDismiss({ children, onDismiss, delay }: { children: React.ReactNode; onDismiss: () => void; delay: number }) {
  const ref = (el: HTMLDivElement | null) => {
    if (!el) return;
    const t = setTimeout(onDismiss, delay);
    return () => clearTimeout(t);
  };
  return <div ref={ref}>{children}</div>;
}

// ── All styles grid ─────────────────────────────────────────────────────────

function AllStyles() {
  return (
    <div className="flex flex-col gap-0 overflow-hidden rounded-xl border border-border">
      {STYLES.map((style, i) => (
        <div key={style} className={i > 0 ? "border-t border-border/30" : ""}>
          <div className="flex items-center gap-3 px-4 py-2 bg-muted/20">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{style}</span>
          </div>
          <Snackbar style={style} />
        </div>
      ))}
    </div>
  );
}

// ── Prop variants ────────────────────────────────────────────────────────────

function PropVariants() {
  const variants = [
    { label: "title + subtitle + icon + button + close",  butten: true,  close: true,  icon: true,  title: true,  subtitle: true  },
    { label: "title + icon + button + close",             butten: true,  close: true,  icon: true,  title: true,  subtitle: false },
    { label: "title only",                               butten: false, close: false, icon: false, title: true,  subtitle: false },
    { label: "no button",                                butten: false, close: true,  icon: true,  title: true,  subtitle: true  },
  ] as const;
  return (
    <div className="flex flex-col gap-0 overflow-hidden rounded-xl border border-border">
      {variants.map((v, i) => (
        <div key={v.label} className={i > 0 ? "border-t border-border/30" : ""}>
          <div className="px-4 py-2 bg-muted/20">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{v.label}</span>
          </div>
          <Snackbar style="Black" butten={v.butten} close={v.close} icon={v.icon} title={v.title} subtitle={v.subtitle} />
        </div>
      ))}
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────

export default function SnackbarShowcase() {
  return (
    <div className="space-y-12">

      {/* Live demo */}
      <div>
        <GroupLabel>Live Demo — pinned to bottom of screen</GroupLabel>
        <LiveDemo />
      </div>

      {/* All styles */}
      <div>
        <GroupLabel>All Styles</GroupLabel>
        <AllStyles />
      </div>

      {/* Prop variants */}
      <div>
        <GroupLabel>Prop Variants — Black style</GroupLabel>
        <PropVariants />
      </div>

      {/* Anatomy */}
      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
