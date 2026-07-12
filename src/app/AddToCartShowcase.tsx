import { useState } from "react";
import AddToCart from "@/imports/AddToCart/index";
import AddToBasket from "@/imports/AddToBasket/index";

// ── Types ──────────────────────────────────────────────────────────────────

type CartState = "Default" | "Add One" | "Add Two" | "No More" | "Loading";

// ── Count → state mapping ──────────────────────────────────────────────────

function countToState(count: number, loading: boolean): CartState {
  if (loading)   return "Loading";
  if (count === 0) return "Default";
  if (count === 1) return "Add One";
  if (count === 2) return "Add Two";
  return "No More";
}

// ── Interactive component ──────────────────────────────────────────────────

function InteractiveAddToCart() {
  const [count,   setCount]   = useState(0);
  const [loading, setLoading] = useState(false);

  const cartState = countToState(count, loading);

  const handleDefaultClick = () => {
    if (count > 0 || loading) return;
    setLoading(true);
    // expand + Loading → Add One
    setTimeout(() => { setCount(1); setLoading(false); }, 700);
  };

  const handlePlus = () => {
    if (count >= 3 || loading) return;
    setCount((c) => c + 1);
  };

  const handleMinus = () => {
    if (loading) return;
    if (count <= 1) {
      // collapse back to Default through Loading
      setLoading(true);
      setTimeout(() => { setCount(0); setLoading(false); }, 700);
    } else {
      setCount((c) => c - 1);
    }
  };

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Imported component + invisible interaction overlay */}
      <div style={{ position: "relative", width: 72, height: 32 }}>
        <AddToCart state={cartState} />

        {/* Default tap target */}
        {cartState === "Default" && (
          <button
            onClick={handleDefaultClick}
            style={{ position: "absolute", left: 40, top: 0, width: 32, height: 32, background: "none", border: "none", cursor: "pointer", borderRadius: 999 }}
            aria-label="Add to cart"
          />
        )}

        {/* Active states: left (trash/minus) and right (plus) tap targets */}
        {(cartState === "Add One" || cartState === "Add Two" || cartState === "No More") && (
          <>
            <button
              onClick={handleMinus}
              style={{ position: "absolute", left: 0, top: 0, width: 32, height: 32, background: "none", border: "none", cursor: "pointer", zIndex: 10 }}
              aria-label="Remove"
            />
            <button
              onClick={handlePlus}
              disabled={cartState === "No More"}
              style={{ position: "absolute", right: 0, top: 0, width: 32, height: 32, background: "none", border: "none", cursor: cartState === "No More" ? "not-allowed" : "pointer", zIndex: 10 }}
              aria-label="Add more"
            />
          </>
        )}
      </div>

      {/* State + count badge */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] font-mono text-muted-foreground">
          state=<strong className="text-foreground">{cartState}</strong>
          {count > 0 && !loading && <> · count=<strong className="text-foreground">{count}</strong></>}
        </span>
        <p className="text-xs text-muted-foreground text-center">
          {cartState === "Default"  && "Tap the + button to add"}
          {cartState === "Loading"  && "Adding to cart…"}
          {cartState === "Add One"  && "Tap 🗑 to remove · + to add more"}
          {cartState === "Add Two"  && "Tap − to remove · + to add more"}
          {cartState === "No More"  && "Max quantity reached · tap − to reduce"}
        </p>
      </div>
    </div>
  );
}

// ── Static states ──────────────────────────────────────────────────────────

const STATES: { label: string; state: CartState }[] = [
  { label: "Default",  state: "Default"  },
  { label: "Loading",  state: "Loading"  },
  { label: "Add One",  state: "Add One"  },
  { label: "Add Two",  state: "Add Two"  },
  { label: "No More",  state: "No More"  },
];

function StaticStates() {
  return (
    <div className="flex flex-wrap gap-8 items-end">
      {STATES.map(({ label, state }) => (
        <div key={label} className="flex flex-col items-center gap-3">
          <AddToCart state={state} />
          <span className="text-[10px] font-mono text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}

// ── Anatomy ────────────────────────────────────────────────────────────────

const ANATOMY_ROWS = [
  { element: "Container",          value: "w-[72px] · h-[32px] · relative",                  token: "—" },
  { element: "Default button",     value: "32×32px · rounded-[999px] · border primary-600",   token: "radius.full · primary.600" },
  { element: "Plus icon",          value: "16×16px · primary-600",                            token: "icon-size-xs" },
  { element: "Active pill bg",     value: "#F01436 · overflow-clip · w-full · h-[32px]",      token: "primary.600" },
  { element: "Left btn (Add One)", value: "trash icon — removes all",                         token: "icon.trash" },
  { element: "Left btn (Add Two+)","value": "minus bar — reduces by 1",                      token: "icon.minus" },
  { element: "Right btn",          value: "+ icon · opacity-50 when No More",                 token: "icon.plus" },
  { element: "Count text",         value: "Yekan Bakh Regular · 14px · #faecee",              token: "content.large · primary.50" },
  { element: "Loading dots",       value: "3 × 6px · #FAECEE · opacity-50",                  token: "primary.50" },
];

function AnatomyTable() {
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

// ── Helpers ────────────────────────────────────────────────────────────────

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

// ── Main export ────────────────────────────────────────────────────────────

export default function AddToCartShowcase() {
  return (
    <div className="space-y-10">

      <div>
        <GroupLabel>States</GroupLabel>
        <StaticStates />
      </div>

      <div>
        <GroupLabel>Interactive</GroupLabel>
        <div className="rounded-2xl border border-border bg-muted/20 p-10 flex justify-center">
          <InteractiveAddToCart />
        </div>
      </div>

      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <AnatomyTable />
      </div>

      {/* ── Add to Cart Basket ── */}
      <AddToCartBasket />

    </div>
  );
}

// ── Add to Cart Basket section ─────────────────────────────────────────────

type BasketState = "Default" | "Loading" | "Out of Stock" | "No Less" | "No More" | "Add More" | "Add One";
type BasketSize  = "Small" | "Larg";

const MAX_COUNT = 5;

function countToBasketState(count: number, loading: boolean): BasketState {
  if (loading)      return "Loading";
  if (count === 0)  return "Default";
  if (count === 1)  return "Add One";
  if (count >= MAX_COUNT) return "No More";
  return "Add More";
}

// Overlay button positions per size
const SIZE_SPECS = {
  Small: { w: 72, h: 24, btnSize: 24 },
  Larg:  { w: 90, h: 32, btnSize: 32 },
} as const;

function BasketUnit({ size, count, loading, onPlus, onMinus, onDefault }: {
  size: BasketSize;
  count: number;
  loading: boolean;
  onPlus: () => void;
  onMinus: () => void;
  onDefault: () => void;
}) {
  const state = countToBasketState(count, loading);
  const spec  = SIZE_SPECS[size];
  const isActive = ["Add One", "Add More", "No More"].includes(state);

  return (
    <div style={{ position: "relative", width: spec.w, height: spec.h }}>
      <AddToBasket size={size} state={state} />

      {/* Default tap target */}
      {state === "Default" && (
        <button
          onClick={onDefault}
          style={{ position: "absolute", inset: 0, background: "none", border: "none", cursor: "pointer" }}
          aria-label="Add to basket"
        />
      )}

      {/* Active: left (minus/trash) and right (plus) overlays */}
      {isActive && (
        <>
          <button
            onClick={onMinus}
            style={{ position: "absolute", left: 0, top: 0, width: spec.btnSize, height: spec.h, background: "none", border: "none", cursor: "pointer", zIndex: 10 }}
            aria-label="Decrease"
          />
          <button
            onClick={onPlus}
            disabled={state === "No More"}
            style={{ position: "absolute", right: 0, top: 0, width: spec.btnSize, height: spec.h, background: "none", border: "none", cursor: state === "No More" ? "not-allowed" : "pointer", zIndex: 10 }}
            aria-label="Increase"
          />
        </>
      )}
    </div>
  );
}

function InteractiveBasket() {
  const [count,   setCount]   = useState(0);
  const [loading, setLoading] = useState(false);

  const handleDefault = () => {
    if (loading || count > 0) return;
    setLoading(true);
    setTimeout(() => { setCount(1); setLoading(false); }, 650);
  };

  const handlePlus = () => {
    if (count >= MAX_COUNT || loading) return;
    setCount((c) => c + 1);
  };

  const handleMinus = () => {
    if (loading) return;
    if (count <= 1) {
      setLoading(true);
      setTimeout(() => { setCount(0); setLoading(false); }, 650);
    } else {
      setCount((c) => c - 1);
    }
  };

  const state = countToBasketState(count, loading);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Both sizes, same shared state */}
      <div className="flex flex-wrap gap-10 items-center justify-center">
        {(["Small", "Larg"] as BasketSize[]).map((size) => (
          <div key={size} className="flex flex-col items-center gap-3">
            <BasketUnit
              size={size}
              count={count}
              loading={loading}
              onDefault={handleDefault}
              onPlus={handlePlus}
              onMinus={handleMinus}
            />
            <span className="text-[10px] font-mono text-muted-foreground">
              {size === "Larg" ? "Large" : "Small"}
            </span>
          </div>
        ))}
      </div>

      {/* State badge */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] font-mono text-muted-foreground">
          state=<strong className="text-foreground">{state}</strong>
          {count > 0 && !loading && <> · count=<strong className="text-foreground">{count}</strong></>}
        </span>
        <p className="text-xs text-muted-foreground text-center">
          {state === "Default"  && "Tap the button to add to basket"}
          {state === "Loading"  && "Loading…"}
          {state === "Add One"  && "Tap 🗑 to remove · + to add more"}
          {state === "Add More" && `Tap − to reduce · + to add more (max ${MAX_COUNT})`}
          {state === "No More"  && `Maximum quantity reached (${MAX_COUNT})`}
        </p>
      </div>
    </div>
  );
}

const BASKET_STATES: BasketState[] = [
  "Default", "Add One", "Add More", "No More", "No Less", "Out of Stock", "Loading",
];

const BASKET_ANATOMY_ROWS = [
  { element: "Small container",   value: "w-[72px] · h-[24px]",                               token: "—" },
  { element: "Large container",   value: "w-[90px] · h-[32px]",                               token: "—" },
  { element: "Circle button",     value: "Small: 24px · Large: 32px · rounded-[999px]",        token: "radius.full" },
  { element: "Button bg active",  value: "#FAECEE (primary-50)",                               token: "primary.50" },
  { element: "Button bg No Less", value: "#E7E7E7 (grayscale-100) — dimmed",                   token: "grayscale.100" },
  { element: "Count text",        value: "Yekan Bakh Regular · 14px · #111",                   token: "content.large" },
  { element: "Icon (−)",          value: "minus bar · primary-600",                            token: "icon.minus" },
  { element: "Icon (+)",          value: "plus · primary-600 · #B0B0B0 when No More",          token: "icon.plus" },
  { element: "Out of Stock text", value: "'ناموجود' · 12px · #b0b0b0 · lh 18px",             token: "caption.large · grayscale-300" },
  { element: "Loading",           value: "Small: 16px dots · Large: 20px dots · primary-600", token: "primary.600" },
];

function BasketAnatomyTable() {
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
          {BASKET_ANATOMY_ROWS.map((r, i) => (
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

function AddToCartBasket() {
  return (
    <div className="space-y-8 pt-4 border-t border-border">
      <h3 className="text-base font-semibold text-foreground">Add to Cart Basket</h3>

      {/* Interactive */}
      <div>
        <GroupLabel>Interactive</GroupLabel>
        <div className="rounded-2xl border border-border bg-muted/20 p-10 flex justify-center">
          <InteractiveBasket />
        </div>
      </div>

      {/* All states × both sizes */}
      <div>
        <GroupLabel>All States — Small &amp; Large</GroupLabel>
        <div className="overflow-x-auto">
          <table className="border-collapse">
            <thead>
              <tr>
                <th className="text-left pr-6 pb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground w-28">State</th>
                <th className="pb-3 px-6 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">Small</th>
                <th className="pb-3 px-6 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground text-center">Large</th>
              </tr>
            </thead>
            <tbody>
              {BASKET_STATES.map((state, i) => (
                <tr key={state} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                  <td className="pr-6 py-3 text-xs font-medium text-foreground align-middle">{state}</td>
                  <td className="px-6 py-3 align-middle">
                    <div className="flex justify-center">
                      <AddToBasket size="Small" state={state} />
                    </div>
                  </td>
                  <td className="px-6 py-3 align-middle">
                    <div className="flex justify-center">
                      <AddToBasket size="Larg" state={state} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Anatomy */}
      <div>
        <GroupLabel>Anatomy</GroupLabel>
        <BasketAnatomyTable />
      </div>
    </div>
  );
}
