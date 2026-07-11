import svgPaths from "./svg-xs4kso7kc8";
type FabProps = {
  className?: string;
  effect?: boolean;
  property1?: "Icon" | "Without Icon";
};

export default function Fab({ className, effect = true, property1 = "Icon" }: FabProps) {
  const isIcon = property1 === "Icon";
  return (
    <div className={className || `bg-[#111] content-stretch flex items-center justify-center py-[4px] relative rounded-[100px] ${property1 === "Icon" && !effect ? "gap-[4px] h-[24px] pl-[8px] pr-[16px]" : property1 === "Icon" && effect ? "drop-shadow-[0px_2px_2px_rgba(0,0,0,0.25)] gap-[4px] h-[24px] pl-[8px] pr-[16px]" : property1 === "Without Icon" && !effect ? "px-[16px]" : "drop-shadow-[0px_2px_2px_rgba(0,0,0,0.25)] px-[16px]"}`}>
      {property1 === "Without Icon" && (
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f6f6f6] text-[12px] text-center whitespace-nowrap">
          <p className="leading-[16px]" dir="auto">
            بازگشت به بالا
          </p>
        </div>
      )}
      {isIcon && (
        <>
          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="Icons/Up 4">
            <div className="absolute flex inset-[33%_21%_33%_17%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                <div className="relative size-full" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.44031 4.07984">
                    <path clipRule="evenodd" d={svgPaths.p122b8040} fill="var(--fill-0, #F6F6F6)" fillRule="evenodd" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f6f6f6] text-[12px] text-center whitespace-nowrap">
            <p className="leading-[16px]" dir="auto">
              بازگشت به بالا
            </p>
          </div>
        </>
      )}
    </div>
  );
}