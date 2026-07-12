import svgPaths from "./svg-8ythmsre16";
type BuildingBlocksNavigationBarsProps = {
  className?: string;
  state?: "Active" | "Default";
};

function BuildingBlocksNavigationBars({ className, state = "Active" }: BuildingBlocksNavigationBarsProps) {
  const isDefault = state === "Default";
  return (
    <div className={className || "content-stretch flex items-center justify-center px-[32px] py-[6px] relative w-[88px]"}>
      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0" data-name="Contents">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Blank">
          {state === "Active" && (
            <div className="absolute inset-[8.33%]" data-name="Subtract">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <g id="Subtract">
                  <path d={svgPaths.p3b280a80} fill="var(--fill-0, #F01436)" />
                  <path d={svgPaths.p1af8a900} fill="var(--fill-0, #F01436)" />
                  <path d={svgPaths.p292bbc00} fill="var(--fill-0, #F01436)" />
                  <path d={svgPaths.p7684b80} fill="var(--fill-0, #F01436)" />
                </g>
              </svg>
            </div>
          )}
          {isDefault && (
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <g id="Union">
                  <path d={svgPaths.p16e87d00} fill="var(--fill-0, #888888)" />
                  <path clipRule="evenodd" d={svgPaths.p31bad780} fill="var(--fill-0, #888888)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          )}
        </div>
        <div className={`[word-break:break-word] flex flex-col font-["Yekan_Bakh_FaNum:Regular",sans-serif] justify-center leading-[0] max-w-[80px] not-italic relative shrink-0 text-[11px] text-center whitespace-nowrap ${isDefault ? "text-[#888]" : "text-[#454545]"}`}>
          <p className="leading-[16px]" dir="auto">
            متن
          </p>
        </div>
      </div>
    </div>
  );
}
type NavigationBarsProps = {
  className?: string;
  type?: "Profile";
};

export default function NavigationBars({ className, type = "Profile" }: NavigationBarsProps) {
  return (
    <div className={className || "bg-white content-stretch flex gap-[8px] h-[72px] items-center justify-center p-[8px] relative w-[360px]"}>
      <div aria-hidden className="absolute border-[#e7e7e7] border-solid border-t inset-0 pointer-events-none" />
      <BuildingBlocksNavigationBars className="flex-[1_0_0] min-w-px relative" state="Default" />
      <BuildingBlocksNavigationBars className="flex-[1_0_0] min-w-px relative" state="Default" />
      <BuildingBlocksNavigationBars className="flex-[1_0_0] min-w-px relative" state="Default" />
      <BuildingBlocksNavigationBars className="flex-[1_0_0] min-w-px relative" />
    </div>
  );
}