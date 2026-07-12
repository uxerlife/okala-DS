import { useState } from "react";
import Accordion from "@/imports/Accordion/index";


// ── Sample data ────────────────────────────────────────────────────────────

const ITEMS = [
  {
    id: 1,
    title: "شرایط و ضوابط بازگشت کالا",
    body: "لازم است هنگام دریافت سفارش، موارد عدم تطابق کالاهای دریافتی با اقلام سفارش‌گذاری شده، ناقص بودن سفارش و مغایرت اقلام دریافتی با تعداد کالاهای داخل فاکتور، توسط مشتری بررسی شود. در صورت وجود مشکل، حداکثر تا ۲۴ ساعت پس از دریافت می‌توانید از طریق جزئیات سفارش، بخش پشتیبانی اقدام نمایید.",
  },
  {
    id: 2,
    title: "نحوه پیگیری سفارش",
    body: "پس از ثبت سفارش می‌توانید از طریق بخش «سفارش‌های من» در اپلیکیشن اوکالا، وضعیت سفارش خود را لحظه‌به‌لحظه پیگیری کنید. همچنین پیامک‌های اطلاع‌رسانی در مراحل مختلف پردازش و تحویل برای شما ارسال می‌شود.",
  },
  {
    id: 3,
    title: "روش‌های پرداخت",
    body: "اوکالا امکان پرداخت آنلاین از طریق درگاه‌های بانکی معتبر، پرداخت در محل با دستگاه کارتخوان، و استفاده از کیف پول اوکالا را فراهم کرده است. تمامی درگاه‌های پرداخت دارای استانداردهای امنیتی بین‌المللی هستند.",
  },
];

const ANATOMY_ROWS = [
  { element: "Container", value: "bg-white · rounded-[12px] · p-[12px] · min-h-[56px]", token: "radius.m · spacing.s" },
  { element: "Title text", value: "SemiBold · 13px · lh 20px · #111", token: "content.medium" },
  { element: "Body text", value: "Regular · 12px · lh 18px · #454545", token: "caption.large" },
  { element: "Arrow icon", value: "16×16px · rotates 180° when open", token: "icon-size-s" },
  { element: "Title–body gap", value: "8px", token: "spacing.xs" },
  { element: "Width", value: "328px (component default)", token: "—" },
  { element: "State: Close", value: "arrow Down · no body", token: "state.default" },
  { element: "State: Open", value: "arrow Up · body visible", token: "state.active" },
];

// ── Sub-components ─────────────────────────────────────────────────────────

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

export default function AccordionShowcase() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <div className="space-y-8">

      {/* ── Combined states + interactive ── */}
      <div className="flex flex-wrap gap-8 items-start">
        {/* Labels */}
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            State
          </p>
          {ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="flex items-start gap-3">
                <span
                  className={`mt-3 inline-block shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium leading-tight ${
                    isOpen
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isOpen ? "Open" : "Close"}
                </span>
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
                  dir="rtl"
                >
                  <Accordion state={isOpen ? "Open" : "Close"} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Anatomy — always visible below ── */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Anatomy
        </p>
        <AnatomyTable />
      </div>

    </div>
  );
}
