import svgPaths from "./svg-yl3txqjfef";

export default function Button() {
  return (
    <div className="bg-[#f01436] content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative rounded-[999px] size-full" data-name="Button">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outline">
        <div className="absolute inset-[8.33%]" data-name="Union">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <g id="Union">
              <path d={svgPaths.p16e87d00} fill="var(--fill-0, white)" />
              <path clipRule="evenodd" d={svgPaths.p31bad780} fill="var(--fill-0, white)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-right text-white whitespace-nowrap">
        <p className="leading-[20px]" dir="auto">
          عنوان
        </p>
      </div>
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outline">
        <div className="absolute inset-[8.33%]" data-name="Union">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <g id="Union">
              <path d={svgPaths.p16e87d00} fill="var(--fill-0, white)" />
              <path clipRule="evenodd" d={svgPaths.p31bad780} fill="var(--fill-0, white)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}