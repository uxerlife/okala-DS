import svgPaths from "./svg-2vwia58wdd";
type PriceProps = {
  className?: string;
  amount?: string;
  label?: string;
  type?: "Black-Large" | "Black-Small" | "White-Small" | "White-Large";
  unit?: boolean;
};

function Price({ className, amount = "۱۲,۳۴۵,۰۰۰", label = "تومان", type = "Black-Large", unit = true }: PriceProps) {
  const isWhiteSmallOrWhiteLarge = ["White-Small", "White-Large"].includes(type);
  return (
    <div className={className || "content-stretch flex flex-col items-start justify-center relative"}>
      <div className={`[word-break:break-word] content-stretch flex gap-[2px] items-center leading-[0] not-italic relative shrink-0 text-right whitespace-nowrap ${isWhiteSmallOrWhiteLarge ? "text-white" : ""}`} data-name="Amount">
        {["Black-Small", "Black-Large"].includes(type) && unit && (
          <div className="flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center relative shrink-0 text-[#454545] text-[10px]">
            <p className="leading-[14px]" dir="auto">
              {label}
            </p>
          </div>
        )}
        {isWhiteSmallOrWhiteLarge && unit && (
          <div className="flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center relative shrink-0 text-[10px]">
            <p className="leading-[14px]" dir="auto">
              {label}
            </p>
          </div>
        )}
        {type === "Black-Small" && (
          <div className="flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center relative shrink-0 text-[#111] text-[12px]">
            <p className="leading-[20px]" dir="auto">
              {amount}
            </p>
          </div>
        )}
        {type === "White-Small" && (
          <div className="flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center relative shrink-0 text-[12px]">
            <p className="leading-[20px]" dir="auto">
              {amount}
            </p>
          </div>
        )}
        {type === "Black-Large" && (
          <div className="flex flex-col font-['Yekan_Bakh_FaNum:Bold',sans-serif] justify-center relative shrink-0 text-[#111] text-[15px]">
            <p className="leading-[24px]" dir="auto">
              {amount}
            </p>
          </div>
        )}
        {type === "White-Large" && (
          <div className="flex flex-col font-['Yekan_Bakh_FaNum:Bold',sans-serif] justify-center relative shrink-0 text-[15px]">
            <p className="leading-[24px]" dir="auto">
              {amount}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
type BuildingBlocksTableCulmProps = {
  className?: string;
  boldTitle?: string;
  normalTitle?: string;
  style?: "Bold" | "Normal";
};

function BuildingBlocksTableCulm({ className, boldTitle = "عنوان آزمایشی", normalTitle = "عنوان آزمایشی", style = "Bold" }: BuildingBlocksTableCulmProps) {
  const isBold = style === "Bold";
  const isNormal = style === "Normal";
  return (
    <div className={className || "content-stretch flex flex-col gap-[4px] items-center justify-center relative"}>
      {isNormal && (
        <>
          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#454545] text-[12px] text-right whitespace-nowrap">
            <p className="leading-[18px]" dir="auto">
              {normalTitle}
            </p>
          </div>
          <Price className="content-stretch flex flex-col items-start justify-center relative shrink-0" type="Black-Small" />
        </>
      )}
      {isBold && (
        <>
          <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[12px] text-right whitespace-nowrap">
            <p className="leading-[18px]" dir="auto">
              {boldTitle}
            </p>
          </div>
          <Price className="content-stretch flex flex-col items-start justify-center relative shrink-0" />
        </>
      )}
    </div>
  );
}
type BuildingBlocksTableRowProps = {
  className?: string;
  boldTitle?: string;
  normalTitle?: string;
  style?: "Normal" | "Bold";
};

function BuildingBlocksTableRow({ className, boldTitle = "عنوان آزمایشی", normalTitle = "عنوان آزمایشی", style = "Normal" }: BuildingBlocksTableRowProps) {
  const isNormal = style === "Normal";
  return (
    <div className={className || "content-stretch flex items-center justify-between max-w-[328px] min-w-[300px] relative w-[300px]"}>
      <Price className="content-stretch flex flex-col items-start justify-center relative shrink-0" type={isNormal ? "Black-Small" : undefined} />
      {isNormal && (
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#454545] text-[12px] text-right whitespace-nowrap">
          <p className="leading-[18px]" dir="auto">
            {normalTitle}
          </p>
        </div>
      )}
      {style === "Bold" && (
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[12px] text-right whitespace-nowrap">
          <p className="leading-[18px]" dir="auto">
            {boldTitle}
          </p>
        </div>
      )}
    </div>
  );
}
type TableProps = {
  className?: string;
  direction?: "Vertical";
  icon?: React.ReactNode | null;
  title?: boolean;
  titleIcon?: boolean;
  titleText?: string;
};

export default function Table({ className, direction = "Vertical", icon = null, title = true, titleIcon = true, titleText = "جزئیات پرداخت" }: TableProps) {
  const isVertical = direction === "Vertical";
  return (
    <div className={className || `content-stretch flex relative ${isVertical ? "gap-[16px] items-center justify-between px-[16px] w-fit" : "gap-[8px] items-start justify-end w-[328px]"}`}>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-end justify-center min-w-[220px] relative" data-name="List">
        {title && (
          <div className="content-stretch flex h-[20px] items-center justify-end relative shrink-0 w-full" data-name="Title">
            <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#454545] text-[13px] text-right">
              <p className="leading-[20px]" dir="auto">
                {titleText}
              </p>
            </div>
          </div>
        )}
        <div className="content-stretch flex flex-col gap-[8px] items-end justify-center relative shrink-0 w-full" data-name="Content">
          <BuildingBlocksTableRow className="content-stretch flex items-center justify-between relative shrink-0 w-full" />
          <BuildingBlocksTableRow className="content-stretch flex items-center justify-between relative shrink-0 w-full" />
        </div>
      </div>
      {titleIcon &&
        (icon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Receipt">
            <div className="absolute inset-[11.77%_8.33%_11.77%_10.42%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.25 15.2917">
                <path clipRule="evenodd" d={svgPaths.p3b0bc680} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        ))}
      {isVertical && (
        <>
          <div className="content-stretch flex flex-col gap-[4px] items-center justify-center min-w-[110px] relative shrink-0" data-name="--Building blocks/Table/Culm">
            <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#454545] text-[12px] text-right whitespace-nowrap">
              <p className="leading-[18px]" dir="auto">
                عنوان آزمایشی
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-name="Price">
              <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Amount">
                <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[12px] text-right whitespace-nowrap">
                  <p className="leading-[20px]" dir="auto">
                    ۱۲,۳۴۵,۰۰۰
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex h-[24px] items-center justify-center max-h-px min-h-px shrink-0 w-[24px] relative" style={{ containerType: "size" }}>
            <div className="flex-none h-[100cqw] rotate-90">
              <div className="content-stretch flex flex-col h-full items-center justify-center relative w-[24px]" data-name="Divider-Vertical">
                <div className="h-0 relative shrink-0 w-full" data-name="Divider">
                  <div className="absolute inset-[-0.5px_-2.08%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 1">
                      <path d="M0.5 0.5H24.5" id="Divider" stroke="var(--stroke-0, #F6F6F6)" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <BuildingBlocksTableCulm className="content-stretch flex flex-col gap-[4px] items-center justify-center min-w-[110px] relative shrink-0" style="Normal" />
        </>
      )}
    </div>
  );
}