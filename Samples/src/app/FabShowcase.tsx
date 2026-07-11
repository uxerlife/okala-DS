import { useState, useRef, useCallback } from "react";
import Fab from "@/imports/Fab/index";

// ── Data ───────────────────────────────────────────────────────────────────

const ANATOMY_ROWS = [
  { element: "Container",       value: "bg-[#111] · rounded-[100px] · py-[4px]",              token: "grayscale-900 · radius.full" },
  { element: "With icon",       value: "pl-[8px] pr-[16px] · gap-[4px] · h-[24px]",           token: "spacing.2xs / spacing.m" },
  { element: "Without icon",   value: "px-[16px] · h-[24px]",                                 token: "spacing.m" },
  { element: "Label",           value: "Yekan Bakh FaNum SemiBold · 12px · lh 16px · #f6f6f6", token: "caption.medium" },
  { element: "Arrow icon",      value: "12×12px · rotate-180 (points up)",                     token: "icon-size-xs" },
  { element: "Effect (shadow)", value: "drop-shadow 0px 2px 2px rgba(0,0,0,0.25)",             token: "elevation.low" },
];

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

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

// ── Live demo with scroll-triggered FAB ────────────────────────────────────

function LiveDemo() {
  const [visible, setVisible] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setVisible(el.scrollTop >= 64);
  }, []);

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <GroupLabel>Live — appears after 64 px, disappears when back at top</GroupLabel>
      <p className="text-xs text-muted-foreground mb-4">
        Scroll down 64 px to trigger the FAB. It slides in from the top and hides automatically when the scroll position drops below 64 px.
      </p>

      <style>{`
        @keyframes fab-slide-in  { from { opacity: 0; transform: translateY(-100%) } to { opacity: 1; transform: translateY(0) } }
        @keyframes fab-slide-out { from { opacity: 1; transform: translateY(0) } to { opacity: 0; transform: translateY(-100%) } }
        .fab-visible { animation: fab-slide-in  0.3s cubic-bezier(0.4,0,0.2,1) forwards; }
        .fab-hidden  { animation: fab-slide-out 0.25s cubic-bezier(0.4,0,0.2,1) forwards; }
      `}</style>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="rounded-xl border border-border bg-muted/30 h-72 overflow-y-auto relative"
      >
        {/* FAB — sticky at top, centered, 24 px from top edge */}
        <div
          className="sticky top-0 z-10 flex justify-center pointer-events-none"
          style={{ paddingTop: 24 }}
        >
          <div className={`pointer-events-auto ${visible ? "fab-visible" : "fab-hidden"}`}>
            <button
              onClick={scrollToTop}
              className="bg-transparent border-none p-0 cursor-pointer block"
              aria-label="Back to top"
            >
              <Fab property1="Icon" effect={true} />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="p-6 flex flex-col gap-3">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="h-8 rounded-lg bg-muted"
              style={{ width: `${60 + (i % 4) * 10}%`, opacity: 0.6 + (i % 3) * 0.15 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FabShowcase() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="space-y-10">

      {/* ── Variants ── */}
      <div>
        <GroupLabel>Variants</GroupLabel>
        <div className="grid grid-cols-2 gap-6 w-fit">
          {/* Row headers */}
          <div />
          <div className="flex gap-8">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-24 text-center">With Effect</span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-24 text-center">No Effect</span>
          </div>

          {/* Icon variant */}
          <span className="text-xs font-medium text-foreground self-center">Icon</span>
          <div className="flex gap-8 items-center">
            <div className="w-24 flex justify-center">
              <button onClick={scrollToTop} className="cursor-pointer bg-transparent border-none p-0">
                <Fab property1="Icon" effect={true} />
              </button>
            </div>
            <div className="w-24 flex justify-center">
              <button onClick={scrollToTop} className="cursor-pointer bg-transparent border-none p-0">
                <Fab property1="Icon" effect={false} />
              </button>
            </div>
          </div>

          {/* Without Icon variant */}
          <span className="text-xs font-medium text-foreground self-center">Without Icon</span>
          <div className="flex gap-8 items-center">
            <div className="w-24 flex justify-center">
              <button onClick={scrollToTop} className="cursor-pointer bg-transparent border-none p-0">
                <Fab property1="Without Icon" effect={true} />
              </button>
            </div>
            <div className="w-24 flex justify-center">
              <button onClick={scrollToTop} className="cursor-pointer bg-transparent border-none p-0">
                <Fab property1="Without Icon" effect={false} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Live demo ── */}
      <LiveDemo />

      {/* ── Anatomy ── */}
      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
