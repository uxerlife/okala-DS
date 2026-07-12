import svgPaths from "./svg-rjsf3mgd1j";
type ToggleProps = {
  className?: string;
  lable?: "Single" | "+Sub" | "None";
  singleLable?: string;
  state?: "Enable" | "Disable";
  subtitle?: string;
  title?: string;
  type?: "Default" | "Select";
};

export default function Toggle({ className, lable = "None", singleLable = "متن", state = "Enable", subtitle = "توضیح", title = "عنوان", type = "Default" }: ToggleProps) {
  const isDisableAndDefaultAndSingle = state === "Disable" && type === "Default" && lable === "Single";
  const isDisableAndSelect = state === "Disable" && type === "Select";
  const isDisableAndSub = state === "Disable" && lable === "+Sub";
  const isEnableAndDefaultAndSingle = state === "Enable" && type === "Default" && lable === "Single";
  const isEnableAndSub = state === "Enable" && lable === "+Sub";
  const isSelect = type === "Select";
  const isSelectAndSingle = type === "Select" && lable === "Single";
  const isSub = lable === "+Sub";
  return (
    <div className={className || `content-stretch flex p-[2px] relative ${lable === "+Sub" && (type === "Select" || (state === "Disable" && type === "Default")) ? "gap-[4px] items-start justify-end max-w-[328px] min-h-[24px]" : state === "Enable" && type === "Default" && lable === "+Sub" ? "gap-[4px] items-start justify-end max-w-[328px]" : lable === "Single" && (type === "Select" || (state === "Disable" && type === "Default")) ? "gap-[4px] items-center justify-end max-w-[328px] min-h-[24px]" : isEnableAndDefaultAndSingle ? "gap-[4px] items-center justify-end max-w-[328px]" : state === "Disable" && lable === "None" ? "items-center justify-end max-w-[328px] min-h-[24px]" : state === "Enable" && type === "Select" && lable === "None" ? "flex-col items-start" : "items-center justify-end max-w-[328px]"}`}>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[20px] relative w-[33px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 20">
              <g id="Vector">
                <path clipRule="evenodd" d={isDisableAndSelect ? svgPaths.p24c0d400 : svgPaths.p2d88f800} fill={isDisableAndSelect ? "var(--fill-0, #B0B0B0)" : state === "Disable" && type === "Default" ? "#B0B0B0" : state === "Enable" && type === "Select" ? "var(--fill-0, #454545)" : "#F6F6F6"} fillRule="evenodd" />
                <path clipRule="evenodd" d={isSelect ? svgPaths.p2f073900 : svgPaths.p2d600d00} fill={isSelect ? "white" : "var(--fill-0, white)"} fillRule="evenodd" />
                {isSelect && <path d={isDisableAndSelect ? svgPaths.p26285500 : svgPaths.p18e3d380} fill={isDisableAndSelect ? "var(--fill-0, #B0B0B0)" : "var(--fill-0, #454545)"} />}
              </g>
            </svg>
          </div>
        </div>
      </div>
      {["Single", "+Sub"].includes(lable) && (
        <div className={`flex items-center justify-center relative ${isSelectAndSingle || isDisableAndDefaultAndSingle || isSub ? "shrink-0" : "flex-[1_0_0] min-w-px"}`}>
          <div className={`-scale-y-100 flex-none rotate-180 ${isSelectAndSingle || isDisableAndDefaultAndSingle || isSub ? "" : "w-full"}`}>
            {isSub && (
              <div className={`[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] not-italic relative text-right whitespace-nowrap ${isDisableAndSub ? "text-[#b0b0b0]" : ""}`} data-name="Content">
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
            {state === "Disable" && lable === "Single" && (
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
                <p className="leading-[18px]" dir="rtl">
                  {singleLable}
                </p>
              </div>
            )}
            {isEnableAndDefaultAndSingle && (
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right w-full">
                <p className="leading-[18px]" dir="rtl">
                  {singleLable}
                </p>
              </div>
            )}
            {state === "Enable" && type === "Select" && lable === "Single" && (
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                <p className="leading-[18px]" dir="rtl">
                  {singleLable}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}