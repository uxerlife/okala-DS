import svgPaths from "./svg-41bjf3mkpc";
type ToastNotifProps = {
  className?: string;
  action?: boolean;
  state?: "Error" | "Warning" | "Info" | "Success";
  text?: "two line" | "One line";
};

export default function ToastNotif({ className, action = true, state = "Error", text = "two line" }: ToastNotifProps) {
  const isOneLine = text === "One line";
  const isOneLineAndError = text === "One line" && state === "Error";
  const isOneLineAndIsWarningOrInfoOrSuccess = text === "One line" && ["Warning", "Info", "Success"].includes(state);
  const isTwoLineAndError = text === "two line" && state === "Error";
  const isTwoLineAndIsWarningOrInfoOrSuccess = text === "two line" && ["Warning", "Info", "Success"].includes(state);
  return (
    <div className={className || `bg-[#111] content-stretch flex flex-col items-end min-h-[32px] p-[8px] relative rounded-[12px] w-[328px] ${isOneLine ? "drop-shadow-[0px_2px_4px_rgba(93,93,93,0.08),0px_2px_2px_rgba(93,93,93,0.04)]" : "overflow-clip shadow-[0px_2px_8px_-4px_rgba(93,93,93,0.08),0px_2px_4px_0px_rgba(93,93,93,0.04)]"}`}>
      <div className={`content-stretch flex justify-end relative shrink-0 w-full ${isOneLine ? "h-[24px] items-center" : isTwoLineAndIsWarningOrInfoOrSuccess ? "gap-[4px] h-[32px] items-center" : "gap-[4px] h-[32px] items-start"}`} data-name="Main">
        {(["Warning", "Info", "Success"].includes(state) || isOneLineAndError) && (
          <div className="flex flex-row items-center self-stretch">
            {isOneLine && action && (
              <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0 w-[24px]" data-name="Action">
                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close">
                  <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                    <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                      <div className="relative size-full" data-name="Vector">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                          <path d={svgPaths.p1bbab800} fill="var(--fill-0, white)" id="Vector" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {isTwoLineAndIsWarningOrInfoOrSuccess && action && (
              <div className="content-stretch flex flex-col h-full items-center relative shrink-0 w-[24px]" data-name="Action">
                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close">
                  <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                    <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                      <div className="relative size-full" data-name="Vector">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                          <path d={svgPaths.p1bbab800} fill="var(--fill-0, white)" id="Vector" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        {isOneLine && (
          <>
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] h-full justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[11px] text-ellipsis text-right text-white whitespace-nowrap">
              <p className="leading-[16px] overflow-hidden text-ellipsis" dir="auto">
                لورم ایپسوم متن ساختگی است.
              </p>
            </div>
            <div className="flex flex-row items-center self-stretch">
              <div className="h-full relative rounded-[100px] shrink-0" data-name="Icon">
                <div className={`flex flex-row justify-center overflow-clip rounded-[inherit] size-full ${isOneLineAndIsWarningOrInfoOrSuccess ? "" : "items-center"}`}>
                  <div className={`content-stretch flex justify-center p-[4px] relative size-full ${isOneLineAndIsWarningOrInfoOrSuccess ? "items-start" : "items-center"}`}>
                    {isOneLineAndError && (
                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close">
                        <div className="absolute inset-[10%]" data-name="Union">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8001 12.8001">
                            <g id="Union">
                              <path d={svgPaths.pa436e80} fill="var(--fill-0, #CA0B29)" />
                              <path clipRule="evenodd" d={svgPaths.p23d1f780} fill="var(--fill-0, #CA0B29)" fillRule="evenodd" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    )}
                    {text === "One line" && state === "Warning" && (
                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Warning">
                        <div className="absolute inset-[10.83%_9.04%_11.17%_8.96%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.1195 12.48">
                            <g id="Vector">
                              <path d={svgPaths.p3c6f8400} fill="var(--fill-0, #F7690A)" />
                              <path d={svgPaths.p332bb260} fill="var(--fill-0, #F7690A)" />
                              <path clipRule="evenodd" d={svgPaths.p3f393f00} fill="var(--fill-0, #F7690A)" fillRule="evenodd" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    )}
                    {text === "One line" && state === "Info" && (
                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Info">
                        <div className="absolute inset-[10.42%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.6667 12.6667">
                            <g id="Vector">
                              <path clipRule="evenodd" d={svgPaths.p3ce25a00} fill="var(--fill-0, #284EFE)" fillRule="evenodd" />
                              <path clipRule="evenodd" d={svgPaths.p22ea5400} fill="var(--fill-0, #284EFE)" fillRule="evenodd" />
                              <path clipRule="evenodd" d={svgPaths.p2401aa00} fill="var(--fill-0, #284EFE)" fillRule="evenodd" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    )}
                    {text === "One line" && state === "Success" && (
                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Check">
                        <div className="absolute inset-[10%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8 12.8">
                            <g id="Vector">
                              <path clipRule="evenodd" d={svgPaths.p31789c00} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                              <path clipRule="evenodd" d={svgPaths.p21e53380} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {isTwoLineAndIsWarningOrInfoOrSuccess && (
          <>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Yekan_Bakh_FaNum:Regular',sans-serif] h-full leading-[16px] min-w-px not-italic overflow-hidden relative text-[11px] text-ellipsis text-right text-white" dir="auto">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است.
            </p>
            <div className="flex flex-row items-center self-stretch">
              <div className="h-full relative rounded-[100px] shrink-0" data-name="Icon">
                <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                  <div className="content-stretch flex items-start justify-center pb-[4px] px-[4px] relative size-full">
                    {text === "two line" && state === "Warning" && (
                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Warning">
                        <div className="absolute inset-[10.83%_9.04%_11.17%_8.96%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.1195 12.48">
                            <g id="Vector">
                              <path d={svgPaths.p3c6f8400} fill="var(--fill-0, #F7690A)" />
                              <path d={svgPaths.p332bb260} fill="var(--fill-0, #F7690A)" />
                              <path clipRule="evenodd" d={svgPaths.p3f393f00} fill="var(--fill-0, #F7690A)" fillRule="evenodd" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    )}
                    {text === "two line" && state === "Info" && (
                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Info">
                        <div className="absolute inset-[10.42%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.6667 12.6667">
                            <g id="Vector">
                              <path clipRule="evenodd" d={svgPaths.p3ce25a00} fill="var(--fill-0, #284EFE)" fillRule="evenodd" />
                              <path clipRule="evenodd" d={svgPaths.p22ea5400} fill="var(--fill-0, #284EFE)" fillRule="evenodd" />
                              <path clipRule="evenodd" d={svgPaths.p2401aa00} fill="var(--fill-0, #284EFE)" fillRule="evenodd" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    )}
                    {text === "two line" && state === "Success" && (
                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Check">
                        <div className="absolute inset-[10%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8 12.8">
                            <g id="Vector">
                              <path clipRule="evenodd" d={svgPaths.p31789c00} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                              <path clipRule="evenodd" d={svgPaths.p21e53380} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {isTwoLineAndError && action && (
          <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0 w-[24px]" data-name="Action">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close">
              <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                  <div className="relative size-full" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                      <path d={svgPaths.p1bbab800} fill="var(--fill-0, white)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {isTwoLineAndError && (
          <>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Yekan_Bakh_FaNum:Regular',sans-serif] leading-[16px] min-w-px not-italic overflow-hidden relative self-stretch text-[11px] text-ellipsis text-right text-white" dir="auto">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است.
            </p>
            <div className="relative rounded-[100px] self-stretch shrink-0" data-name="Icon">
              <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-start justify-center pb-[4px] px-[4px] relative size-full">
                  <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close">
                    <div className="absolute inset-[10%]" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8001 12.8001">
                        <g id="Union">
                          <path d={svgPaths.pa436e80} fill="var(--fill-0, #CA0B29)" />
                          <path clipRule="evenodd" d={svgPaths.p23d1f780} fill="var(--fill-0, #CA0B29)" fillRule="evenodd" />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}