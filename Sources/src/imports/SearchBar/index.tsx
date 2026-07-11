import svgPaths from "./svg-770kbu3dvr";
type SearchBarProps = {
  className?: string;
  state?: "Default" | "Focus" | "Filled" | "On white BG" | "Selected sction";
  type?: "Default" | "Action";
};

export default function SearchBar({ className, state = "Default", type = "Default" }: SearchBarProps) {
  const isActionAndDefault = type === "Action" && state === "Default";
  const isActionAndFocus = type === "Action" && state === "Focus";
  const isActionAndIsFilledOrFocus = type === "Action" && ["Filled", "Focus"].includes(state);
  const isActionAndIsFilledOrSelectedSctionOrFocus = type === "Action" && ["Filled", "Selected sction", "Focus"].includes(state);
  const isActionAndSelectedSction = type === "Action" && state === "Selected sction";
  const isDefaultAndFocus = type === "Default" && state === "Focus";
  const isDefaultAndIsFocusOrFilled = type === "Default" && ["Focus", "Filled"].includes(state);
  const isDefaultAndOnWhiteBg = type === "Default" && state === "On white BG";
  const isFilled = state === "Filled";
  const isFocus = state === "Focus";
  return (
    <div className={className || `content-stretch flex relative w-[328px] ${isDefaultAndFocus ? "h-[40px] items-center justify-between" : isActionAndFocus ? "h-[40px] items-center justify-between px-[50px] py-[12px]" : isActionAndSelectedSction ? "flex-col items-end" : "flex-col items-start"}`}>
      <div className={`content-stretch flex flex-col gap-[8px] items-end ${isDefaultAndFocus ? "flex-[1_0_0] min-w-px relative" : isActionAndFocus ? "absolute left-0 top-0 w-[328px]" : "relative shrink-0 w-full"}`} data-name="<Text Field>">
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden={isDefaultAndOnWhiteBg || isFilled || isActionAndSelectedSction || isFocus ? true : undefined} className={isFilled || isActionAndSelectedSction || isFocus ? "absolute border border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[12px]" : isDefaultAndOnWhiteBg ? "absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[12px]" : "flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full"}>
                {state === "Default" && (
                  <div className={`content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] min-h-[inherit] py-[4px] relative size-full ${isActionAndDefault ? "pl-[8px] pr-[4px]" : "px-[8px]"}`}>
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
                              <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-ellipsis text-right whitespace-nowrap">
                                <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                  متن پیشنهادی جستجو
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {isActionAndDefault && (
                      <div className="content-stretch flex items-center relative shrink-0">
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
                          <div className="flex h-[24px] items-center justify-center relative shrink-0 w-0">
                            <div className="-scale-y-100 flex-none rotate-90">
                              <div className="h-0 relative w-[24px]" data-name="Divider">
                                <div className="absolute inset-[-1px_0_0_0]">
                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 1">
                                    <line id="Divider" stroke="var(--stroke-0, #F6F6F6)" x2="24" y1="0.5" y2="0.5" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white h-[32px] relative rounded-[8px] shrink-0 w-[72px]" data-name="Action">
                          <div className="absolute flex items-center justify-center left-[12px] top-[7px]">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="content-stretch flex gap-[2px] items-center justify-center relative rounded-[999px]" data-name="Button">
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
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              {(isDefaultAndOnWhiteBg || isFilled || isActionAndSelectedSction || isFocus) && (
                <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                  <div className={`content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] min-h-[inherit] py-[4px] relative size-full ${isActionAndIsFilledOrSelectedSctionOrFocus ? "pl-[8px] pr-[4px]" : "px-[8px]"}`}>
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
                              <div className={`[word-break:break-word] flex flex-[1_0_0] flex-col font-["Yekan_Bakh_FaNum:Regular",sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[12px] text-ellipsis text-right whitespace-nowrap ${isDefaultAndIsFocusOrFilled ? "text-[#454545]" : isActionAndIsFilledOrSelectedSctionOrFocus ? "text-[#111]" : "text-[#b0b0b0]"}`}>
                                <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                  {isFocus ? "مت" : isDefaultAndOnWhiteBg || isFilled || isActionAndSelectedSction ? "متن پیشنهادی جستجو" : ""}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {["Filled", "Focus"].includes(state) && (
                      <div className={`flex items-center relative shrink-0 ${isDefaultAndIsFocusOrFilled ? "justify-center" : "content-stretch"}`}>
                        {isActionAndIsFilledOrFocus && (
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
                              <div className="flex h-[24px] items-center justify-center relative shrink-0 w-0">
                                <div className="-scale-y-100 flex-none rotate-90">
                                  <div className="h-0 relative w-[24px]" data-name="Divider">
                                    <div className="absolute inset-[-1px_0_0_0]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 1">
                                        <line id="Divider" stroke="var(--stroke-0, #F6F6F6)" x2="24" y1="0.5" y2="0.5" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="bg-white h-[32px] relative rounded-[8px] shrink-0 w-[72px]" data-name="Action">
                              <div className="absolute flex items-center justify-center left-[12px] top-[7px]">
                                <div className="-scale-y-100 flex-none rotate-180">
                                  <div className="content-stretch flex gap-[2px] items-center justify-center relative rounded-[999px]" data-name="Button">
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
                                  </div>
                                </div>
                              </div>
                            </div>
                          </>
                        )}
                        {isDefaultAndIsFocusOrFilled && (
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
                        )}
                      </div>
                    )}
                    {isActionAndSelectedSction && (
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
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {isFocus && (
        <div className="absolute content-stretch flex items-center justify-center left-[276px] top-[12px] w-px" data-name="Pointer">
          <div className="bg-black h-[16px] relative shrink-0 w-[0.6px]" data-name="Pointer" />
        </div>
      )}
    </div>
  );
}