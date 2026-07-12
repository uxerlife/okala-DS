import svgPaths from "./svg-5rat1irwyr";
type DividerVerticalProps = {
  className?: string;
  size?: "Small" | "Large";
  style?: "Solid" | "Dash";
};

export default function DividerVertical({ className, size = "Large", style = "Solid" }: DividerVerticalProps) {
  const isDash = style === "Dash";
  const isSolidAndLarge = style === "Solid" && size === "Large";
  const isSolidAndSmall = style === "Solid" && size === "Small";
  return (
    <div className={className || `content-stretch flex flex-col h-[328px] relative ${isSolidAndLarge ? "items-center justify-center max-h-[4px] min-h-[4px] min-w-[4px] w-[4px]" : isDash ? "items-end justify-end max-h-px min-h-px w-px" : "items-center justify-center max-h-px min-h-px w-px"}`}>
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className={`absolute ${isSolidAndLarge ? "inset-[-2px_-0.61%_-2px_0]" : isDash ? "inset-[-1px_0_0_0]" : "inset-[-0.5px_-0.15%]"}`}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isSolidAndLarge ? "0 0 330 4" : isDash ? "0 0 328 1" : "0 0 329 1"}>
            {style === "Solid" && <path d={isSolidAndLarge ? svgPaths.p13ce5400 : "M0.5 0.5H328.5"} fill={isSolidAndLarge ? "var(--stroke-0, #F6F6F6)" : undefined} id="Divider" stroke={isSolidAndSmall ? "var(--stroke-0, #F6F6F6)" : undefined} strokeLinecap={isSolidAndSmall ? "round" : undefined} />}
            {isDash && <line id="Divider" stroke="var(--stroke-0, #F6F6F6)" strokeDasharray={style === "Dash" && size === "Small" ? "3 3" : "4 10"} strokeLinecap="round" x1="0.5" x2="327.5" y1="0.5" y2="0.5" />}
          </svg>
        </div>
      </div>
    </div>
  );
}