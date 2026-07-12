import svgPaths from "./svg-408m73q0gb";
type ChatBubbleProps = {
  className?: string;
  sender?: "User" | "Okala";
};

export default function ChatBubble({ className, sender = "User" }: ChatBubbleProps) {
  const isOkala = sender === "Okala";
  const isUser = sender === "User";
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[328px]"}>
      <div className={`min-w-[100px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-full ${isOkala ? "bg-[#d1d1d1] rounded-br-[16px]" : "bg-white rounded-bl-[16px]"}`} data-name="Content">
        <div className="flex flex-col items-end min-w-[inherit] size-full">
          <div className={`content-stretch flex flex-col gap-[12px] items-end min-w-[inherit] px-[16px] py-[12px] relative size-full ${isOkala ? "" : '[word-break:break-word] font-["Yekan_Bakh_FaNum:Regular",sans-serif] not-italic'}`}>
            {isUser && (
              <>
                <p className="leading-[18px] min-w-[100px] overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-full" dir="auto">
                  این یک متن نمونه از طرف کاربر است که برای تست ظاهر حباب گفتگو قرار داده شده.
                </p>
                <div className="content-stretch flex gap-[4px] items-center justify-end leading-[0] relative shrink-0 text-[#888] text-[10px] w-full whitespace-nowrap" data-name="Date">
                  <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-ellipsis text-right">
                    <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
                      ۱۴۰۲/۱۰/۰۵
                    </p>
                  </div>
                  <div className="flex flex-col justify-center relative shrink-0 text-center">
                    <p className="leading-[14px]" dir="auto">
                      -
                    </p>
                  </div>
                  <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-ellipsis text-right">
                    <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
                      ۲۴:۰۰
                    </p>
                  </div>
                </div>
              </>
            )}
            {isOkala && (
              <>
                <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0 w-full" data-name="Title">
                  <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#232933] text-[12px] text-right w-[280px]" dir="auto">
                    پشتیبانی اُکالا
                  </p>
                  <div className="relative shrink-0 size-[20px]" data-name="Icon">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                      <g id="Icon">
                        <path clipRule="evenodd" d={svgPaths.pa2ebc80} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Shape" />
                        <path d={svgPaths.p234a900} fill="var(--fill-0, white)" id="Vector" />
                      </g>
                    </svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:Regular',sans-serif] leading-[18px] min-w-[100px] not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-full" dir="auto">
                  این متن آزمایشی به عنوان پاسخ پشتیبانی نمایش داده می‌شود. هدف آن فقط بررسی ظاهر و چینش اجزای رابط کاربری است. این نوشته می‌تواند چند خط طولانی‌تر باشد تا حالت چندسطری تست شود.
                  <br aria-hidden />
                  در نسخه نهایی، پیام واقعی پشتیبانی جایگزین این متن خواهد شد.
                </p>
                <div className="[word-break:break-word] content-stretch flex font-['Yekan_Bakh_FaNum:Regular',sans-serif] gap-[4px] items-center justify-end leading-[0] not-italic relative shrink-0 text-[#888] text-[10px] w-full whitespace-nowrap" data-name="Date">
                  <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-ellipsis text-right">
                    <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
                      ۱۴۰۲/۱۰/۰۵
                    </p>
                  </div>
                  <div className="flex flex-col justify-center relative shrink-0 text-center">
                    <p className="leading-[14px]" dir="auto">
                      -
                    </p>
                  </div>
                  <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-ellipsis text-right">
                    <p className="leading-[14px] overflow-hidden text-ellipsis" dir="auto">
                      ۲۴:۰۰
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}