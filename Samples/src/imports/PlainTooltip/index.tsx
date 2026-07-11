import svgPaths from "./svg-dzsnpjsmj6";
type PlainTooltipProps = {
  className?: string;
  direction?: "Up" | "Right" | "Left" | "Down";
  placement?: "Center" | "Start" | "End";
  text?: string;
  type?: "Single";
};

export default function PlainTooltip({ className, direction = "Up", placement = "Center", text = "متن آزمایشی", type = "Single" }: PlainTooltipProps) {
  const isSingleAndIsRightOrLeft = type === "Single" && ["Right", "Left"].includes(direction);
  const isSingleAndStartAndIsRightOrLeft = type === "Single" && placement === "Start" && ["Right", "Left"].includes(direction);
  return (
    <div className={className || `content-stretch drop-shadow-[0px_2px_4px_rgba(93,93,93,0.08),0px_2px_2px_rgba(93,93,93,0.04)] flex flex-col gap-[2px] items-center relative ${type === "Single" && ((direction === "Right" && placement === "Center") || (direction === "Left" && placement === "Center") || (direction === "Down" && placement === "Center") || placement === "Start" || placement === "End") ? "h-[34px]" : ""}`}>
      <div className={`bg-[#454545] content-stretch flex items-start justify-center p-[8px] relative rounded-[8px] shrink-0 ${isSingleAndStartAndIsRightOrLeft ? "" : "max-w-[312px] w-[81px]"}`} data-name="Content">
        {type === "Single" && (placement === "Center" || (direction === "Up" && placement === "Start") || (direction === "Down" && placement === "Start") || placement === "End") && (
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[12px] text-ellipsis text-right text-white">
            <p className="leading-[18px]" dir="auto">
              {text}
            </p>
          </div>
        )}
        {isSingleAndStartAndIsRightOrLeft && (
          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[12px] text-ellipsis text-right text-white whitespace-nowrap">
            <p className="leading-[18px]" dir="auto">
              {text}
            </p>
          </div>
        )}
      </div>
      <div className={`absolute content-stretch flex ${type === "Single" && direction === "Down" && placement === "End" ? "bottom-[-4px] flex-col h-[4px] items-start left-[8px] w-[8px]" : type === "Single" && direction === "Left" && placement === "End" ? "bottom-[8px] h-[8px] items-center left-[-4px] w-[4px]" : type === "Single" && direction === "Right" && placement === "End" ? "bottom-[8px] h-[8px] items-center right-[-4px] w-[4px]" : type === "Single" && direction === "Up" && placement === "End" ? "flex-col h-[4px] items-start left-[8px] top-[-4px] w-[8px]" : type === "Single" && direction === "Down" && placement === "Start" ? "bottom-[-4px] flex-col h-[4px] items-start right-[8px] w-[8px]" : type === "Single" && direction === "Left" && placement === "Start" ? "h-[8px] items-center left-[-4px] top-[8px] w-[4px]" : type === "Single" && direction === "Right" && placement === "Start" ? "h-[8px] items-center right-[-4px] top-[8px] w-[4px]" : type === "Single" && direction === "Up" && placement === "Start" ? "flex-col h-[4px] items-start right-[8px] top-[-4px] w-[8px]" : type === "Single" && direction === "Down" && placement === "Center" ? "-translate-x-1/2 bottom-[-4px] flex-col h-[4px] items-start left-[calc(50%+0.5px)] w-[8px]" : type === "Single" && direction === "Left" && placement === "Center" ? "-translate-y-1/2 h-[8px] items-center left-[-4px] top-1/2 w-[4px]" : type === "Single" && direction === "Right" && placement === "Center" ? "-translate-y-1/2 h-[8px] items-center right-[-4px] top-1/2 w-[4px]" : "-translate-x-1/2 flex-col h-[4px] items-start left-[calc(50%+0.5px)] top-[-4px] w-[8px]"}`} data-name="_ Tooltip Arrow">
        {type === "Single" && ["Up", "Right", "Left"].includes(direction) && (
          <div className={`flex flex-[1_0_0] items-center justify-center relative ${isSingleAndIsRightOrLeft ? "h-full min-w-px" : "min-h-px w-full"}`} style={isSingleAndIsRightOrLeft ? { containerType: "size" } : undefined}>
            <div className={`flex-none ${type === "Single" && direction === "Left" ? "-rotate-90 -scale-y-100 h-[100cqw] w-[100cqh]" : type === "Single" && direction === "Right" ? "-rotate-90 h-[100cqw] w-[100cqh]" : "-scale-y-100 size-full"}`}>
              <div className="relative size-full" data-name="Shape">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 4">
                  <path d={svgPaths.p3f673b00} fill="var(--fill-0, #454545)" id="Shape" />
                </svg>
              </div>
            </div>
          </div>
        )}
        {type === "Single" && direction === "Down" && (
          <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Shape">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 4">
              <path d={svgPaths.p3f673b00} fill="var(--fill-0, #454545)" id="Shape" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}