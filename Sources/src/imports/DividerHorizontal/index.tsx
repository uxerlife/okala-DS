type DividerHorizontalProps = {
  className?: string;
  size?: "Small" | "Large";
  style?: "Solid" | "Dash";
};

export default function DividerHorizontal({ className, size = "Small", style = "Solid" }: DividerHorizontalProps) {
  const isDash = style === "Dash";
  const isDashAndSmall = style === "Dash" && size === "Small";
  const isSolidAndLarge = style === "Solid" && size === "Large";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[328px] ${isSolidAndLarge ? "h-[4px] justify-end max-h-[4px] min-h-[4px]" : isDash ? "justify-end max-h-px min-h-px" : "justify-center max-h-px min-h-px"}`}>
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className={`absolute ${isSolidAndLarge ? "inset-[-4px_0_0_0]" : isDash ? "inset-[-1px_0_0_0]" : "inset-[-0.5px_-0.15%]"}`}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isSolidAndLarge ? "0 0 328 4" : isDash ? "0 0 328 1" : "0 0 329 1"}>
            {(size === "Large" || isDashAndSmall) && <line id="Divider" stroke="var(--stroke-0, #F6F6F6)" strokeDasharray={isDashAndSmall ? "3 3" : style === "Dash" && size === "Large" ? "4 10" : undefined} strokeLinecap={isDash ? "round" : undefined} strokeWidth={isSolidAndLarge ? "4" : undefined} x1={isDash ? "0.5" : undefined} x2={isSolidAndLarge ? "328" : "327.5"} y1={isSolidAndLarge ? "2" : "0.5"} y2={isSolidAndLarge ? "2" : "0.5"} />}
            {style === "Solid" && size === "Small" && <path d="M0.5 0.5H328.5" id="Divider" stroke="var(--stroke-0, #F6F6F6)" strokeLinecap="round" />}
          </svg>
        </div>
      </div>
    </div>
  );
}