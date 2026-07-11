type DividerHorizontalProps = {
  className?: string;
  size?: "Small" | "Large";
  style?: "Solid" | "Dash";
};

function DividerHorizontal({ className, size = "Small", style = "Solid" }: DividerHorizontalProps) {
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
type LinearDeterminateProgressIndicatorProps = {
  className?: string;
  state?: "0" | "100" | "75" | "50" | "25" | "12";
  type?: "Default" | "On inverse";
};

export default function LinearDeterminateProgressIndicator({ className, state = "100", type = "Default" }: LinearDeterminateProgressIndicatorProps) {
  const isDefaultAnd0 = type === "Default" && state === "0";
  const isDefaultAnd12 = type === "Default" && state === "12";
  const isDefaultAnd25 = type === "Default" && state === "25";
  const isDefaultAnd50 = type === "Default" && state === "50";
  const isDefaultAndIs75Or50Or25Or12Or0 = type === "Default" && ["75", "50", "25", "12", "0"].includes(state);
  const isOnInverse = type === "On inverse";
  const isOnInverseAnd0 = type === "On inverse" && state === "0";
  const isOnInverseAnd100 = type === "On inverse" && state === "100";
  const isOnInverseAnd12 = type === "On inverse" && state === "12";
  const isOnInverseAnd25 = type === "On inverse" && state === "25";
  const isOnInverseAnd50 = type === "On inverse" && state === "50";
  const isOnInverseAnd75 = type === "On inverse" && state === "75";
  const isOnInverseAndIs75Or50Or25Or12Or0 = type === "On inverse" && ["75", "50", "25", "12", "0"].includes(state);
  return (
    <div className={className || `content-stretch flex flex-col items-start relative w-[360px] ${isOnInverse ? "h-[2px]" : "bg-white"}`}>
      <div className={`content-stretch flex items-start relative shrink-0 w-full ${isDefaultAnd50 ? "h-px" : type === "On inverse" && ["100", "75", "50", "25"].includes(state) ? "h-[2px]" : ""}`} data-name="Bar">
        {(state === "100" || isOnInverseAnd75 || isOnInverseAnd50 || isOnInverseAnd25 || isOnInverseAnd12 || isOnInverseAnd0) && (
          <div className={`content-stretch flex flex-col items-center justify-center relative ${isOnInverseAndIs75Or50Or25Or12Or0 ? "flex-[1_0_0] h-[2px] min-w-px" : isOnInverseAnd100 ? "h-[2px] shrink-0 w-[360px]" : "max-h-px min-h-px shrink-0 w-[360px]"}`} data-name="Divider-Horizontal">
            <div className="h-0 relative shrink-0 w-full" data-name="Divider">
              <div className={`absolute ${isOnInverseAnd12 ? "inset-[-1px_-0.32%]" : isOnInverseAnd25 ? "inset-[-1px_-0.37%]" : isOnInverseAnd50 ? "inset-[-1px_-0.56%]" : isOnInverseAnd75 ? "inset-[-1px_-1.11%]" : type === "On inverse" && ["100", "0"].includes(state) ? "inset-[-1px_-0.28%]" : "inset-[-0.5px_-0.14%]"}`}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isOnInverseAnd0 ? "0 0 361 2" : isOnInverseAnd12 ? "0 0 317 2" : isOnInverseAnd25 ? "0 0 272 2" : isOnInverseAnd50 ? "0 0 182 2" : isOnInverseAnd75 ? "0 0 92 2" : isOnInverseAnd100 ? "0 0 362 2" : "0 0 361 1"}>
                  <path d={isOnInverseAnd0 ? "M1 1H360" : isOnInverseAnd12 ? "M1 1H316" : isOnInverseAnd25 ? "M1 1H271" : isOnInverseAnd50 ? "M1 1H181" : isOnInverseAnd75 ? "M1 1H91" : isOnInverseAnd100 ? "M1 1H361" : "M0.5 0.5H360.5"} id="Divider" stroke={isOnInverseAndIs75Or50Or25Or12Or0 ? "var(--stroke-0, #6D6D6D)" : isOnInverseAnd100 ? "var(--stroke-0, white)" : "var(--stroke-0, #F01436)"} strokeLinecap="round" strokeWidth={isOnInverse ? "2" : undefined} />
                </svg>
              </div>
            </div>
          </div>
        )}
        {isDefaultAndIs75Or50Or25Or12Or0 && (
          <>
            <DividerHorizontal className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center max-h-px min-h-px min-w-px relative" />
            <div className={`content-stretch flex flex-col items-center justify-center max-h-px min-h-px relative ${isDefaultAnd0 ? "shrink-0 w-px" : isDefaultAnd12 ? "shrink-0 w-[45px]" : isDefaultAnd25 ? "shrink-0 w-[90px]" : isDefaultAnd50 ? "flex-[1_0_0] min-w-px" : "shrink-0 w-[270px]"}`} data-name="Divider-Horizontal">
              <div className="h-0 relative shrink-0 w-full" data-name="Divider">
                <div className={`absolute ${isDefaultAnd0 ? "inset-[-0.5px_-50%]" : isDefaultAnd12 ? "inset-[-0.5px_-1.11%]" : isDefaultAnd25 ? "inset-[-0.5px_-0.56%]" : isDefaultAnd50 ? "inset-[-0.5px_-0.28%]" : "inset-[-0.5px_-0.19%]"}`}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isDefaultAnd0 ? "0 0 2 1" : isDefaultAnd12 ? "0 0 46 1" : isDefaultAnd25 ? "0 0 91 1" : isDefaultAnd50 ? "0 0 181 1" : "0 0 271 1"}>
                    <path d={isDefaultAnd0 ? "M0.5 0.5H1.5" : isDefaultAnd12 ? "M0.5 0.5H45.5" : isDefaultAnd25 ? "M0.5 0.5H90.5" : isDefaultAnd50 ? "M0.5 0.5H180.5" : "M0.5 0.5H270.5"} id="Divider" stroke="var(--stroke-0, #F01436)" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>
          </>
        )}
        {isOnInverseAndIs75Or50Or25Or12Or0 && (
          <div className={`content-stretch flex flex-col h-[2px] items-center justify-center relative ${isOnInverseAnd0 ? "shrink-0 w-px" : isOnInverseAnd12 ? "shrink-0 w-[45px]" : isOnInverseAnd25 ? "shrink-0 w-[90px]" : isOnInverseAnd50 ? "flex-[1_0_0] min-w-px" : "shrink-0 w-[270px]"}`} data-name="Divider-Horizontal">
            <div className="h-0 relative shrink-0 w-full" data-name="Divider">
              <div className={`absolute ${isOnInverseAnd0 ? "inset-[-1px_-100%]" : isOnInverseAnd12 ? "inset-[-1px_-2.22%]" : isOnInverseAnd25 ? "inset-[-1px_-1.11%]" : isOnInverseAnd50 ? "inset-[-1px_-0.56%]" : "inset-[-1px_-0.37%]"}`}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isOnInverseAnd0 ? "0 0 3 2" : isOnInverseAnd12 ? "0 0 47 2" : isOnInverseAnd25 ? "0 0 92 2" : isOnInverseAnd50 ? "0 0 182 2" : "0 0 272 2"}>
                  <path d={isOnInverseAnd0 ? "M1 1H2" : isOnInverseAnd12 ? "M1 1H46" : isOnInverseAnd25 ? "M1 1H91" : isOnInverseAnd50 ? "M1 1H181" : "M1 1H271"} id="Divider" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}