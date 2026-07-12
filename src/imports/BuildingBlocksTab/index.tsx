import svgPaths from "./svg-37hf14x3me";
type TagProps = {
  className?: string;
  size?: "Default";
  style?: "Pill" | "Round";
  type?: "Primary" | "Tertiary" | "Gra" | "Red" | "secondary" | "Tertiary-text2" | "Tertiary- text1" | "Error" | "Gray";
};

function Tag({ className, size = "Default", style = "Pill", type = "Primary" }: TagProps) {
  const isErrorAndRoundAndDefault = type === "Error" && style === "Round" && size === "Default";
  const isPillAndDefaultAndIsTertiaryText1OrTertiaryText2 = style === "Pill" && size === "Default" && ["Tertiary- text1", "Tertiary-text2"].includes(type);
  const isRedAndPillAndDefault = type === "Red" && style === "Pill" && size === "Default";
  const isRoundAndDefaultAndIsPrimaryOrSecondaryOrTertiaryOrGra = style === "Round" && size === "Default" && ["Primary", "secondary", "Tertiary", "Gra"].includes(type);
  const isRoundAndDefaultAndIsSecondaryOrPrimaryOrError = style === "Round" && size === "Default" && ["secondary", "Primary", "Error"].includes(type);
  const isRoundAndDefaultAndIsSecondaryOrPrimaryOrErrorOrTertiaryOrGray = style === "Round" && size === "Default" && ["secondary", "Primary", "Error", "Tertiary", "Gray"].includes(type);
  const isRoundAndDefaultAndIsTertiaryOrGray = style === "Round" && size === "Default" && ["Tertiary", "Gray"].includes(type);
  const isRoundAndDefaultAndIsTertiaryOrGrayOrPrimaryOrSecondaryOr = style === "Round" && size === "Default" && ["Tertiary", "Gray", "Primary", "secondary", "Tertiary", "Gra"].includes(type);
  const isSecondaryAndPillAndDefault = type === "secondary" && style === "Pill" && size === "Default";
  const isTertiaryText2AndPillAndDefault = type === "Tertiary-text2" && style === "Pill" && size === "Default";
  return (
    <div className={className || `relative ${isPillAndDefaultAndIsTertiaryText1OrTertiaryText2 ? "bg-[#f6f6f6] content-stretch flex h-[20px] items-center justify-end px-[8px] py-[4px] rounded-[12px]" : isRoundAndDefaultAndIsPrimaryOrSecondaryOrTertiaryOrGra ? "size-[20px]" : isRoundAndDefaultAndIsSecondaryOrPrimaryOrErrorOrTertiaryOrGray ? "size-[24px]" : isRedAndPillAndDefault ? "bg-[#faecee] content-stretch flex flex-col h-[20px] items-center justify-center min-w-[41px] px-[8px] py-[4px] rounded-[999px] w-[43px]" : isSecondaryAndPillAndDefault ? "bg-[#454545] content-stretch flex flex-col h-[20px] items-center justify-center min-w-[41px] px-[8px] py-[4px] rounded-[999px]" : "bg-[#ff3151] content-stretch flex flex-col h-[20px] items-center justify-center min-w-[41px] px-[8px] py-[2px] rounded-[999px]"}`}>
      {size === "Default" && (["Primary", "secondary"].includes(type) || (type === "Error" && style === "Round") || (type === "Tertiary" && style === "Round") || (type === "Gray" && style === "Round") || (type === "Gra" && style === "Round") || (type === "Tertiary- text1" && style === "Pill") || (type === "Tertiary-text2" && style === "Pill")) && (
        <div aria-hidden={style === "Pill" && size === "Default" && ["Primary", "secondary", "Tertiary- text1", "Tertiary-text2"].includes(type) ? true : undefined} className={`absolute ${isPillAndDefaultAndIsTertiaryText1OrTertiaryText2 ? "border border-solid border-white inset-0 pointer-events-none rounded-[12px]" : isRoundAndDefaultAndIsPrimaryOrSecondaryOrTertiaryOrGra ? "-translate-y-1/2 aspect-[28/28] flex items-center justify-center left-0 right-0 top-1/2" : isRoundAndDefaultAndIsSecondaryOrPrimaryOrErrorOrTertiaryOrGray ? "-translate-x-1/2 -translate-y-1/2 flex items-center justify-center left-1/2 size-[24px] top-1/2" : "border border-solid border-white inset-0 pointer-events-none rounded-[999px]"}`} style={isRoundAndDefaultAndIsPrimaryOrSecondaryOrTertiaryOrGra ? { containerType: "size" } : undefined}>
          {style === "Round" && size === "Default" && ["secondary", "Primary", "Error", "Tertiary", "Gray", "Primary", "secondary", "Tertiary", "Gra"].includes(type) && (
            <div className={`flex-none ${isRoundAndDefaultAndIsPrimaryOrSecondaryOrTertiaryOrGra ? "-rotate-180 -scale-x-100 h-[100cqh] w-[100cqw]" : isRoundAndDefaultAndIsTertiaryOrGray ? "-scale-y-100" : "-scale-y-100 rotate-90"}`}>
              <div className={`relative ${isRoundAndDefaultAndIsPrimaryOrSecondaryOrTertiaryOrGra ? "size-full" : "size-[24px]"}`} data-name="Shape">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isRoundAndDefaultAndIsPrimaryOrSecondaryOrTertiaryOrGra ? "0 0 20 20" : "0 0 24 24"}>
                  <path clipRule={isRoundAndDefaultAndIsTertiaryOrGrayOrPrimaryOrSecondaryOr ? "evenodd" : undefined} d={isRoundAndDefaultAndIsPrimaryOrSecondaryOrTertiaryOrGra ? svgPaths.p2b3948c0 : isRoundAndDefaultAndIsTertiaryOrGray ? svgPaths.p6689c32 : svgPaths.p2b184760} fill={style === "Round" && size === "Default" && ["Gray", "Gra"].includes(type) ? "var(--fill-0, #D1D1D1)" : type === "Tertiary" && style === "Round" && size === "Default" ? "var(--fill-0, #F6F6F6)" : isErrorAndRoundAndDefault ? "var(--fill-0, #CA0B29)" : type === "Primary" && style === "Round" && size === "Default" ? "var(--fill-0, #FF3151)" : "var(--fill-0, #111111)"} fillRule={isRoundAndDefaultAndIsTertiaryOrGrayOrPrimaryOrSecondaryOr ? "evenodd" : undefined} id="Shape" stroke={isRoundAndDefaultAndIsSecondaryOrPrimaryOrError ? "var(--stroke-0, white)" : undefined} strokeLinecap={isRoundAndDefaultAndIsSecondaryOrPrimaryOrError ? "round" : undefined} strokeLinejoin={isRoundAndDefaultAndIsSecondaryOrPrimaryOrError ? "round" : undefined} />
                </svg>
              </div>
            </div>
          )}
        </div>
      )}
      {size === "Default" && (["Primary", "secondary"].includes(type) || (type === "Tertiary" && style === "Round") || (type === "Gray" && style === "Round") || (type === "Gra" && style === "Round") || (type === "Tertiary- text1" && style === "Pill") || (type === "Tertiary-text2" && style === "Pill")) && (
        <div className={`flex justify-center ${isPillAndDefaultAndIsTertiaryText1OrTertiaryText2 ? "items-center relative shrink-0" : type === "Gray" && style === "Round" && size === "Default" ? '-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex-col font-["Yekan_Bakh_FaNum:SemiBold",sans-serif] leading-[0] left-1/2 not-italic text-[#111] text-[12px] text-center top-1/2 w-[18px]' : style === "Round" && size === "Default" && ["Tertiary", "Tertiary", "Gra"].includes(type) ? '-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex-col font-["Yekan_Bakh_FaNum:SemiBold",sans-serif] leading-[0] left-1/2 not-italic text-[#454545] text-[12px] text-center top-1/2 w-[18px]' : style === "Round" && size === "Default" && ["secondary", "Primary", "Primary", "secondary"].includes(type) ? '-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex-col font-["Yekan_Bakh_FaNum:SemiBold",sans-serif] leading-[0] left-1/2 not-italic text-[12px] text-center text-white top-1/2 w-[18px]' : '[word-break:break-word] flex-col font-["Yekan_Bakh_FaNum:SemiBold",sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap'}`}>
          {size === "Default" && (["Primary", "secondary"].includes(type) || (type === "Tertiary" && style === "Round") || (type === "Gray" && style === "Round") || (type === "Gra" && style === "Round")) && (
            <p className="leading-[18px]" dir="auto">
              {style === "Round" && size === "Default" && ["secondary", "Primary", "Tertiary", "Gray", "Primary", "secondary", "Tertiary", "Gra"].includes(type) ? "55" : isSecondaryAndPillAndDefault ? "1234" : "1234"}
            </p>
          )}
          {isPillAndDefaultAndIsTertiaryText1OrTertiaryText2 && (
            <div className="flex-none rotate-180">
              <div className="overflow-clip relative size-[10px]" data-name="Arrow">
                <div className="absolute flex inset-[19%_35%_19%_31%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
                    <div className="relative size-full" data-name="Vector">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.8806 8.15967">
                        <path clipRule="evenodd" d={svgPaths.p36830f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {style === "Pill" && size === "Default" && ["Red", "Tertiary- text1", "Tertiary-text2"].includes(type) && (
        <p className={`[word-break:break-word] not-italic relative shrink-0 ${isTertiaryText2AndPillAndDefault ? 'font-["Yekan_Bakh_FaNum:Regular",sans-serif] leading-[14px] text-[#888] text-[10px] text-right whitespace-nowrap' : type === "Tertiary- text1" && style === "Pill" && size === "Default" ? 'font-["Yekan_Bakh_FaNum:SemiBold",sans-serif] leading-[14px] text-[#454545] text-[10px] text-right whitespace-nowrap' : 'font-["Yekan_Bakh_FaNum:SemiBold",sans-serif] leading-[18px] text-[#f01436] text-[12px] text-center w-full'}`} dir="auto">
          {isPillAndDefaultAndIsTertiaryText1OrTertiaryText2 ? "متن" : isRedAndPillAndDefault ? "1234" : ""}
        </p>
      )}
      {isPillAndDefaultAndIsTertiaryText1OrTertiaryText2 && (
        <p className={`[word-break:break-word] leading-[14px] not-italic relative shrink-0 text-[10px] text-right whitespace-nowrap ${isTertiaryText2AndPillAndDefault ? 'font-["Yekan_Bakh_FaNum:SemiBold",sans-serif] text-[#454545]' : 'font-["Yekan_Bakh_FaNum:Regular",sans-serif] text-[#888]'}`} dir="auto">
          متن
        </p>
      )}
      {isErrorAndRoundAndDefault && (
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="Warning">
          <div className="absolute inset-[11.14%_11.17%_10.86%_10.83%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.72 18.72">
              <path clipRule="evenodd" d={svgPaths.p59b1000} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
type BuildingBlocksTabProps = {
  className?: string;
  description?: string;
  divider?: boolean;
  icon?: boolean;
  icon1?: React.ReactNode | null;
  numTag?: boolean;
  size?: "Small" | "Large" | "+Description";
  state?: "Default-BG" | "Select" | "Default+BG";
  text?: string;
};

export default function BuildingBlocksTab({ className, description = "توضیحات", divider = true, icon = true, icon1 = null, numTag = true, size = "+Description", state = "Default-BG", text = "متن آزمایشی" }: BuildingBlocksTabProps) {
  const isDefaultBgOrDefaultBg = ["Default-BG", "Default+BG"].includes(state);
  const isDescriptionAndSelect = size === "+Description" && state === "Select";
  const isSelect = state === "Select";
  const isSmallAndDefaultBg = size === "Small" && state === "Default+BG";
  return (
    <div className={className || `content-stretch flex gap-[8px] items-center relative ${isSmallAndDefaultBg ? "justify-center" : ""}`}>
      <div className="flex h-[16px] items-center justify-center max-h-px max-w-[16px] min-h-px relative shrink-0 w-px">
        <div className="flex-none rotate-90">
          {divider && (
            <div className="content-stretch flex flex-col h-px items-center justify-center relative w-[16px]" data-name="Divider-Vertical">
              <div className="h-0 relative shrink-0 w-full" data-name="Divider">
                <div className="absolute inset-[-0.5px_-3.13%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 1">
                    <path d="M0.5 0.5H16.5" id="Divider" stroke="var(--stroke-0, #E7E7E7)" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className={`content-stretch flex gap-[4px] justify-center relative rounded-[8px] shrink-0 ${size === "Small" && state === "Select" ? "bg-[#454545] items-center px-[12px] py-[8px]" : size === "Large" && state === "Select" ? "bg-[#454545] items-center px-[16px] py-[12px]" : isDescriptionAndSelect ? "bg-[#454545] items-start px-[16px] py-[8px]" : isSmallAndDefaultBg ? "bg-white items-center px-[12px] py-[8px]" : size === "Large" && state === "Default+BG" ? "bg-white items-center px-[16px] py-[12px]" : size === "+Description" && state === "Default+BG" ? "bg-white items-start px-[16px] py-[8px]" : size === "Small" && state === "Default-BG" ? "items-center px-[12px] py-[8px]" : size === "Large" && state === "Default-BG" ? "items-center px-[16px] py-[12px]" : "items-start px-[16px] py-[8px]"}`} data-name="Content">
        {numTag && <Tag className="relative shrink-0 size-[20px]" style="Round" />}
        <div className={`content-stretch flex flex-col items-end relative shrink-0 ${["Large", "Small"].includes(size) ? "" : "gap-[4px]"}`} data-name="Text">
          {isDefaultBgOrDefaultBg && (
            <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#454545] text-[12px] text-right whitespace-nowrap" dir="auto">
              {text}
            </p>
          )}
          {isSelect && (
            <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[12px] text-right text-white whitespace-nowrap" dir="auto">
              {text}
            </p>
          )}
          {size === "+Description" && (
            <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Description">
              {size === "+Description" && ["Default-BG", "Default+BG"].includes(state) && (
                <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#888] text-[10px] text-right whitespace-nowrap" dir="auto">
                  {description}
                </p>
              )}
              {isDescriptionAndSelect && (
                <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#d1d1d1] text-[10px] text-right whitespace-nowrap" dir="auto">
                  {description}
                </p>
              )}
            </div>
          )}
        </div>
        {isDefaultBgOrDefaultBg && icon && (
          <div className="content-stretch flex items-start justify-end relative shrink-0" data-name="Icon">
            {icon1 || (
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
            )}
          </div>
        )}
        {isSelect && icon && (
          <div className="content-stretch flex flex-col items-end relative shrink-0" data-name="Icon">
            {icon1 || (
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
            )}
          </div>
        )}
      </div>
    </div>
  );
}