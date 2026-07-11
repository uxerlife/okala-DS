import svgPaths from "./svg-2vfl79rr7h";
type LabelProps = {
  className?: string;
  color?: "Primary" | "Secondary" | "Success" | "Warning" | "Error" | "Info" | "Purple" | "Yellow" | "Gray" | "Pink" | "Cyan" | "Grass" | "Normal" | "Disable";
  icon?: boolean;
  icon1?: React.ReactNode | null;
  text?: string;
};

export default function Label({ className, color = "Primary", icon = true, icon1 = null, text = "متن آزمایشی" }: LabelProps) {
  const isCyan = color === "Cyan";
  const isDisable = color === "Disable";
  const isError = color === "Error";
  const isGrass = color === "Grass";
  const isGray = color === "Gray";
  const isInfo = color === "Info";
  const isNormal = color === "Normal";
  const isPink = color === "Pink";
  const isPrimary = color === "Primary";
  const isPurple = color === "Purple";
  const isSecondary = color === "Secondary";
  const isSuccess = color === "Success";
  const isWarning = color === "Warning";
  const isYellow = color === "Yellow";
  return (
    <div className={className || `content-stretch flex gap-[2px] items-center justify-center min-h-[24px] px-[8px] py-[4px] relative rounded-[999px] ${isGrass ? "bg-[#fafee7]" : isCyan ? "bg-[#f0faff]" : isPink ? "bg-[#fef1f9]" : isNormal ? "bg-[#f6f6f6]" : ["Gray", "Disable"].includes(color) ? "bg-[#e7e7e7]" : isYellow ? "bg-[#fdfbe1]" : isPurple ? "bg-[#f5f3ff]" : isInfo ? "bg-[#ebf6ff]" : isError ? "bg-[#faecee]" : isWarning ? "bg-[#fff8ed]" : isSuccess ? "bg-[#f0fdf4]" : isSecondary ? "bg-[#e5f8f8]" : "bg-[#fcdbe0]"}`}>
      {isPrimary && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#f01436] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isPrimary &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #F01436)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isSecondary && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#02a0a4] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isSecondary &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #02A0A4)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isSuccess && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#1a9f49] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isSuccess &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #1A9F49)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #1A9F49)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isWarning && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#f7690a] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isWarning &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #F7690A)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #F7690A)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isError && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#ca0b29] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isError &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #CA0B29)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #CA0B29)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isInfo && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#284efe] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isInfo &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #284EFE)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #284EFE)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isPurple && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#8238ef] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isPurple &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #8238EF)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #8238EF)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isYellow && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#c88d06] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isYellow &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #C88D06)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #C88D06)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isGray && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#888] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isGray &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #888888)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #888888)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isDisable && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#b0b0b0] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isDisable &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #B0B0B0)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isNormal && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#454545] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isNormal &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #454545)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isPink && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#ea1886] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isPink &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #EA1886)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #EA1886)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isCyan && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#038fc6] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isCyan &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #038FC6)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #038FC6)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
      {isGrass && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#79a20e] text-[10px] text-right whitespace-nowrap" dir="auto">
          {text}
        </p>
      )}
      {isGrass &&
        icon &&
        (icon1 || (
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #79A20E)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #79A20E)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        ))}
    </div>
  );
}