import svgPaths from "./svg-isc5cl95dj";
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
type SearchAyoutProps = {
  className?: string;
  state?: "Action" | "Simple" | "Double search";
};

export default function SearchAyout({ className, state = "Action" }: SearchAyoutProps) {
  const isAction = state === "Action";
  const isActionOrDoubleSearch = ["Action", "Double search"].includes(state);
  const isActionOrSimple = ["Action", "Simple"].includes(state);
  const isDoubleSearch = state === "Double search";
  const isSimple = state === "Simple";
  return (
    <div className={className || "content-stretch flex flex-col gap-[4px] items-center p-[16px] relative"}>
      <div className={`content-stretch flex relative shrink-0 ${isSimple ? "h-[40px] items-center justify-between w-full" : "flex-col items-end w-[312px]"}`} data-name="Search bar">
        <div className={`content-stretch flex flex-col gap-[8px] items-end relative ${isSimple ? "flex-[1_0_0] min-w-px" : "shrink-0 w-full"}`} data-name="<Text Field>">
          <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
            <div className="-scale-y-100 flex-none rotate-180 w-full">
              <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
                <div aria-hidden className="absolute border border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[12px]" />
                <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                  <div className={`content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] min-h-[inherit] py-[4px] relative size-full ${isSimple ? "px-[8px]" : "pl-[8px] pr-[4px]"}`}>
                    <div className="flex items-center justify-center relative shrink-0">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline">
                            <div className="absolute inset-[8.33%_7.23%_5.33%_8.33%]" data-name="Combined-Shape">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5098 13.8145">
                                <path clipRule="evenodd" d={svgPaths.p1534df00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Combined-Shape" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="relative w-full" data-name="Input Text">
                          <div className="flex flex-row items-center justify-end size-full">
                            <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                              <div className={`[word-break:break-word] flex flex-[1_0_0] flex-col font-["Yekan_Bakh_FaNum:Regular",sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[12px] text-ellipsis text-right whitespace-nowrap ${isSimple ? "text-[#454545]" : "text-[#111]"}`}>
                                <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                  متن پیشنهادی جستجو
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {isActionOrDoubleSearch && (
                      <>
                        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="2nd Icon+ Div">
                          <div className="flex items-center justify-center relative shrink-0">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="overflow-clip relative size-[16px]" data-name="Close">
                                <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                                  <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                                    <div className="relative size-full" data-name="Vector">
                                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                        <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-[#454545] h-[32px] relative rounded-[8px] shrink-0 w-[72px]" data-name="Action">
                          <div className="absolute flex items-center justify-center left-[12px] top-[7px]">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="content-stretch flex gap-[2px] items-center justify-center relative rounded-[999px]" data-name="Button">
                                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Sryle=Outline, Type=Symbol, Direction=Up">
                                  <div className="absolute flex inset-[33%_21%_33%_17%] items-center justify-center" style={{ containerType: "size" }}>
                                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                                      <div className="relative size-full" data-name="Vector">
                                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.92041 5.43978">
                                          <path clipRule="evenodd" d={svgPaths.p2c7a9100} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-right text-white whitespace-nowrap">
                                  <p className="leading-[18px]" dir="auto">
                                    عنوان
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    {isSimple && (
                      <div className="flex items-center justify-center relative shrink-0">
                        <div className="-scale-y-100 flex-none rotate-180">
                          <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                              <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                                <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                                  <div className="relative size-full" data-name="Vector">
                                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                      <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[16px] relative rounded-[12px] shrink-0 w-[312px]">
        <div aria-hidden className="absolute border border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[12px]" />
        <div className={`bg-white content-stretch flex flex-col relative shrink-0 w-full ${isSimple ? "items-center" : "items-end rounded-[12px]"}`} data-name="Suggestion">
          {isActionOrSimple && (
            <>
              <div className={`relative rounded-[12px] shrink-0 w-full ${isSimple ? "" : "bg-white"}`} data-name="List item">
                <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
                  <div className={`content-stretch flex flex-col gap-[4px] items-end justify-center px-[12px] relative size-full ${isSimple ? "py-[8px]" : "py-[16px]"}`}>
                    {isAction && (
                      <div className="content-stretch flex gap-[4px] items-center justify-end max-w-[328px] relative shrink-0 w-full" data-name="Content">
                        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="-Building blocks/Content">
                          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                            <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                              عنوان آزمایشی
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-center relative shrink-0">
                          <div className="-scale-y-100 flex-none rotate-180">
                            <div className="content-stretch flex h-[24px] items-center justify-end py-[4px] relative" data-name="Icon">
                              <div className="flex flex-row items-center self-stretch">
                                <div className="flex h-full items-center justify-center relative shrink-0">
                                  <div className="-scale-y-100 flex-none h-full rotate-180">
                                    <div className="content-stretch flex h-full items-center relative" data-name="-Building blocks/Leading element">
                                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                                        <div className="absolute inset-[8.33%]" data-name="Union">
                                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                            <g id="Union">
                                              <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                                              <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                                            </g>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {isSimple && (
                      <div className="flex items-center justify-center max-w-[328px] relative shrink-0 w-full">
                        <div className="-scale-y-100 flex-none rotate-180 w-full">
                          <div className="content-stretch flex gap-[4px] items-center justify-end relative w-full" data-name="Content">
                            <div className="flex flex-row items-center self-stretch">
                              <div className="flex h-full items-center justify-center relative shrink-0">
                                <div className="-scale-y-100 flex-none h-full rotate-180">
                                  <div className="h-full relative" data-name="Icon">
                                    <div className="flex flex-col items-end size-full">
                                      <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                                        <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px relative" data-name="-Building blocks/Leading element">
                                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Search">
                                            <div className="absolute inset-[8.33%_7.23%_5.33%_8.33%]" data-name="Combined-Shape">
                                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5098 13.8145">
                                                <path clipRule="evenodd" d={svgPaths.p1534df00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Combined-Shape" />
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                              <div className="-scale-y-100 flex-none rotate-180 w-full">
                                <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] not-italic relative text-right w-full whitespace-nowrap" data-name="-Building blocks/Content">
                                  <div className="flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center min-w-full overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis w-[min-content]">
                                    <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                      عنوان آزمایشی
                                    </p>
                                  </div>
                                  <div className="flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center min-w-full overflow-hidden relative shrink-0 text-[#888] text-[10px] text-ellipsis w-[min-content]">
                                    <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
                                      توضیح آزمایشی
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <DividerHorizontal className="content-stretch flex flex-col items-center justify-center max-h-px min-h-px relative shrink-0 w-full" />
              <div className="relative rounded-[12px] shrink-0 w-full" data-name="List item">
                <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
                  <div className={`content-stretch flex flex-col gap-[4px] items-end justify-center px-[12px] relative size-full ${isSimple ? "py-[8px]" : "py-[16px]"}`}>
                    {isAction && (
                      <div className="content-stretch flex gap-[4px] items-center justify-end max-w-[328px] relative shrink-0 w-[304px]" data-name="Content">
                        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="-Building blocks/Content">
                          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                            <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                              عنوان آزمایشی
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-end justify-center relative shrink-0" data-name="Icon">
                          <div className="content-stretch flex h-[18px] items-center justify-end relative shrink-0" data-name="-Building blocks/Leading element">
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                              <div className="absolute inset-[8.33%]" data-name="Union">
                                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                  <g id="Union">
                                    <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                                    <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                                  </g>
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {isSimple && (
                      <div className="flex items-center justify-center max-w-[328px] relative shrink-0 w-full">
                        <div className="-scale-y-100 flex-none rotate-180 w-full">
                          <div className="content-stretch flex gap-[4px] items-center justify-end relative w-full" data-name="Content">
                            <div className="flex flex-row items-center self-stretch">
                              <div className="flex h-full items-center justify-center relative shrink-0">
                                <div className="-scale-y-100 flex-none h-full rotate-180">
                                  <div className="h-full relative" data-name="Icon">
                                    <div className="flex flex-col items-end size-full">
                                      <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                                        <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px relative" data-name="-Building blocks/Leading element">
                                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Search">
                                            <div className="absolute inset-[8.33%_7.23%_5.33%_8.33%]" data-name="Combined-Shape">
                                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5098 13.8145">
                                                <path clipRule="evenodd" d={svgPaths.p1534df00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Combined-Shape" />
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                              <div className="-scale-y-100 flex-none rotate-180 w-full">
                                <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] not-italic relative text-right w-full whitespace-nowrap" data-name="-Building blocks/Content">
                                  <div className="flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center min-w-full overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis w-[min-content]">
                                    <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                      عنوان آزمایشی
                                    </p>
                                  </div>
                                  <div className="flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center min-w-full overflow-hidden relative shrink-0 text-[#888] text-[10px] text-ellipsis w-[min-content]">
                                    <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
                                      توضیح آزمایشی
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <DividerHorizontal className={`content-stretch flex flex-col items-center justify-center max-h-px min-h-px relative shrink-0 ${isSimple ? "w-[272px]" : "w-full"}`} />
              <div className="relative rounded-[12px] shrink-0 w-full" data-name="List item">
                <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
                  <div className={`content-stretch flex flex-col gap-[4px] items-end justify-center px-[12px] relative size-full ${isSimple ? "py-[8px]" : "py-[16px]"}`}>
                    {isAction && (
                      <div className="content-stretch flex gap-[4px] items-center justify-end max-w-[328px] relative shrink-0 w-[304px]" data-name="Content">
                        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="-Building blocks/Content">
                          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                            <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                              عنوان آزمایشی
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-end justify-center relative shrink-0" data-name="Icon">
                          <div className="content-stretch flex h-[18px] items-center justify-end relative shrink-0" data-name="-Building blocks/Leading element">
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                              <div className="absolute inset-[8.33%]" data-name="Union">
                                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                  <g id="Union">
                                    <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                                    <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                                  </g>
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {isSimple && (
                      <div className="flex items-center justify-center max-w-[328px] relative shrink-0 w-full">
                        <div className="-scale-y-100 flex-none rotate-180 w-full">
                          <div className="content-stretch flex gap-[4px] items-center justify-end relative w-full" data-name="Content">
                            <div className="flex flex-row items-center self-stretch">
                              <div className="flex h-full items-center justify-center relative shrink-0">
                                <div className="-scale-y-100 flex-none h-full rotate-180">
                                  <div className="h-full relative" data-name="Icon">
                                    <div className="flex flex-col items-end size-full">
                                      <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                                        <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px relative" data-name="-Building blocks/Leading element">
                                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Search">
                                            <div className="absolute inset-[8.33%_7.23%_5.33%_8.33%]" data-name="Combined-Shape">
                                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5098 13.8145">
                                                <path clipRule="evenodd" d={svgPaths.p1534df00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Combined-Shape" />
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                              <div className="-scale-y-100 flex-none rotate-180 w-full">
                                <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] not-italic relative text-right w-full whitespace-nowrap" data-name="-Building blocks/Content">
                                  <div className="flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center min-w-full overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis w-[min-content]">
                                    <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                      عنوان آزمایشی
                                    </p>
                                  </div>
                                  <div className="flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center min-w-full overflow-hidden relative shrink-0 text-[#888] text-[10px] text-ellipsis w-[min-content]">
                                    <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
                                      توضیح آزمایشی
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
          {isAction && (
            <div className="bg-[#f6f6f6] h-[44px] relative rounded-[12px] shrink-0 w-full" data-name="List item">
              <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex flex-col items-end justify-center px-[12px] py-[16px] relative size-full">
                  <div className="bg-[#f6f6f6] content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full" data-name="Content">
                    <div className="content-stretch flex items-center justify-end relative shrink-0" data-name="Icon">
                      <div className="content-stretch flex items-center relative shrink-0" data-name="-Building blocks/Trailing element">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Check">
                          <div className="absolute inset-[26.79%_16.66%_26.79%_18.74%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3366 7.42648">
                              <path d={svgPaths.p1c972300} fill="var(--fill-0, #454545)" id="Vector" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="-Building blocks/Content">
                      <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                        <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                          عنوان آزمایشی
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[24px] items-center justify-end py-[4px] relative shrink-0" data-name="Icon">
                      <div className="flex flex-row items-center self-stretch">
                        <div className="content-stretch flex h-full items-center relative shrink-0" data-name="-Building blocks/Leading element">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                            <div className="absolute inset-[8.33%]" data-name="Union">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                <g id="Union">
                                  <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                                  <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {isDoubleSearch && (
            <>
              <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-full" data-name="Search bar">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-end min-w-px relative" data-name="<Text Field>">
                  <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
                        <div aria-hidden className="absolute border border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[12px]" />
                        <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                          <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                            <div className="flex items-center justify-center relative shrink-0">
                              <div className="-scale-y-100 flex-none rotate-180">
                                <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                                  <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline">
                                    <div className="absolute inset-[8.33%_7.23%_5.33%_8.33%]" data-name="Combined-Shape">
                                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5098 13.8145">
                                        <path clipRule="evenodd" d={svgPaths.p1534df00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Combined-Shape" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                              <div className="-scale-y-100 flex-none rotate-180 w-full">
                                <div className="relative w-full" data-name="Input Text">
                                  <div className="flex flex-row items-center justify-end size-full">
                                    <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                                      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#454545] text-[12px] text-ellipsis text-right whitespace-nowrap">
                                        <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                          متن پیشنهادی جستجو
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center justify-center relative shrink-0">
                              <div className="-scale-y-100 flex-none rotate-180">
                                <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                                  <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                                    <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                                      <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                                        <div className="relative size-full" data-name="Vector">
                                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                            <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0 w-full" data-name="List item">
                <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
                  <div className="content-stretch flex flex-col gap-[4px] items-end justify-center px-[12px] py-[16px] relative size-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end max-w-[328px] relative shrink-0 w-[304px]" data-name="Content">
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="-Building blocks/Content">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            عنوان آزمایشی
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-end justify-center relative shrink-0" data-name="Icon">
                        <div className="content-stretch flex h-[18px] items-center justify-end relative shrink-0" data-name="-Building blocks/Leading element">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                            <div className="absolute inset-[8.33%]" data-name="Union">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                <g id="Union">
                                  <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                                  <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <DividerHorizontal className="content-stretch flex flex-col items-center justify-center max-h-px min-h-px relative shrink-0 w-full" />
              <div className="relative rounded-[12px] shrink-0 w-full" data-name="List item">
                <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
                  <div className="content-stretch flex flex-col gap-[4px] items-end justify-center px-[12px] py-[16px] relative size-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end max-w-[328px] relative shrink-0 w-[304px]" data-name="Content">
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="-Building blocks/Content">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            عنوان آزمایشی
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-end justify-center relative shrink-0" data-name="Icon">
                        <div className="content-stretch flex h-[18px] items-center justify-end relative shrink-0" data-name="-Building blocks/Leading element">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                            <div className="absolute inset-[8.33%]" data-name="Union">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                <g id="Union">
                                  <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                                  <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#f6f6f6] h-[44px] relative rounded-[12px] shrink-0 w-full" data-name="List item">
                <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
                  <div className="content-stretch flex flex-col items-end justify-center px-[12px] py-[16px] relative size-full">
                    <div className="bg-[#f6f6f6] content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full" data-name="Content">
                      <div className="content-stretch flex items-center justify-end relative shrink-0" data-name="Icon">
                        <div className="content-stretch flex items-center relative shrink-0" data-name="-Building blocks/Trailing element">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Check">
                            <div className="absolute inset-[26.79%_16.66%_26.79%_18.74%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3366 7.42648">
                                <path d={svgPaths.p1c972300} fill="var(--fill-0, #454545)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="-Building blocks/Content">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            عنوان آزمایشی
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex h-[24px] items-center justify-end py-[4px] relative shrink-0" data-name="Icon">
                        <div className="flex flex-row items-center self-stretch">
                          <div className="content-stretch flex h-full items-center relative shrink-0" data-name="-Building blocks/Leading element">
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                              <div className="absolute inset-[8.33%]" data-name="Union">
                                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                  <g id="Union">
                                    <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                                    <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                                  </g>
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
          {isSimple && (
            <>
              <DividerHorizontal className="content-stretch flex flex-col items-center justify-center max-h-px min-h-px relative shrink-0 w-[272px]" />
              <div className="relative rounded-[12px] shrink-0 w-full" data-name="List item">
                <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
                  <div className="content-stretch flex flex-col gap-[4px] items-end justify-center px-[12px] py-[8px] relative size-full">
                    <div className="flex items-center justify-center max-w-[328px] relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="content-stretch flex gap-[4px] items-center justify-end relative w-full" data-name="Content">
                          <div className="flex flex-row items-center self-stretch">
                            <div className="flex h-full items-center justify-center relative shrink-0">
                              <div className="-scale-y-100 flex-none h-full rotate-180">
                                <div className="h-full relative" data-name="Icon">
                                  <div className="flex flex-col items-end size-full">
                                    <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                                      <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px relative" data-name="-Building blocks/Leading element">
                                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Search">
                                          <div className="absolute inset-[8.33%_7.23%_5.33%_8.33%]" data-name="Combined-Shape">
                                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5098 13.8145">
                                              <path clipRule="evenodd" d={svgPaths.p1534df00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Combined-Shape" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                            <div className="-scale-y-100 flex-none rotate-180 w-full">
                              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] not-italic relative text-right w-full whitespace-nowrap" data-name="-Building blocks/Content">
                                <div className="flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center min-w-full overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis w-[min-content]">
                                  <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                    عنوان آزمایشی
                                  </p>
                                </div>
                                <div className="flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center min-w-full overflow-hidden relative shrink-0 text-[#888] text-[10px] text-ellipsis w-[min-content]">
                                  <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
                                    توضیح آزمایشی
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}