import svgPaths from "./svg-gmkjykeq8g";
import imgImagePlaceholder from "./3847995363494b762a4485115ac688661b236fcc.png";
type BuildingBlocksNavigationDrawerProps = {
  className?: string;
  type?: "Icon grey" | "Icon+BG 28" | "Icon balck" | "Icon+BG 40" | "Icon+error 40" | "Image+BG 40";
};

function BuildingBlocksNavigationDrawer({ className, type = "Icon balck" }: BuildingBlocksNavigationDrawerProps) {
  const isIconBalckOrIconGrey = ["Icon balck", "Icon grey"].includes(type);
  const isIconBg28 = type === "Icon+BG 28";
  return (
    <div className={className || `relative ${isIconBg28 ? "size-[28px]" : isIconBalckOrIconGrey ? "content-stretch flex h-[46px] items-start justify-end pt-[4px]" : "content-stretch flex gap-[8px] h-[40px] items-start justify-end"}`}>
      {["Image+BG 40", "Icon+error 40", "Icon+BG 40"].includes(type) && (
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="relative size-[40px]" data-name="Background">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
                <path clipRule="evenodd" d={svgPaths.p3a22c800} fill={type === "Icon+error 40" ? "var(--fill-0, #FCDBE0)" : "var(--fill-0, #F6F6F6)"} fillRule="evenodd" id="Background" />
              </svg>
            </div>
          </div>
        </div>
      )}
      {["Icon+error 40", "Icon+BG 40", "Icon balck", "Icon grey"].includes(type) && (
        <div className={`overflow-clip ${isIconBalckOrIconGrey ? "relative shrink-0 size-[20px]" : "-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2"}`} data-name="Blank">
          <div className="absolute inset-[8.33%]" data-name="Union">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
              <g id="Union">
                <path d={svgPaths.p16e87d00} fill="var(--fill-0, #454545)" />
                <path clipRule="evenodd" d={svgPaths.p31bad780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
              </g>
            </svg>
          </div>
        </div>
      )}
      {type === "Image+BG 40" && (
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="Image placeholder">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImagePlaceholder} />
        </div>
      )}
      {isIconBg28 && (
        <>
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
            <path clipRule="evenodd" d={svgPaths.p34ccee00} fill="var(--fill-0, #F6F6F6)" fillRule="evenodd" id="Background" />
          </svg>
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="War">
            <div className="absolute inset-[10.4%_16.14%_8.34%_12.5%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.1255 19.5033">
                <path clipRule="evenodd" d={svgPaths.pa3ed100} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Union" />
              </svg>
            </div>
          </div>
          <div className="absolute bg-[#f01436] bottom-0 right-0 rounded-[874.125px] size-[7px]" data-name="Badge" />
        </>
      )}
    </div>
  );
}
type BadgeProps = {
  className?: string;
  style?: "Dot" | "Text" | "Num";
  type?: "Primary" | "Info" | "Success";
};

function Badge({ className, style = "Text", type = "Primary" }: BadgeProps) {
  const isDot = style === "Dot";
  return (
    <div className={className || `content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] ${style === "Text" && type === "Success" ? "bg-[#02a0a4] flex-col h-[16px] min-w-[16px] pt-[2px] px-[4px]" : style === "Num" && type === "Success" ? "bg-[#02a0a4] flex-col pt-[2px] px-[4px] size-[16px]" : isDot ? "bg-white max-h-[12px] max-w-[12px] min-h-[8px] min-w-[8px]" : style === "Text" && type === "Primary" ? "bg-[#ff3151] flex-col h-[16px] min-w-[16px] pt-[2px] px-[4px]" : style === "Num" && type === "Primary" ? "bg-[#ff3151] flex-col pt-[2px] px-[4px] size-[16px]" : style === "Text" && type === "Info" ? "bg-[#111] flex-col h-[16px] min-w-[16px] pt-[2px] px-[4px]" : "bg-[#111] flex-col pt-[2px] px-[4px] size-[16px]"}`}>
      {["Num", "Text"].includes(style) && (
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[10px] text-center text-ellipsis text-white whitespace-nowrap">
          <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
            {style === "Text" && ["Info", "Success"].includes(type) ? "متن" : style === "Num" ? "1" : "متن"}
          </p>
        </div>
      )}
      {isDot && <div className={`max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] relative rounded-[999px] shrink-0 size-[8px] ${style === "Dot" && type === "Success" ? "bg-[#02a0a4]" : style === "Dot" && type === "Primary" ? "bg-[#ff3151]" : "bg-[#111]"}`} data-name="Badge" />}
    </div>
  );
}
type NavigationDrawerProps = {
  className?: string;
  icon1?: boolean;
  showArrow?: boolean;
  showBadge?: boolean;
  showLabel?: boolean;
  showTitle?: boolean;
  subtitle?: boolean;
  type?: "Standard-Icon";
};

export default function NavigationDrawer({ className, icon1 = true, showArrow = true, showBadge = true, showLabel = true, showTitle = true, subtitle = true, type = "Standard-Icon" }: NavigationDrawerProps) {
  return (
    <div className={className || "content-stretch flex gap-[8px] items-center justify-end max-w-[328px] min-h-[56px] min-w-[250px] px-[12px] py-[8px] relative rounded-[16px] w-[328px]"}>
      {showArrow && (
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Arrow">
          <div className="absolute flex inset-[19%_35%_19%_31%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
              <div className="relative size-full" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.92041 5.43978">
                  <path clipRule="evenodd" d={svgPaths.p2c7a9100} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}
      {showLabel && (
        <div className="bg-[#fff8ed] content-stretch flex gap-[2px] items-center justify-center min-h-[24px] px-[8px] py-[4px] relative rounded-[999px] shrink-0" data-name="Label">
          <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#f7690a] text-[10px] text-right whitespace-nowrap" dir="auto">
            متن آزمایشی
          </p>
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Style=Outline">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <g id="Union">
                  <path d={svgPaths.p1e38e80} fill="var(--fill-0, #F7690A)" />
                  <path clipRule="evenodd" d={svgPaths.p3823e200} fill="var(--fill-0, #F7690A)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      )}
      {showBadge && <Badge className="bg-white content-stretch flex items-center justify-center max-h-[12px] max-w-[12px] min-h-[8px] min-w-[8px] overflow-clip relative rounded-[999px] shrink-0" style="Dot" />}
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[40px] items-center min-w-px relative" data-name="Content">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-end justify-center min-w-px relative" data-name="Text">
          {showTitle && (
            <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[13px] text-right w-full">
              <p className="leading-[20px]" dir="auto">
                عنوان آزمایشی
              </p>
            </div>
          )}
          {subtitle && (
            <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Subtitle">
              <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#454545] text-[12px] text-right">
                <p className="leading-[18px]" dir="auto">
                  متن آزمایشی
                </p>
              </div>
            </div>
          )}
        </div>
        {icon1 && <BuildingBlocksNavigationDrawer className="content-stretch flex gap-[8px] h-[40px] items-start justify-end relative shrink-0" type="Icon+BG 40" />}
      </div>
    </div>
  );
}