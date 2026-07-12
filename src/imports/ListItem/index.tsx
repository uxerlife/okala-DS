import svgPaths from "./svg-97l8tbv45f";
type DividerVerticalProps = {
  className?: string;
  size?: "Small" | "Large";
  style?: "Solid" | "Dash";
};

function DividerVertical({ className, size = "Large", style = "Solid" }: DividerVerticalProps) {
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
type ListItemProps = {
  className?: string;
  leftElement?: boolean;
  rightElement?: boolean;
  state?: "Default" | "Hover" | "Pressed" | "Select" | "Disable" | "Active";
  type?: "Single" | "Double";
};

export default function ListItem({ className, leftElement = true, rightElement = true, state = "Default", type = "Single" }: ListItemProps) {
  const isActiveAndSingle = state === "Active" && type === "Single";
  const isDisableAndDouble = state === "Disable" && type === "Double";
  const isDisableAndSingle = state === "Disable" && type === "Single";
  const isDouble = type === "Double";
  const isDoubleAndIsDefaultOrActiveOrDisableOrHover = type === "Double" && ["Default", "Active", "Disable", "Hover"].includes(state);
  const isDoubleAndIsDefaultOrActiveOrHover = type === "Double" && ["Default", "Active", "Hover"].includes(state);
  const isHoverAndDouble = state === "Hover" && type === "Double";
  const isHoverAndSingle = state === "Hover" && type === "Single";
  const isPressedAndDouble = state === "Pressed" && type === "Double";
  const isPressedAndSingle = state === "Pressed" && type === "Single";
  const isSelectAndDouble = state === "Select" && type === "Double";
  const isSelectAndSingle = state === "Select" && type === "Single";
  const isSingleAndIsDefaultOrActiveOrHoverOrPressed = type === "Single" && ["Default", "Active", "Hover", "Pressed"].includes(state);
  return (
    <div className={className || `relative rounded-[12px] w-[328px] ${isSelectAndDouble ? "bg-white min-h-[48px]" : isPressedAndDouble ? "bg-[#f6f6f6] content-stretch flex flex-col items-end justify-center min-h-[48px] overflow-clip p-[12px]" : isSelectAndSingle ? "bg-white h-[44px]" : isPressedAndSingle ? "bg-[#f6f6f6] content-stretch flex flex-col h-[44px] items-end justify-center overflow-clip px-[12px] py-[4px]" : isHoverAndDouble ? "bg-[#f6f6f6] content-stretch cursor-pointer flex flex-col items-end justify-center min-h-[48px] overflow-clip p-[12px]" : isHoverAndSingle ? "bg-[#f6f6f6] content-stretch cursor-pointer flex flex-col h-[42px] items-end justify-center overflow-clip p-[12px]" : isDisableAndDouble ? "content-stretch flex flex-col gap-[4px] items-end justify-center min-h-[48px] overflow-clip p-[12px]" : state === "Active" && type === "Double" ? "bg-white content-stretch flex flex-col gap-[4px] items-end justify-center min-h-[48px] overflow-clip p-[12px]" : isActiveAndSingle ? "bg-white content-stretch flex flex-col gap-[4px] items-end justify-center overflow-clip p-[12px]" : "content-stretch flex flex-col gap-[4px] items-end justify-center overflow-clip p-[12px]"}`}>
      {(isDouble || isSelectAndSingle) && (
        <div className={`flex justify-center relative ${isSelectAndDouble ? "content-stretch flex-col items-end min-h-[inherit] overflow-clip p-[12px] rounded-[inherit] size-full" : isSelectAndSingle ? "content-stretch flex-col items-end overflow-clip p-[12px] rounded-[inherit] size-full" : type === "Double" && ["Disable", "Pressed"].includes(state) ? "items-center shrink-0 w-full" : "items-center max-w-[328px] shrink-0 w-full"}`}>
          {isDouble && (
            <div className={`w-full ${isSelectAndDouble ? "flex items-center justify-center relative shrink-0" : "-scale-y-100 flex-none rotate-180"}`}>
              {type === "Double" && ["Default", "Active", "Disable", "Hover", "Pressed"].includes(state) && (
                <div className={`content-stretch flex gap-[4px] justify-end relative w-full ${isPressedAndDouble ? "bg-[#f6f6f6] items-start" : isHoverAndDouble ? "bg-[#f6f6f6] items-center" : "items-center"}`} data-name="Content">
                  <div className={`flex items-center self-stretch ${isPressedAndDouble ? "justify-center relative shrink-0" : "flex-row"}`}>
                    <div className={`h-full ${isPressedAndDouble ? "-scale-y-100 flex-none rotate-180" : "flex items-center justify-center relative shrink-0"}`}>
                      {isDoubleAndIsDefaultOrActiveOrDisableOrHover && (
                        <div className="-scale-y-100 flex-none h-full rotate-180">
                          {isDoubleAndIsDefaultOrActiveOrHover && rightElement && (
                            <div className="h-full relative" data-name="Icon">
                              <div className="flex flex-col items-end size-full">
                                <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                                  <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px relative" data-name="-Building blocks/Leading element">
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
                          )}
                          {isDisableAndDouble && rightElement && (
                            <div className="h-full relative" data-name="Icon">
                              <div className="flex flex-col items-end size-full">
                                <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                                  <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px relative" data-name="-Building blocks/Leading element">
                                    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                                      <div className="absolute inset-[8.33%]" data-name="Union">
                                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                          <g id="Union">
                                            <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #B0B0B0)" />
                                            <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                                          </g>
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                      {isPressedAndDouble && rightElement && (
                        <div className="h-full relative" data-name="Icon">
                          <div className="flex flex-col items-end size-full">
                            <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                              <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px relative" data-name="-Building blocks/Leading element">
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
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="content-stretch flex flex-col gap-[4px] items-end justify-center relative w-full" data-name="-Building blocks/Content">
                        <div className={`[word-break:break-word] flex flex-col font-["Yekan_Bakh_FaNum:SemiBold",sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap ${isDisableAndDouble ? "text-[#b0b0b0]" : "text-[#454545]"}`}>
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            عنوان آزمایشی
                          </p>
                        </div>
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#888] text-[10px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                          <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
                            توضیح آزمایشی
                          </p>
                        </div>
                        <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full" data-name="List-Item">
                          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#888] text-[12px] text-ellipsis text-right whitespace-nowrap">
                            <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                              توضیح
                            </p>
                          </div>
                          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right whitespace-nowrap">
                            <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                              متن آزمایشی
                            </p>
                          </div>
                          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#888] text-[12px] text-ellipsis text-right w-[77px] whitespace-nowrap">
                            <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                              عنوان آزمایشی:
                            </p>
                          </div>
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                            <div className="absolute inset-[8.33%]" data-name="Union">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                <g id="Union">
                                  <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #888888)" />
                                  <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #888888)" fillRule="evenodd" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full" data-name="Actions">
                          <div className="content-stretch flex gap-[2px] items-center justify-center relative rounded-[999px] shrink-0" data-name="Button">
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                              <div className="absolute inset-[8.33%]" data-name="Union">
                                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                  <g id="Union">
                                    <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #F01436)" />
                                    <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                                  </g>
                                </svg>
                              </div>
                            </div>
                            <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f01436] text-[12px] text-right whitespace-nowrap">
                              <p className="leading-[18px]" dir="auto">
                                عنوان
                              </p>
                            </div>
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                              <div className="absolute inset-[8.33%]" data-name="Union">
                                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                  <g id="Union">
                                    <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #F01436)" />
                                    <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                                  </g>
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div className="flex h-[12px] items-center justify-center max-h-px min-h-px relative shrink-0 w-px">
                            <div className="flex-none rotate-90">
                              <DividerVertical className="content-stretch flex flex-col h-px items-center justify-center relative w-[12px]" size="Small" />
                            </div>
                          </div>
                          <div className="content-stretch flex gap-[2px] items-center justify-center relative rounded-[999px] shrink-0" data-name="Button">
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
                            <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[12px] text-right whitespace-nowrap">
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
                      </div>
                    </div>
                  </div>
                  <div className={`flex items-center self-stretch ${isPressedAndDouble ? "justify-center relative shrink-0" : "flex-row"}`}>
                    <div className={`h-full ${isPressedAndDouble ? "-scale-y-100 flex-none rotate-180" : "flex items-center justify-center relative shrink-0"}`}>
                      {isDoubleAndIsDefaultOrActiveOrDisableOrHover && (
                        <div className="-scale-y-100 flex-none h-full rotate-180">
                          {isDoubleAndIsDefaultOrActiveOrHover && leftElement && (
                            <div className="h-full relative" data-name="Icon">
                              <div className="flex flex-col items-end size-full">
                                <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                                  <div className="content-stretch flex h-[76px] items-start relative shrink-0" data-name="-Building blocks/Trailing element">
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
                          )}
                          {isDisableAndDouble && leftElement && (
                            <div className="h-full relative" data-name="Icon">
                              <div className="flex flex-col items-end size-full">
                                <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                                  <div className="content-stretch flex h-[76px] items-start relative shrink-0" data-name="-Building blocks/Trailing element">
                                    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                                      <div className="absolute inset-[8.33%]" data-name="Union">
                                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                          <g id="Union">
                                            <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #B0B0B0)" />
                                            <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                                          </g>
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                      {isPressedAndDouble && leftElement && (
                        <div className="h-full relative" data-name="Icon">
                          <div className="flex flex-col items-end size-full">
                            <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                              <div className="content-stretch flex h-[76px] items-start relative shrink-0" data-name="-Building blocks/Trailing element">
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
                      )}
                    </div>
                  </div>
                </div>
              )}
              {isSelectAndDouble && (
                <div className="-scale-y-100 flex-none rotate-180 w-full">
                  <div className="content-stretch flex gap-[4px] items-start justify-end relative w-full" data-name="Content">
                    <div className="flex items-center justify-center relative self-stretch shrink-0">
                      <div className="-scale-y-100 flex-none h-full rotate-180">
                        {rightElement && (
                          <div className="h-full relative" data-name="Icon">
                            <div className="flex flex-col items-end size-full">
                              <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                                <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px relative" data-name="-Building blocks/Leading element">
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
                        )}
                      </div>
                    </div>
                    <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="content-stretch flex flex-col gap-[4px] items-end justify-center relative w-full" data-name="-Building blocks/Content">
                          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                            <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                              عنوان آزمایشی
                            </p>
                          </div>
                          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#888] text-[10px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                            <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
                              توضیح آزمایشی
                            </p>
                          </div>
                          <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full" data-name="List-Item">
                            <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#888] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                توضیح
                              </p>
                            </div>
                            <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                متن آزمایشی
                              </p>
                            </div>
                            <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#888] text-[12px] text-ellipsis text-right w-[77px] whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                عنوان آزمایشی:
                              </p>
                            </div>
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                              <div className="absolute inset-[8.33%]" data-name="Union">
                                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                  <g id="Union">
                                    <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #888888)" />
                                    <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #888888)" fillRule="evenodd" />
                                  </g>
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full" data-name="Actions">
                            <div className="content-stretch flex gap-[2px] items-center justify-center relative rounded-[999px] shrink-0" data-name="Button">
                              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                                <div className="absolute inset-[8.33%]" data-name="Union">
                                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                    <g id="Union">
                                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #F01436)" />
                                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                                    </g>
                                  </svg>
                                </div>
                              </div>
                              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f01436] text-[12px] text-right whitespace-nowrap">
                                <p className="leading-[18px]" dir="auto">
                                  عنوان
                                </p>
                              </div>
                              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outline">
                                <div className="absolute inset-[8.33%]" data-name="Union">
                                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                    <g id="Union">
                                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #F01436)" />
                                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                                    </g>
                                  </svg>
                                </div>
                              </div>
                            </div>
                            <div className="flex h-[12px] items-center justify-center max-h-px min-h-px relative shrink-0 w-px">
                              <div className="flex-none rotate-90">
                                <DividerVertical className="content-stretch flex flex-col h-px items-center justify-center relative w-[12px]" size="Small" />
                              </div>
                            </div>
                            <div className="content-stretch flex gap-[2px] items-center justify-center relative rounded-[999px] shrink-0" data-name="Button">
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
                              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[12px] text-right whitespace-nowrap">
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
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-center relative self-stretch shrink-0">
                      <div className="-scale-y-100 flex-none h-full rotate-180">
                        {leftElement && (
                          <div className="h-full relative" data-name="Icon">
                            <div className="flex flex-col items-end size-full">
                              <div className="content-stretch flex flex-col items-end pb-[4px] relative size-full">
                                <div className="content-stretch flex h-[76px] items-start justify-end relative shrink-0" data-name="-Building blocks/Leading element">
                                  <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Check">
                                    <div className="absolute inset-[26.79%_16.66%_26.79%_18.74%]" data-name="Vector">
                                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3366 7.42648">
                                        <path d={svgPaths.p1c972300} fill="var(--fill-0, #454545)" id="Vector" />
                                      </svg>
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
              )}
            </div>
          )}
          {isSelectAndSingle && (
            <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full" data-name="Content">
              {leftElement && (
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
              )}
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="-Building blocks/Content">
                <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                  <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                    عنوان آزمایشی
                  </p>
                </div>
              </div>
              {rightElement && (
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
              )}
            </div>
          )}
        </div>
      )}
      {type === "Single" && ["Default", "Active", "Disable", "Hover", "Pressed"].includes(state) && (
        <div className={`content-stretch flex gap-[4px] items-center justify-end relative shrink-0 ${isPressedAndSingle ? "bg-[#f6f6f6] w-full" : isDisableAndSingle ? "w-full" : isActiveAndSingle ? "max-w-[328px] w-full" : "max-w-[328px] w-[304px]"}`} data-name="Content">
          {isSingleAndIsDefaultOrActiveOrHoverOrPressed && leftElement && (
            <div className="content-stretch flex items-center justify-end relative shrink-0" data-name="Icon">
              <div className="content-stretch flex items-center relative shrink-0" data-name="-Building blocks/Trailing element">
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
          )}
          {isSingleAndIsDefaultOrActiveOrHoverOrPressed && (
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="-Building blocks/Content">
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                  عنوان آزمایشی
                </p>
              </div>
            </div>
          )}
          {state === "Default" && type === "Single" && rightElement && (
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
          )}
          {isActiveAndSingle && (
            <div className="flex items-center justify-center relative shrink-0">
              <div className="-scale-y-100 flex-none rotate-180">
                {rightElement && (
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
                )}
              </div>
            </div>
          )}
          {isDisableAndSingle && leftElement && (
            <div className="content-stretch flex items-center justify-end relative shrink-0" data-name="Icon">
              <div className="content-stretch flex items-center relative shrink-0" data-name="-Building blocks/Trailing element">
                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                  <div className="absolute inset-[8.33%]" data-name="Union">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                      <g id="Union">
                        <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #B0B0B0)" />
                        <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          )}
          {isDisableAndSingle && (
            <>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="-Building blocks/Content">
                <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#b0b0b0] text-[12px] text-ellipsis text-right w-[min-content] whitespace-nowrap">
                  <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                    عنوان آزمایشی
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-center relative shrink-0">
                <div className="-scale-y-100 flex-none rotate-180">
                  {rightElement && (
                    <div className="content-stretch flex h-[24px] items-center justify-end py-[4px] relative" data-name="Icon">
                      <div className="flex flex-row items-center self-stretch">
                        <div className="flex h-full items-center justify-center relative shrink-0">
                          <div className="-scale-y-100 flex-none h-full rotate-180">
                            <div className="content-stretch flex h-full items-center relative" data-name="-Building blocks/Leading element">
                              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
                                <div className="absolute inset-[8.33%]" data-name="Union">
                                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                                    <g id="Union">
                                      <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #B0B0B0)" />
                                      <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                                    </g>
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
            </>
          )}
          {isHoverAndSingle && rightElement && (
            <div className="content-stretch flex h-[16px] items-center justify-end relative shrink-0" data-name="Icon">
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
          )}
          {isPressedAndSingle && rightElement && (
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
          )}
        </div>
      )}
      {state === "Select" && <div aria-hidden className="absolute border border-[#6d6d6d] border-solid inset-0 pointer-events-none rounded-[12px]" />}
    </div>
  );
}