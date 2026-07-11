import svgPaths from "./svg-rbobijwgit";
type CheckBoxProps = {
  className?: string;
  lable?: "Single" | "+Sub" | "None";
  singleLable?: string;
  state?: "Enable" | "Disable";
  subtitle?: string;
  title?: string;
  type?: "Default" | "Selected" | "Interminate";
};

export default function CheckBox({ className, lable = "None", singleLable = "متن", state = "Enable", subtitle = "توضیح", title = "عنوان", type = "Default" }: CheckBoxProps) {
  const isDisableAndDefault = state === "Disable" && type === "Default";
  const isDisableAndSub = state === "Disable" && lable === "+Sub";
  const isEnableAndDefaultAndSingle = state === "Enable" && type === "Default" && lable === "Single";
  const isEnableAndDefaultAndSub = state === "Enable" && type === "Default" && lable === "+Sub";
  const isEnableAndSubAndIsSelectedOrInterminate = state === "Enable" && lable === "+Sub" && ["Selected", "Interminate"].includes(type);
  const isSelected = type === "Selected";
  const isSubAndIsSelectedOrInterminateOrDisableAndDefault = lable === "+Sub" && (["Selected", "Interminate"].includes(type) || (state === "Disable" && type === "Default"));
  return (
    <div className={className || `content-stretch flex justify-end max-w-[328px] p-[2px] relative ${isSubAndIsSelectedOrInterminateOrDisableAndDefault ? "gap-[4px] items-start min-h-[24px]" : isEnableAndDefaultAndSub ? "gap-[4px] items-start" : lable === "Single" && (["Selected", "Interminate"].includes(type) || (state === "Disable" && type === "Default")) ? "gap-[4px] items-center min-h-[24px]" : isEnableAndDefaultAndSingle ? "gap-[4px] items-center" : lable === "None" && (["Selected", "Interminate"].includes(type) || (state === "Disable" && type === "Default")) ? "items-center min-h-[24px]" : "items-center"}`}>
      {(["Selected", "Interminate"].includes(type) || isDisableAndDefault) && (
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="relative size-[20px]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <g id="Vector">
                  <path clipRule="evenodd" d={isDisableAndDefault ? svgPaths.pd768600 : svgPaths.p7bdbc80} fill="white" fillRule="evenodd" />
                  <path clipRule={isSelected ? "evenodd" : undefined} d={isDisableAndDefault ? svgPaths.p24048d00 : type === "Interminate" ? svgPaths.p2be08e40 : svgPaths.p28219700} fill={state === "Disable" ? "var(--fill-0, #B0B0B0)" : "var(--fill-0, #454545)"} fillRule={isSelected ? "evenodd" : undefined} />
                </g>
              </svg>
            </div>
          </div>
        </div>
      )}
      {((type === "Selected" && lable === "Single") || (type === "Interminate" && lable === "Single") || (state === "Disable" && type === "Default" && lable === "Single") || (type === "Selected" && lable === "+Sub") || (type === "Interminate" && lable === "+Sub") || (state === "Disable" && type === "Default" && lable === "+Sub")) && (
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            {isSubAndIsSelectedOrInterminateOrDisableAndDefault && (
              <div className={`[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] not-italic relative text-right whitespace-nowrap ${isDisableAndSub ? "text-[#b0b0b0]" : ""}`}>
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
                {isEnableAndSubAndIsSelectedOrInterminate && (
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
              </div>
            )}
            {state === "Disable" && lable === "Single" && (
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
                <p className="leading-[18px]" dir="rtl">
                  {singleLable}
                </p>
              </div>
            )}
            {state === "Enable" && lable === "Single" && ["Selected", "Interminate"].includes(type) && (
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right whitespace-nowrap">
                <p className="leading-[18px]" dir="rtl">
                  {singleLable}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
      {state === "Enable" && type === "Default" && (
        <div className="relative shrink-0 size-[20px]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <g id="Vector">
              <path clipRule="evenodd" d={svgPaths.pd768600} fill="white" fillRule="evenodd" />
              <path d={svgPaths.p24048d00} fill="var(--fill-0, #454545)" />
            </g>
          </svg>
        </div>
      )}
      {state === "Enable" && type === "Default" && ["Single", "+Sub"].includes(lable) && (
        <div className={`flex items-center justify-center relative ${isEnableAndDefaultAndSub ? "shrink-0" : "flex-[1_0_0] min-w-px"}`}>
          <div className={`-scale-y-100 flex-none rotate-180 ${isEnableAndDefaultAndSub ? "" : "w-full"}`}>
            {isEnableAndDefaultAndSingle && (
              <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#454545] text-[12px] text-right w-full">
                <p className="leading-[18px]" dir="rtl">
                  {singleLable}
                </p>
              </div>
            )}
            {isEnableAndDefaultAndSub && (
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] not-italic relative text-right whitespace-nowrap">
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
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}