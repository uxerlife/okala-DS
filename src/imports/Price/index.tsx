type PriceProps = {
  className?: string;
  amount?: string;
  label?: string;
  type?: "Black-Large" | "Black-Small" | "White-Small" | "White-Large";
  unit?: boolean;
};

export default function Price({ className, amount = "۱۲,۳۴۵,۰۰۰", label = "تومان", type = "Black-Large", unit = true }: PriceProps) {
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