import svgPaths from "./svg-4nv4arh1em";
type BuildingBlocksChipsProps = {
  className?: string;
  leftIcon?: boolean;
  leftIcon1?: React.ReactNode | null;
  rightIcon?: boolean;
  rightIcon1?: React.ReactNode | null;
  size?: "Large" | "Small" | "Medium";
  state?: "Light" | "Default" | "Disable";
  text?: string;
};

export default function BuildingBlocksChips({ className, leftIcon = true, leftIcon1 = null, rightIcon = true, rightIcon1 = null, size = "Small", state = "Light", text = "متن آزمایشی" }: BuildingBlocksChipsProps) {
  const isDefaultOrLight = ["Default", "Light"].includes(state);
  const isDisable = state === "Disable";
  const isDisableAndLarge = state === "Disable" && size === "Large";
  const isDisableAndMedium = state === "Disable" && size === "Medium";
  const isDisableAndSmall = state === "Disable" && size === "Small";
  const isLargeAndIsDefaultOrLight = size === "Large" && ["Default", "Light"].includes(state);
  const isMediumAndIsDefaultOrLight = size === "Medium" && ["Default", "Light"].includes(state);
  const isSmallAndIsDefaultOrLight = size === "Small" && ["Default", "Light"].includes(state);
  return (
    <div className={className || `content-stretch flex gap-[2px] items-center justify-center py-[4px] relative rounded-[999px] ${isDisableAndLarge ? "bg-[#e7e7e7] min-h-[32px] px-[12px]" : isDisableAndMedium ? "bg-[#e7e7e7] h-[28px] min-h-[24px] px-[8px]" : isDisableAndSmall ? "bg-[#e7e7e7] min-h-[24px] px-[8px]" : state === "Light" && size === "Large" ? "bg-white min-h-[32px] px-[12px]" : state === "Light" && size === "Medium" ? "bg-white h-[28px] min-h-[24px] px-[8px]" : state === "Light" && size === "Small" ? "bg-white min-h-[24px] px-[8px]" : state === "Default" && size === "Large" ? "min-h-[32px] px-[12px]" : state === "Default" && size === "Medium" ? "h-[28px] min-h-[24px] px-[8px]" : "min-h-[24px] px-[8px]"}`}>
      <div aria-hidden={isDefaultOrLight ? true : undefined} className={isDisable ? "flex items-center justify-center relative shrink-0" : state === "Light" ? "absolute border border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[999px]" : "absolute border border-[#6d6d6d] border-solid inset-0 pointer-events-none rounded-[999px]"}>
        {isDisable && (
          <div className="-scale-y-100 flex-none rotate-180">
            {rightIcon &&
              (rightIcon1 || (
                <div className="overflow-clip relative size-[16px]" data-name="Blank">
                  <div className="absolute inset-[8.33%]" data-name="Union">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                      <g id="Union">
                        <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #B0B0B0)" />
                        <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                      </g>
                    </svg>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
      {isDefaultOrLight && (
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {rightIcon &&
              (rightIcon1 || (
                <div className="overflow-clip relative size-[16px]" data-name="Blank">
                  <div className="absolute inset-[8.33%]" data-name="Union">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                      <g id="Union">
                        <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                        <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                      </g>
                    </svg>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
      {isSmallAndIsDefaultOrLight && (
        <>
          <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#454545] text-[10px] text-right whitespace-nowrap" dir="auto">
            {text}
          </p>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              {leftIcon &&
                (leftIcon1 || (
                  <div className="overflow-clip relative size-[16px]" data-name="Blank">
                    <div className="absolute inset-[8.33%]" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                        <g id="Union">
                          <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                          <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                        </g>
                      </svg>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </>
      )}
      {isMediumAndIsDefaultOrLight && (
        <>
          <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#454545] text-[11px] text-right whitespace-nowrap" dir="auto">
            {text}
          </p>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              {leftIcon &&
                (leftIcon1 || (
                  <div className="overflow-clip relative size-[16px]" data-name="Blank">
                    <div className="absolute inset-[8.33%]" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                        <g id="Union">
                          <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                          <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                        </g>
                      </svg>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </>
      )}
      {isLargeAndIsDefaultOrLight && (
        <>
          <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#454545] text-[12px] text-right whitespace-nowrap" dir="auto">
            {text}
          </p>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              {leftIcon &&
                (leftIcon1 || (
                  <div className="overflow-clip relative size-[16px]" data-name="Blank">
                    <div className="absolute inset-[8.33%]" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                        <g id="Union">
                          <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #454545)" />
                          <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                        </g>
                      </svg>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </>
      )}
      {isDisableAndSmall && (
        <>
          <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#b0b0b0] text-[10px] text-right whitespace-nowrap" dir="auto">
            {text}
          </p>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              {leftIcon &&
                (leftIcon1 || (
                  <div className="overflow-clip relative size-[16px]" data-name="Blank">
                    <div className="absolute inset-[8.33%]" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                        <g id="Union">
                          <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #B0B0B0)" />
                          <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                        </g>
                      </svg>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </>
      )}
      {isDisableAndMedium && (
        <>
          <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#b0b0b0] text-[11px] text-right whitespace-nowrap" dir="auto">
            {text}
          </p>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              {leftIcon &&
                (leftIcon1 || (
                  <div className="overflow-clip relative size-[16px]" data-name="Blank">
                    <div className="absolute inset-[8.33%]" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                        <g id="Union">
                          <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #B0B0B0)" />
                          <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                        </g>
                      </svg>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </>
      )}
      {isDisableAndLarge && (
        <>
          <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#b0b0b0] text-[12px] text-right whitespace-nowrap" dir="auto">
            {text}
          </p>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              {leftIcon &&
                (leftIcon1 || (
                  <div className="overflow-clip relative size-[16px]" data-name="Blank">
                    <div className="absolute inset-[8.33%]" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                        <g id="Union">
                          <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #B0B0B0)" />
                          <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                        </g>
                      </svg>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}