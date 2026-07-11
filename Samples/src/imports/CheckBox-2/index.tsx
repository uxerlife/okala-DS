import svgPaths from "./svg-ne7s0g9ttt";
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
  const isDisableAndSub = state === "Disable" && lable === "+Sub";
  const isEnableAndDefaultAndSingle = state === "Enable" && type === "Default" && lable === "Single";
  const isEnableAndDefaultAndSub = state === "Enable" && type === "Default" && lable === "+Sub";
  const isEnableAndSub = state === "Enable" && lable === "+Sub";
  const isInterminateAndNone = type === "Interminate" && lable === "None";
  const isInterminateAndSub = type === "Interminate" && lable === "+Sub";
  const isSelectedAndIsNoneOrSub = type === "Selected" && ["None", "+Sub"].includes(lable);
  const isSelectedAndNone = type === "Selected" && lable === "None";
  const isSelectedAndSingle = type === "Selected" && lable === "Single";
  const isSelectedAndSub = type === "Selected" && lable === "+Sub";
  return (
    <div className={className || `content-stretch flex justify-end max-w-[328px] p-[2px] relative ${lable === "+Sub" && (["Selected", "Interminate"].includes(type) || (state === "Disable" && type === "Default")) ? "gap-[4px] items-start min-h-[24px]" : isEnableAndDefaultAndSub ? "gap-[4px] items-start" : lable === "Single" && (["Selected", "Interminate"].includes(type) || (state === "Disable" && type === "Default")) ? "gap-[4px] items-center min-h-[24px]" : isEnableAndDefaultAndSingle ? "gap-[4px] items-center" : lable === "None" && (["Selected", "Interminate"].includes(type) || (state === "Disable" && type === "Default")) ? "items-center min-h-[24px]" : "items-center"}`}>
      {(isDisableAndDefaultAndNone || lable === "+Sub") && (
        <div className={`flex justify-center relative shrink-0 ${isDisableAndSub ? "[word-break:break-word] content-stretch flex-col gap-[4px] items-end leading-[0] not-italic text-[#b0b0b0] text-right whitespace-nowrap" : isEnableAndSub ? "[word-break:break-word] content-stretch flex-col gap-[4px] items-end leading-[0] not-italic text-right whitespace-nowrap" : "items-center"}`}>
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
          {isDisableAndDefaultAndNone && (
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="relative size-[20px]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g id="Vector">
                    <path clipRule="evenodd" d={svgPaths.pd768600} fill="white" fillRule="evenodd" />
                    <path d={svgPaths.p24048d00} fill="var(--fill-0, #B0B0B0)" />
                  </g>
                </svg>
              </div>
            </div>
          )}
        </div>
      )}
      {((state === "Enable" && type === "Default" && lable === "None") || isSelectedAndNone || isInterminateAndNone || isEnableAndDefaultAndSub || isSelectedAndSub || isInterminateAndSub) && (
        <div className="relative shrink-0 size-[20px]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <g id="Vector">
              <path clipRule="evenodd" d={isSelectedAndNone || isInterminateAndNone || isSelectedAndSub || isInterminateAndSub ? svgPaths.p7bdbc80 : svgPaths.pd768600} fill="white" fillRule="evenodd" />
              <path clipRule={isSelectedAndIsNoneOrSub ? "evenodd" : undefined} d={type === "Interminate" && ["None", "+Sub"].includes(lable) ? svgPaths.p2be08e40 : isSelectedAndIsNoneOrSub ? svgPaths.p28219700 : svgPaths.p24048d00} fill={state === "Disable" && ((type === "Selected" && lable === "None") || (type === "Interminate" && lable === "None") || (type === "Selected" && lable === "+Sub") || (type === "Interminate" && lable === "+Sub")) ? "var(--fill-0, #B0B0B0)" : "var(--fill-0, #454545)"} fillRule={isSelectedAndIsNoneOrSub ? "evenodd" : undefined} />
            </g>
          </svg>
        </div>
      )}
      {state === "Disable" && lable === "Single" && (
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[12px] text-right whitespace-nowrap">
          <p className="leading-[18px]" dir="rtl">
            {singleLable}
          </p>
        </div>
      )}
      {state === "Enable" && lable === "Single" && ["Selected", "Interminate"].includes(type) && (
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#454545] text-[12px] text-right whitespace-nowrap">
          <p className="leading-[18px]" dir="rtl">
            {singleLable}
          </p>
        </div>
      )}
      {lable === "Single" && ["Selected", "Interminate"].includes(type) && (
        <div className="relative shrink-0 size-[20px]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <g id="Vector">
              <path clipRule="evenodd" d={svgPaths.p7bdbc80} fill="white" fillRule="evenodd" />
              <path clipRule={isSelectedAndSingle ? "evenodd" : undefined} d={type === "Interminate" && lable === "Single" ? svgPaths.p2be08e40 : svgPaths.p28219700} fill={state === "Disable" && lable === "Single" && ["Selected", "Interminate"].includes(type) ? "var(--fill-0, #B0B0B0)" : "var(--fill-0, #454545)"} fillRule={isSelectedAndSingle ? "evenodd" : undefined} />
            </g>
          </svg>
        </div>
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
      {state === "Disable" && type === "Default" && lable === "Single" && (
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="relative size-[20px]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.pd768600} fill="white" fillRule="evenodd" />
                  <path d={svgPaths.p24048d00} fill="var(--fill-0, #B0B0B0)" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      )}
      {state === "Disable" && type === "Default" && lable === "+Sub" && (
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="relative size-[20px]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.pd768600} fill="white" fillRule="evenodd" />
                  <path d={svgPaths.p24048d00} fill="var(--fill-0, #B0B0B0)" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}