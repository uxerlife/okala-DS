import svgPaths from "./svg-w2chl02ew5";
type RichTooltipProps = {
  className?: string;
  action?: boolean;
  description?: string;
  property1?: "Double (Use with Backdrop)";
  property2?: "Down" | "Left" | "Right" | "Up";
  property3?: "Center" | "End" | "Start";
  title?: string;
};

export default function RichTooltip({ className, action = true, description = "توضیح", property1 = "Double (Use with Backdrop)", property2 = "Up", property3 = "Center", title = "عنوان" }: RichTooltipProps) {
  const isDoubleUseWithBackdropAndIsLeftOrRight = property1 === "Double (Use with Backdrop)" && ["Left", "Right"].includes(property2);
  const isDoubleUseWithBackdropAndRightAndStart = property1 === "Double (Use with Backdrop)" && property2 === "Right" && property3 === "Start";
  return (
    <div className={className || "content-stretch drop-shadow-[0px_2px_4px_rgba(93,93,93,0.08),0px_2px_2px_rgba(93,93,93,0.04)] flex flex-col items-center relative w-[328px]"}>
      <div className="bg-white content-stretch flex flex-col gap-[8px] items-end justify-center p-[8px] relative rounded-[8px] shrink-0 w-[328px]" data-name="Content">
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Title">
          <div className="content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[32px] max-w-[32px] min-h-[24px] min-w-[24px] relative rounded-[999px] shrink-0 size-[24px]" data-name="Button">
            <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
              <div className="-scale-y-100 flex-none size-full">
                <div className="relative size-full" data-name="Button">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                    <path d={svgPaths.p1e430d00} id="Button" stroke="var(--stroke-0, #D1D1D1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
              <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                  <div className="relative size-full" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                      <path d={svgPaths.p1bbab800} fill="var(--fill-0, #454545)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right whitespace-nowrap">
            <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
              {title}
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#888] text-[10px] text-right w-[min-content]">
          <p className="leading-[14px]" dir="auto">
            {description}
          </p>
        </div>
        {property1 === "Double (Use with Backdrop)" && (property3 === "Center" || (property2 === "Left" && property3 === "Start") || property3 === "End" || (property2 === "Down" && property3 === "Start") || (property2 === "Up" && property3 === "Start")) && action && (
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[312px]" data-name="Actions">
            <div className="bg-[#f01436] content-stretch flex gap-[2px] items-center justify-center max-h-[24px] min-h-[24px] min-w-[56px] px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-name="Button">
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                    <g id="Union">
                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, white)" />
                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, white)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-right text-white whitespace-nowrap">
                <p className="leading-[18px]" dir="auto">
                  عنوان
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                    <g id="Union">
                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, white)" />
                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, white)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[2px] h-[24px] items-center justify-center max-h-[24px] min-h-[24px] min-w-[56px] px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-name="Button">
              <div aria-hidden className="absolute border border-[#d1d1d1] border-solid inset-0 pointer-events-none rounded-[999px]" />
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                    <g id="Union">
                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #111111)" />
                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[12px] text-right whitespace-nowrap">
                <p className="leading-[18px]" dir="auto">
                  عنوان
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                    <g id="Union">
                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #111111)" />
                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}
        {isDoubleUseWithBackdropAndRightAndStart && (
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[312px]" data-name="Actions">
            <div className="bg-[#f01436] content-stretch flex gap-[2px] items-center justify-center max-h-[24px] min-h-[24px] min-w-[56px] px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-name="Button">
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                    <g id="Union">
                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, white)" />
                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, white)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-right text-white whitespace-nowrap">
                <p className="leading-[18px]" dir="auto">
                  عنوان
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                    <g id="Union">
                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, white)" />
                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, white)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[2px] h-[24px] items-center justify-center max-h-[24px] min-h-[24px] min-w-[56px] px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-name="Button">
              <div aria-hidden className="absolute border border-[#d1d1d1] border-solid inset-0 pointer-events-none rounded-[999px]" />
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                    <g id="Union">
                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #111111)" />
                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[12px] text-right whitespace-nowrap">
                <p className="leading-[18px]" dir="auto">
                  عنوان
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                    <g id="Union">
                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #111111)" />
                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className={`absolute content-stretch flex ${property1 === "Double (Use with Backdrop)" && property2 === "Up" && property3 === "End" ? "flex-col h-[6px] items-start left-[38px] top-[-6px] w-[12px]" : property1 === "Double (Use with Backdrop)" && property2 === "Down" && property3 === "End" ? "bottom-[-6px] flex-col h-[6px] items-start left-[38px] w-[12px]" : property1 === "Double (Use with Backdrop)" && property2 === "Up" && property3 === "Start" ? "flex-col h-[6px] items-start right-[38px] top-[-6px] w-[12px]" : property1 === "Double (Use with Backdrop)" && property2 === "Down" && property3 === "Start" ? "bottom-[-6px] flex-col h-[6px] items-start right-[38px] w-[12px]" : property1 === "Double (Use with Backdrop)" && property2 === "Right" && property3 === "End" ? "bottom-[8px] h-[12px] items-center right-[-6px] w-[6px]" : property1 === "Double (Use with Backdrop)" && property2 === "Left" && property3 === "End" ? "bottom-[8px] h-[12px] items-center left-[-6px] w-[6px]" : isDoubleUseWithBackdropAndRightAndStart ? "h-[12px] items-center right-[-6px] top-[8px] w-[6px]" : property1 === "Double (Use with Backdrop)" && property2 === "Left" && property3 === "Start" ? "h-[12px] items-center left-[-6px] top-[8px] w-[6px]" : property1 === "Double (Use with Backdrop)" && property2 === "Right" && property3 === "Center" ? "-translate-y-1/2 h-[12px] items-center right-[-6px] top-1/2 w-[6px]" : property1 === "Double (Use with Backdrop)" && property2 === "Left" && property3 === "Center" ? "-translate-y-1/2 h-[12px] items-center left-[-6px] top-1/2 w-[6px]" : property1 === "Double (Use with Backdrop)" && property2 === "Up" && property3 === "Center" ? "-translate-x-1/2 flex-col h-[6px] items-start left-1/2 top-[-6px] w-[12px]" : "-translate-x-1/2 bottom-[-6px] flex-col h-[6px] items-start left-1/2 w-[12px]"}`} data-name="_ Tooltip Arrow">
        {property1 === "Double (Use with Backdrop)" && ["Up", "Left", "Right"].includes(property2) && (
          <div className={`flex flex-[1_0_0] items-center justify-center relative ${isDoubleUseWithBackdropAndIsLeftOrRight ? "h-full min-w-px" : "min-h-px w-full"}`} style={isDoubleUseWithBackdropAndIsLeftOrRight ? { containerType: "size" } : undefined}>
            <div className={`flex-none ${property1 === "Double (Use with Backdrop)" && property2 === "Right" ? "-rotate-90 h-[100cqw] w-[100cqh]" : property1 === "Double (Use with Backdrop)" && property2 === "Left" ? "-rotate-90 -scale-y-100 h-[100cqw] w-[100cqh]" : "-scale-y-100 size-full"}`}>
              <div className="relative size-full" data-name="Shape">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 6">
                  <path d={svgPaths.p3f48ed00} fill="var(--fill-0, white)" id="Shape" />
                </svg>
              </div>
            </div>
          </div>
        )}
        {property1 === "Double (Use with Backdrop)" && property2 === "Down" && (
          <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Shape">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 6">
              <path d={svgPaths.p3f48ed00} fill="var(--fill-0, white)" id="Shape" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}