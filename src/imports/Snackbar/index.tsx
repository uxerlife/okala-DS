import svgPaths from "./svg-j08peoeg19";
type SnackbarProps = {
  className?: string;
  butten?: boolean;
  close?: boolean;
  icon?: boolean;
  style?: "Default" | "Light" | "Secondary" | "Black" | "Gray";
  subtitle?: boolean;
  title?: boolean;
};

export default function Snackbar({ className, butten = true, close = true, icon = true, style = "Default", subtitle = true, title = true }: SnackbarProps) {
  const isDefaultOrLight = ["Default", "Light"].includes(style);
  const isSecondaryOrBlackOrGray = ["Secondary", "Black", "Gray"].includes(style);
  return (
    <div className={className || `content-stretch flex gap-[4px] items-center justify-end min-w-[360px] p-[12px] relative w-[360px] ${style === "Gray" ? "bg-[#454545]" : style === "Black" ? "bg-[#111]" : style === "Secondary" ? "bg-[#02a0a4]" : style === "Light" ? "bg-[#f6f6f6]" : "bg-white"}`}>
      {isSecondaryOrBlackOrGray && butten && (
        <div className="bg-[rgba(231,231,231,0.5)] content-stretch flex gap-[2px] h-[24px] items-center justify-center max-h-[24px] min-h-[24px] min-w-[56px] px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-name="Button">
          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[12px] text-right whitespace-nowrap">
            <p className="leading-[18px]" dir="auto">
              عنوان
            </p>
          </div>
        </div>
      )}
      {isSecondaryOrBlackOrGray && (
        <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] gap-[4px] items-end justify-center leading-[0] min-h-[20px] min-w-px not-italic relative text-right text-white whitespace-nowrap" data-name="Content">
          {title && (
            <div className="flex flex-col justify-center min-w-full overflow-hidden relative shrink-0 text-[15px] text-ellipsis w-[min-content]">
              <p className="leading-[24px] overflow-hidden text-ellipsis" dir="auto">
                عنوان
              </p>
            </div>
          )}
          {subtitle && (
            <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[12px] text-ellipsis w-[226px]">
              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                توضیح
              </p>
            </div>
          )}
        </div>
      )}
      <div aria-hidden={isDefaultOrLight ? true : undefined} className={isSecondaryOrBlackOrGray ? "flex flex-row items-center self-stretch" : "absolute border-[#e7e7e7] border-solid border-t inset-0 pointer-events-none"}>
        {isSecondaryOrBlackOrGray && icon && (
          <div className="h-full relative shrink-0" data-name="-Building blocks/Snackbar">
            <div className="flex flex-row justify-end size-full">
              <div className="content-stretch flex items-start justify-end pt-[4px] relative size-full">
                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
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
            </div>
          </div>
        )}
      </div>
      {isSecondaryOrBlackOrGray && (
        <div className="flex flex-row items-center self-stretch">
          {close && (
            <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Icon">
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close remove 1">
                <div className="absolute inset-[29.17%]" data-name="Vector">
                  <div className="absolute inset-[-9%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.86667 7.86667">
                      <path d="M0.6 0.6L7.26667 7.26667" id="Vector" stroke="var(--stroke-0, #F6F6F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                    </svg>
                  </div>
                </div>
                <div className="absolute inset-[29.17%]" data-name="Vector">
                  <div className="absolute inset-[-9%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.86667 7.86667">
                      <path d="M7.26667 0.6L0.6 7.26667" id="Vector" stroke="var(--stroke-0, #F6F6F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {isDefaultOrLight && butten && (
        <div className="bg-[#454545] content-stretch flex gap-[2px] items-center justify-center max-h-[24px] min-h-[24px] min-w-[56px] px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-name="Button">
          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-right text-white whitespace-nowrap">
            <p className="leading-[18px]" dir="auto">
              عنوان
            </p>
          </div>
        </div>
      )}
      {isDefaultOrLight && (
        <>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] gap-[4px] items-end justify-center leading-[0] min-h-[20px] min-w-px not-italic relative text-right whitespace-nowrap" data-name="Content">
            {title && (
              <div className="flex flex-col justify-center min-w-full overflow-hidden relative shrink-0 text-[#111] text-[15px] text-ellipsis w-[min-content]">
                <p className="leading-[24px] overflow-hidden text-ellipsis" dir="auto">
                  عنوان
                </p>
              </div>
            )}
            {subtitle && (
              <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis w-[226px]">
                <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                  توضیح
                </p>
              </div>
            )}
          </div>
          <div className="flex flex-row items-center self-stretch">
            {icon && (
              <div className="h-full relative shrink-0" data-name="-Building blocks/Snackbar">
                <div className="flex flex-row justify-end size-full">
                  <div className="content-stretch flex items-start justify-end pt-[4px] relative size-full">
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
          <div className="flex flex-row items-center self-stretch">
            {close && (
              <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Icon">
                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close remove 1">
                  <div className="absolute inset-[29.17%]" data-name="Vector">
                    <div className="absolute inset-[-9%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.86667 7.86667">
                        <path d="M0.6 0.6L7.26667 7.26667" id="Vector" stroke="var(--stroke-0, #4F4F4F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[29.17%]" data-name="Vector">
                    <div className="absolute inset-[-9%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.86667 7.86667">
                        <path d="M7.26667 0.6L0.6 7.26667" id="Vector" stroke="var(--stroke-0, #4F4F4F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}