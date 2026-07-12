import svgPaths from "./svg-hzubndcinb";
type TextFieldProps = {
  className?: string;
  inputText?: string;
  number?: string;
  onBackground?: "Default" | "Primary" | "Secondary";
  prefix?: boolean;
  state?: "Default- on primary" | "Focus" | "Fill" | "Error" | "Success" | "Disable";
  suffix?: boolean;
  title?: boolean;
  titleText?: string;
  type?: "Basic" | "Multiline" | "OTP";
};

export default function TextField({ className, inputText = "متن آزمایشی", number = "۵", onBackground = "Primary", prefix = true, state = "Default- on primary", suffix = true, title = true, titleText = "عنوان", type = "Basic" }: TextFieldProps) {
  if (state === "Default- on primary" && type === "Basic" && onBackground === "Secondary") {
    return (
      <button className={className || "content-stretch cursor-pointer flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Default- on primary, Type=Basic, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[4px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </button>
    );
  }
  if (state === "Default- on primary" && type === "OTP" && onBackground === "Primary") {
    return (
      <button className={className || "content-stretch cursor-pointer flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Default- on primary, Type=OTP, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center opacity-0 relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
      </button>
    );
  }
  if (state === "Default- on primary" && type === "OTP" && onBackground === "Secondary") {
    return (
      <button className={className || "content-stretch cursor-pointer flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Default- on primary, Type=OTP, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center opacity-0 relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
      </button>
    );
  }
  if (state === "Default- on primary" && type === "Multiline" && onBackground === "Primary") {
    return (
      <button className={className || "content-stretch cursor-pointer flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Default- on primary, Type=Multiline, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </button>
    );
  }
  if (state === "Default- on primary" && type === "Multiline" && onBackground === "Secondary") {
    return (
      <button className={className || "content-stretch cursor-pointer flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Default- on primary, Type=Multiline, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </button>
    );
  }
  if (state === "Disable" && type === "Basic" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Disable, Type=Basic, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-[#e7e7e7] relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #B0B0B0)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                              <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                                <div className="relative size-full" data-name="Vector">
                                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                    <path d={svgPaths.p1bbab800} fill="var(--fill-0, #B0B0B0)" id="Vector" />
                                  </svg>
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
      </div>
    );
  }
  if (state === "Disable" && type === "Basic" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Disable, Type=Basic, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-[#e7e7e7] relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[4px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #B0B0B0)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                              <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                                <div className="relative size-full" data-name="Vector">
                                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                    <path d={svgPaths.p1bbab800} fill="var(--fill-0, #B0B0B0)" id="Vector" />
                                  </svg>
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
      </div>
    );
  }
  if (state === "Disable" && type === "OTP" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Disable, Type=OTP, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-[#e7e7e7] relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
    );
  }
  if (state === "Disable" && type === "OTP" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Disable, Type=OTP, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-[#e7e7e7] relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
    );
  }
  if (state === "Disable" && type === "Multiline" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Disable, Type=Multiline, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-[#e7e7e7] relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #B0B0B0)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                              <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                                <div className="relative size-full" data-name="Vector">
                                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                    <path d={svgPaths.p1bbab800} fill="var(--fill-0, #B0B0B0)" id="Vector" />
                                  </svg>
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
      </div>
    );
  }
  if (state === "Disable" && type === "Multiline" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Disable, Type=Multiline, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-[#e7e7e7] relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #B0B0B0)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute flex inset-[10.82%_13.82%_12.82%_9.82%] items-center justify-center" style={{ containerType: "size" }}>
                              <div className="-rotate-45 flex-none h-[hypot(50cqw,50cqh)] w-[hypot(50cqw,-50cqh)]">
                                <div className="relative size-full" data-name="Vector">
                                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                    <path d={svgPaths.p1bbab800} fill="var(--fill-0, #B0B0B0)" id="Vector" />
                                  </svg>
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
      </div>
    );
  }
  if (state === "Fill" && type === "Basic" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Fill, Type=Basic, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Fill" && type === "Basic" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Fill, Type=Basic, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[4px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Fill" && type === "OTP" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Fill, Type=OTP, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
    );
  }
  if (state === "Fill" && type === "OTP" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Fill, Type=OTP, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
    );
  }
  if (state === "Fill" && type === "Multiline" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Fill, Type=Multiline, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Fill" && type === "Multiline" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Fill, Type=Multiline, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Focus" && type === "Basic" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Focus, Type=Basic, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#454545] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Focus" && type === "Basic" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Focus, Type=Basic, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[4px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#454545] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Focus" && type === "OTP" && onBackground === "Default") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Focus, Type=OTP, On Background=Default">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#454545] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#454545] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#454545] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
    );
  }
  if (state === "Focus" && type === "OTP" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Focus, Type=OTP, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic opacity-0 overflow-hidden relative text-[#888] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#454545] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#454545] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#454545] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
    );
  }
  if (state === "Focus" && type === "Multiline" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Focus, Type=Multiline, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#454545] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Focus" && type === "Multiline" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Focus, Type=Multiline, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#454545] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Error" && type === "Basic" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Error, Type=Basic, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#ca0b29] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Error" && type === "Basic" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Error, Type=Basic, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#ca0b29] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[4px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Error" && type === "OTP" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Error, Type=OTP, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#ca0b29] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
    );
  }
  if (state === "Error" && type === "OTP" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Error, Type=OTP, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#ca0b29] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
    );
  }
  if (state === "Error" && type === "Multiline" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Error, Type=Multiline, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#ca0b29] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Error" && type === "Multiline" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Error, Type=Multiline, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#ca0b29] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Success" && type === "Basic" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Success, Type=Basic, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#02a0a4] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Success" && type === "Basic" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Success, Type=Basic, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#02a0a4] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[4px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row items-center justify-end size-full">
                          <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right whitespace-nowrap">
                              <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Success" && type === "OTP" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Success, Type=OTP, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#02a0a4] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
    );
  }
  if (state === "Success" && type === "OTP" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Success, Type=OTP, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#02a0a4] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex items-center justify-between max-h-[inherit] min-h-[inherit] px-[32px] py-[4px] relative size-full">
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
                          </p>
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
                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]" data-name="Number">
                    <div className="flex items-center justify-center relative shrink-0 w-full">
                      <div className="-scale-y-100 flex-none rotate-180 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative text-[#111] text-[12px] text-center text-ellipsis w-full whitespace-nowrap">
                          <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                            {number}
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
    );
  }
  if (state === "Success" && type === "Multiline" && onBackground === "Primary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Success, Type=Multiline, On Background=Primary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#02a0a4] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Success" && type === "Multiline" && onBackground === "Secondary") {
    return (
      <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Success, Type=Multiline, On Background=Secondary">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {title && (
              <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                      <p className="leading-[18px]" dir="auto">
                        {titleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center max-h-[120px] min-h-[120px] relative shrink-0 w-full">
          <div className="-scale-y-100 flex-none rotate-180 w-full">
            <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
              <div aria-hidden className="absolute border border-[#02a0a4] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div className="flex flex-row justify-end max-h-[inherit] min-h-[inherit] size-full">
                <div className="content-stretch flex gap-[8px] items-start justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {prefix && (
                        <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                            <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                                <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                    <div className="-scale-y-100 flex-none rotate-180 w-full">
                      <div className="relative w-full" data-name="Input Text">
                        <div className="flex flex-row justify-end size-full">
                          <div className="content-stretch flex items-start justify-end pl-[8px] py-[4px] relative size-full">
                            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#111] text-[12px] text-ellipsis text-right">
                              <p className="leading-[18px]" dir="auto">
                                {inputText}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      {suffix && (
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <button className={className || "content-stretch cursor-pointer flex flex-col gap-[8px] items-end relative w-[328px]"} data-name="State=Default- on primary, Type=Basic, On Background=Primary">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none rotate-180">
          {title && (
            <div className="content-stretch flex gap-[2px] items-center relative" data-name="Title">
              <div className="flex items-center justify-center relative shrink-0">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                    <p className="leading-[18px]" dir="auto">
                      {titleText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-center max-h-[40px] min-h-[40px] relative shrink-0 w-full">
        <div className="-scale-y-100 flex-none rotate-180 w-full">
          <div className="bg-white relative rounded-[12px] w-full" data-name="Content">
            <div className="flex flex-row items-center justify-end max-h-[inherit] min-h-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] min-h-[inherit] px-[8px] py-[4px] relative size-full">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    {prefix && (
                      <div className="content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[18px]" data-name="Button">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Style=Outline, Type=Symbol">
                          <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.64 8.64">
                              <path d={svgPaths.p1bbab800} fill="var(--fill-0, #111111)" id="Vector" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-[1_0_0] items-center justify-center min-w-px relative">
                  <div className="-scale-y-100 flex-none rotate-180 w-full">
                    <div className="relative w-full" data-name="Input Text">
                      <div className="flex flex-row items-center justify-end size-full">
                        <div className="content-stretch flex items-center justify-end pl-[8px] py-[4px] relative size-full">
                          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#b0b0b0] text-[12px] text-ellipsis text-right whitespace-nowrap">
                            <p className="leading-[18px] overflow-hidden text-ellipsis" dir="auto">
                              {inputText}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    {suffix && (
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
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}