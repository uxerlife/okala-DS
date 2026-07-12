import svgPaths from "./svg-2rcjr0uiyv";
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
  const isDisableAndSelectAndNone = state === "Disable" && type === "Select" && lable === "None";
  const isDisableAndSelectAndSingle = state === "Disable" && type === "Select" && lable === "Single";
  const isDisableAndSelectAndSub = state === "Disable" && type === "Select" && lable === "+Sub";
  const isDisableAndSingle = state === "Disable" && lable === "Single";
  const isDisableAndSub = state === "Disable" && lable === "+Sub";
  const isEnableAndDefaultAndSingle = state === "Enable" && type === "Default" && lable === "Single";
  const isEnableAndSelectAndNone = state === "Enable" && type === "Select" && lable === "None";
  const isEnableAndSelectAndSingle = state === "Enable" && type === "Select" && lable === "Single";
  const isEnableAndSub = state === "Enable" && lable === "+Sub";
  const isSelectAndNone = type === "Select" && lable === "None";
  const isSelectAndSub = type === "Select" && lable === "+Sub";
  const isSub = lable === "+Sub";
  return (
    <div className={className || `content-stretch flex p-[2px] relative ${lable === "+Sub" && (type === "Select" || (state === "Disable" && type === "Default")) ? "gap-[4px] items-start justify-end max-w-[328px] min-h-[24px]" : state === "Enable" && type === "Default" && lable === "+Sub" ? "gap-[4px] items-start justify-end max-w-[328px]" : lable === "Single" && (type === "Select" || (state === "Disable" && type === "Default")) ? "gap-[4px] items-center justify-end max-w-[328px] min-h-[24px]" : isEnableAndDefaultAndSingle ? "gap-[4px] items-center justify-end max-w-[328px]" : state === "Disable" && lable === "None" ? "items-center justify-end max-w-[328px] min-h-[24px]" : isEnableAndSelectAndNone ? "flex-col items-start" : "items-center justify-end max-w-[328px]"}`}>
      {lable === "None" && (
        <div className="h-[20px] relative shrink-0 w-[33px]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 20">
            <g id="Vector">
              <path clipRule="evenodd" d={isDisableAndSelectAndNone ? svgPaths.p24c0d400 : svgPaths.p2d88f800} fill={isDisableAndSelectAndNone ? "var(--fill-0, #B0B0B0)" : state === "Disable" && type === "Default" && lable === "None" ? "#B0B0B0" : isEnableAndSelectAndNone ? "var(--fill-0, #454545)" : "#F6F6F6"} fillRule="evenodd" />
              <path clipRule="evenodd" d={isSelectAndNone ? svgPaths.p2f073900 : svgPaths.p2d600d00} fill={isSelectAndNone ? "white" : "var(--fill-0, white)"} fillRule="evenodd" />
              {isSelectAndNone && <path d={isDisableAndSelectAndNone ? svgPaths.p26285500 : svgPaths.p18e3d380} fill={isDisableAndSelectAndNone ? "var(--fill-0, #B0B0B0)" : "var(--fill-0, #454545)"} />}
            </g>
          </svg>
        </div>
      )}
      {isSub && (
        <>
          <div className={`[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] not-italic relative shrink-0 text-right whitespace-nowrap ${isDisableAndSub ? "text-[#b0b0b0]" : ""}`} data-name="Content">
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
          <div className="h-[20px] relative shrink-0 w-[33px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 20">
              <g id="Vector">
                <path clipRule="evenodd" d={isDisableAndSelectAndSub ? svgPaths.p24c0d400 : svgPaths.p2d88f800} fill={isDisableAndSelectAndSub ? "var(--fill-0, #B0B0B0)" : state === "Disable" && type === "Default" && lable === "+Sub" ? "#B0B0B0" : state === "Enable" && type === "Select" && lable === "+Sub" ? "var(--fill-0, #454545)" : "#F6F6F6"} fillRule="evenodd" />
                <path clipRule="evenodd" d={isSelectAndSub ? svgPaths.p2f073900 : svgPaths.p2d600d00} fill={isSelectAndSub ? "white" : "var(--fill-0, white)"} fillRule="evenodd" />
                {isSelectAndSub && <path d={isDisableAndSelectAndSub ? svgPaths.p26285500 : svgPaths.p18e3d380} fill={isDisableAndSelectAndSub ? "var(--fill-0, #B0B0B0)" : "var(--fill-0, #454545)"} />}
              </g>
            </svg>
          </div>
        </>
      )}
      {isDisableAndSingle && (
        <>
          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
            <p className="leading-[18px]" dir="rtl">
              {singleLable}
            </p>
          </div>
          <div className="h-[20px] relative shrink-0 w-[33px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 20">
              <g id="Vector">
                <path clipRule="evenodd" d={isDisableAndSelectAndSingle ? svgPaths.p24c0d400 : svgPaths.p2d88f800} fill={isDisableAndSelectAndSingle ? "var(--fill-0, #B0B0B0)" : "#B0B0B0"} fillRule="evenodd" />
                <path clipRule="evenodd" d={isDisableAndSelectAndSingle ? svgPaths.p2f073900 : svgPaths.p2d600d00} fill={isDisableAndSelectAndSingle ? "white" : "var(--fill-0, white)"} fillRule="evenodd" />
                {isDisableAndSelectAndSingle && <path d={svgPaths.p26285500} fill="var(--fill-0, #B0B0B0)" />}
              </g>
            </svg>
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
          <div className="h-[20px] relative shrink-0 w-[33px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 20">
              <g id="Vector">
                <path clipRule="evenodd" d={svgPaths.p2d88f800} fill="#F6F6F6" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p2d600d00} fill="var(--fill-0, white)" fillRule="evenodd" />
              </g>
            </svg>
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
          <div className="h-[20px] relative shrink-0 w-[33px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 20">
              <g id="Vector">
                <path clipRule="evenodd" d={svgPaths.p2d88f800} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p2f073900} fill="white" fillRule="evenodd" />
                <path d={svgPaths.p18e3d380} fill="var(--fill-0, #454545)" />
              </g>
            </svg>
          </div>
        </>
      )}
    </div>
  );
}