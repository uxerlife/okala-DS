import ChatBubble from "@/imports/ChatBubble/index";

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function AnatomyTable() {
  const rows = [
    { element: "Container",          value: "w-[328px] · rounded-tl-[16px] rounded-tr-[16px]",         token: "radius.l" },
    { element: "User bubble",        value: "bg-white · rounded-bl-[16px] (left sharp corner)",         token: "white" },
    { element: "Okala bubble",       value: "bg-[#d1d1d1] · rounded-br-[16px] (right sharp corner)",    token: "grayscale-200" },
    { element: "Padding",            value: "px-[16px] py-[12px] · gap-[12px]",                        token: "spacing.m/s" },
    { element: "Message text",       value: "Regular · 12px · lh 18px · #454545",                      token: "caption.large · grayscale-800" },
    { element: "Okala title",        value: "Regular · 12px · lh 18px · #232933",                      token: "caption.large" },
    { element: "Okala logo icon",    value: "20×20px · #F01436",                                       token: "primary.600" },
    { element: "Date/time row",      value: "Regular · 10px · lh 14px · #888",                         token: "caption.small · grayscale-400" },
    { element: "Min width",          value: "100px",                                                   token: "—" },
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

// ── Chat thread demo ────────────────────────────────────────────────────────

function ChatThread() {
  return (
    <div
      className="rounded-2xl p-4 flex flex-col gap-4 overflow-y-auto"
      style={{ background: "#f4f4f6", maxHeight: 520 }}
    >
      <div className="flex justify-end">
        <ChatBubble sender="User" />
      </div>
      <div className="flex justify-start">
        <ChatBubble sender="Okala" />
      </div>
      <div className="flex justify-end">
        <ChatBubble sender="User" />
      </div>
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────

export default function ChatShowcase() {
  return (
    <div className="space-y-12">

      {/* Both variants */}
      <div>
        <GroupLabel>Variants — User &amp; Okala</GroupLabel>
        <div className="flex flex-wrap gap-6 items-start">
          <div className="flex flex-col gap-2">
            <ChatBubble sender="User" />
            <span className="text-[10px] font-mono text-muted-foreground">User</span>
          </div>
          <div className="flex flex-col gap-2">
            <ChatBubble sender="Okala" />
            <span className="text-[10px] font-mono text-muted-foreground">Okala</span>
          </div>
        </div>
      </div>

      {/* Live thread */}
      <div>
        <GroupLabel>Chat Thread Preview</GroupLabel>
        <ChatThread />
      </div>

      {/* Anatomy */}
      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

    </div>
  );
}
