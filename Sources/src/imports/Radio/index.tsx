import svgPaths from "./svg-vk0bef6ir3";
type RadioProps = {
  className?: string;
  lable?: "Single" | "+Sub" | "None";
  singleLable?: string;
  state?: "Enable" | "Disable";
  subtitle?: string;
  title?: string;
  type?: "Default" | "Select";
};

export default function Radio({ className, lable = "None", singleLable = "متن", state = "Enable", subtitle = "توضیح", title = "عنوان", type = "Default" }: RadioProps) {
  const isDisableAndSelectAndSingle = state === "Disable" && type === "Select" && lable === "Single";
  const isDisableAndSingle = state === "Disable" && lable === "Single";
  const isDisableAndSub = state === "Disable" && lable === "+Sub";
  const isEnableAndDefaultAndSingle = state === "Enable" && type === "Default" && lable === "Single";
  const isEnableAndSelectAndSingle = state === "Enable" && type === "Select" && lable === "Single";
  const isEnableAndSub = state === "Enable" && lable === "+Sub";
  const isSelectAndNone = type === "Select" && lable === "None";
  const isSelectAndSub = type === "Select" && lable === "+Sub";
  return (
    <div className={className || `content-stretch flex justify-end max-w-[328px] p-[2px] relative ${lable === "+Sub" && (type === "Select" || (state === "Disable" && type === "Default")) ? "gap-[4px] items-start min-h-[24px]" : state === "Enable" && type === "Default" && lable === "+Sub" ? "gap-[4px] items-start" : lable === "Single" && (type === "Select" || (state === "Disable" && type === "Default")) ? "gap-[4px] items-center min-h-[24px]" : isEnableAndDefaultAndSingle ? "gap-[4px] items-center" : lable === "None" && (type === "Select" || (state === "Disable" && type === "Default")) ? "items-center min-h-[24px]" : "items-center"}`}>
      {["None", "+Sub"].includes(lable) && (
        <div className={`flex justify-center relative shrink-0 ${isDisableAndSub ? "[word-break:break-word] content-stretch flex-col gap-[4px] items-end leading-[0] not-italic text-[#b0b0b0] text-right whitespace-nowrap" : isEnableAndSub ? "[word-break:break-word] content-stretch flex-col gap-[4px] items-end leading-[0] not-italic text-right whitespace-nowrap" : "items-center"}`}>
          {lable === "None" && (
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="relative size-[20px]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g id="Vector">
                    <path d={isSelectAndNone ? svgPaths.p14cada00 : svgPaths.p35b3ad00} fill={state === "Disable" && type === "Select" && lable === "None" ? "#B0B0B0" : state === "Disable" && type === "Default" && lable === "None" ? "var(--fill-0, #B0B0B0)" : state === "Enable" && type === "Select" && lable === "None" ? "#454545" : "var(--fill-0, #454545)"} />
                    {isSelectAndNone && <path d={svgPaths.p25d7f800} fill="var(--fill-0, white)" />}
                  </g>
                </svg>
              </div>
            </div>
          )}
          {isEnableAndSub && (
            <>
              <div className="flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center relative shrink-0 text-[#454545] text-[12px]">
                <p className="leading-[18px]" dir="auto">
                  {title}
                </p>
              </div>
              <div className="flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center relative shrink-0 text-[#888] text-[10px]">
                <p className="leading-[14px]" dir="auto">
                  {subtitle}
                </p>
              </div>
            </>
          )}
          {isDisableAndSub && (
            <>
              <div className="flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center relative shrink-0 text-[12px]">
                <p className="leading-[18px]" dir="auto">
                  {title}
                </p>
              </div>
              <div className="flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center relative shrink-0 text-[10px]">
                <p className="leading-[14px]" dir="auto">
                  {subtitle}
                </p>
              </div>
            </>
          )}
        </div>
      )}
      {lable === "+Sub" && (
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="relative size-[20px]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <g id="Vector">
                  <path d={isSelectAndSub ? svgPaths.p14cada00 : svgPaths.p35b3ad00} fill={state === "Disable" && type === "Select" && lable === "+Sub" ? "#B0B0B0" : state === "Disable" && type === "Default" && lable === "+Sub" ? "var(--fill-0, #B0B0B0)" : state === "Enable" && type === "Select" && lable === "+Sub" ? "#454545" : "var(--fill-0, #454545)"} />
                  {isSelectAndSub && <path d={svgPaths.p25d7f800} fill="var(--fill-0, white)" />}
                </g>
              </svg>
            </div>
          </div>
        </div>
      )}
      {isDisableAndSingle && (
        <>
          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
            <p className="leading-[18px]" dir="rtl">
              {singleLable}
            </p>
          </div>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="relative size-[20px]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g id="Vector">
                    <path d={isDisableAndSelectAndSingle ? svgPaths.p14cada00 : svgPaths.p35b3ad00} fill={isDisableAndSelectAndSingle ? "#B0B0B0" : "var(--fill-0, #B0B0B0)"} />
                    {isDisableAndSelectAndSingle && <path d={svgPaths.p25d7f800} fill="var(--fill-0, white)" />}
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </>
      )}
      {isEnableAndDefaultAndSingle && (
        <>
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#454545] text-[12px] text-right">
            <p className="leading-[18px]" dir="rtl">
              {singleLable}
            </p>
          </div>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="relative size-[20px]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g id="Vector">
                    <path d={svgPaths.p35b3ad00} fill="var(--fill-0, #454545)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </>
      )}
      {isEnableAndSelectAndSingle && (
        <>
          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#454545] text-[12px] text-right whitespace-nowrap">
            <p className="leading-[18px]" dir="rtl">
              {singleLable}
            </p>
          </div>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="relative size-[20px]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g id="Vector">
                    <path d={svgPaths.p14cada00} fill="#454545" />
                    <path d={svgPaths.p25d7f800} fill="var(--fill-0, white)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}