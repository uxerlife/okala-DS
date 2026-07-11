type DividerCircularProps = {
  className?: string;
  state?: "Default" | "On inverse";
};

export default function DividerCircular({ className, state = "Default" }: DividerCircularProps) {
  return (
    <div className={className || "relative size-[4px]"}>
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
        <circle cx="2" cy="2" fill={state === "On inverse" ? "var(--fill-0, white)" : "var(--fill-0, #888888)"} id="Divider" r="2" />
      </svg>
    </div>
  );
}