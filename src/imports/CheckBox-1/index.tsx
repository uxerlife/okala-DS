import svgPaths from "./svg-dc1u3naysc";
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
  const isDisableAndDefaultAndNone = state === "Disable" && type === "Default" && lable === "None";
  const isDisableAndDefaultAndSub = state === "Disable" && type === "Default" && lable === "+Sub";
  const isDisableAndSelectedAndSingle = state === "Disable" && type === "Selected" && lable === "Single";
  const isDisableAndSingle = state === "Disable" && lable === "Single";
  const isDisableAndSub = state === "Disable" && lable === "+Sub";
  const isEnableAndDefaultAndSingle = state === "Enable" && type === "Default" && lable === "Single";
  const isEnableAndSelectedAndSingle = state === "Enable" && type === "Selected" && lable === "Single";
  const isEnableAndSingleAndIsSelectedOrInterminate = state === "Enable" && lable === "Single" && ["Selected", "Interminate"].includes(type);
  const isEnableAndSub = state === "Enable" && lable === "+Sub";
  const isInterminateAndNone = type === "Interminate" && lable === "None";
  const isNoneAndIsSelectedOrInterminateOrDisableAndDefault = lable === "None" && (["Selected", "Interminate"].includes(type) || (state === "Disable" && type === "Default"));
  const isSelectedAndNone = type === "Selected" && lable === "None";
  const isSelectedAndSub = type === "Selected" && lable === "+Sub";
  const isSubAndIsSelectedOrInterminateOrDisableAndDefault = lable === "+Sub" && (["Selected", "Interminate"].includes(type) || (state === "Disable" && type === "Default"));
  return (
    <div className={className || `content-stretch flex justify-end max-w-[328px] p-[2px] relative ${isSubAndIsSelectedOrInterminateOrDisableAndDefault ? "gap-[4px] items-start min-h-[24px]" : state === "Enable" && type === "Default" && lable === "+Sub" ? "gap-[4px] items-start" : lable === "Single" && (["Selected", "Interminate"].includes(type) || (state === "Disable" && type === "Default")) ? "gap-[4px] items-center min-h-[24px]" : isEnableAndDefaultAndSingle ? "gap-[4px] items-center" : isNoneAndIsSelectedOrInterminateOrDisableAndDefault ? "items-center min-h-[24px]" : "items-center"}`}>
      {(isSelectedAndNone || isInterminateAndNone || isDisableAndDefaultAndNone || lable === "+Sub") && (
        <div className={`flex justify-center relative shrink-0 ${isDisableAndSub ? "[word-break:break-word] content-stretch flex-col gap-[4px] items-end leading-[0] not-italic text-[#b0b0b0] text-right whitespace-nowrap" : isEnableAndSub ? "[word-break:break-word] content-stretch flex-col gap-[4px] items-end leading-[0] not-italic text-right whitespace-nowrap" : "items-center"}`}>
          {isNoneAndIsSelectedOrInterminateOrDisableAndDefault && (
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="relative size-[20px]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g id="Vector">
                    <path clipRule="evenodd" d={isDisableAndDefaultAndNone ? svgPaths.pd768600 : svgPaths.p7bdbc80} fill="white" fillRule="evenodd" />
                    <path clipRule={isSelectedAndNone ? "evenodd" : undefined} d={isDisableAndDefaultAndNone ? svgPaths.p24048d00 : isInterminateAndNone ? svgPaths.p2be08e40 : svgPaths.p28219700} fill={state === "Disable" && lable === "None" ? "var(--fill-0, #B0B0B0)" : "var(--fill-0, #454545)"} fillRule={isSelectedAndNone ? "evenodd" : undefined} />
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
      {isSubAndIsSelectedOrInterminateOrDisableAndDefault && (
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="relative size-[20px]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <g id="Vector">
                  <path clipRule="evenodd" d={isDisableAndDefaultAndSub ? svgPaths.pd768600 : svgPaths.p7bdbc80} fill="white" fillRule="evenodd" />
                  <path clipRule={isSelectedAndSub ? "evenodd" : undefined} d={isDisableAndDefaultAndSub ? svgPaths.p24048d00 : type === "Interminate" && lable === "+Sub" ? svgPaths.p2be08e40 : svgPaths.p28219700} fill={isDisableAndSub ? "var(--fill-0, #B0B0B0)" : "var(--fill-0, #454545)"} fillRule={isSelectedAndSub ? "evenodd" : undefined} />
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
                    <path clipRule="evenodd" d={state === "Disable" && lable === "Single" && ["Selected", "Interminate"].includes(type) ? svgPaths.p7bdbc80 : svgPaths.pd768600} fill="white" fillRule="evenodd" />
                    <path clipRule={isDisableAndSelectedAndSingle ? "evenodd" : undefined} d={state === "Disable" && type === "Interminate" && lable === "Single" ? svgPaths.p2be08e40 : isDisableAndSelectedAndSingle ? svgPaths.p28219700 : svgPaths.p24048d00} fill="var(--fill-0, #B0B0B0)" fillRule={isDisableAndSelectedAndSingle ? "evenodd" : undefined} />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </>
      )}
      {state === "Enable" && type === "Default" && ["None", "+Sub"].includes(lable) && (
        <div className="relative shrink-0 size-[20px]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <g id="Vector">
              <path clipRule="evenodd" d={svgPaths.pd768600} fill="white" fillRule="evenodd" />
              <path d={svgPaths.p24048d00} fill="var(--fill-0, #454545)" />
            </g>
          </svg>
        </div>
      )}
      {isEnableAndSingleAndIsSelectedOrInterminate && (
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
                    <path clipRule="evenodd" d={svgPaths.p7bdbc80} fill="white" fillRule="evenodd" />
                    <path clipRule={isEnableAndSelectedAndSingle ? "evenodd" : undefined} d={state === "Enable" && type === "Interminate" && lable === "Single" ? svgPaths.p2be08e40 : svgPaths.p28219700} fill="var(--fill-0, #454545)" fillRule={isEnableAndSelectedAndSingle ? "evenodd" : undefined} />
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
          <div className="relative shrink-0 size-[20px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
              <g id="Vector">
                <path clipRule="evenodd" d={svgPaths.pd768600} fill="white" fillRule="evenodd" />
                <path d={svgPaths.p24048d00} fill="var(--fill-0, #454545)" />
              </g>
            </svg>
          </div>
        </>
      )}
    </div>
  );
}