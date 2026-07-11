import svgPaths from "./svg-ux156cbu3u";
type AddToCartButtonGroupProps = {
  className?: string;
  state?: "Loading" | "Active" | "Default" | "Deactive";
};

export default function AddToCartButtonGroup({ className, state = "Default" }: AddToCartButtonGroupProps) {
  const isActiveOrDeactive = ["Active", "Deactive"].includes(state);
  const isActiveOrDeactiveOrLoading = ["Active", "Deactive", "Loading"].includes(state);
  const isDefault = state === "Default";
  const isLoading = state === "Loading";
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[72px]"}>
      <div className={`h-[32px] relative shrink-0 ${isLoading ? "w-[72px]" : isActiveOrDeactive ? "overflow-clip w-full" : "rounded-[999px] w-[72px]"}`} data-name>
        <div className={`absolute flex items-center justify-center top-0 ${isActiveOrDeactiveOrLoading ? "h-[32px] right-0 w-[72px]" : "left-[40px] size-[32px]"}`}>
          <div className={`-scale-y-100 flex-none ${isActiveOrDeactiveOrLoading ? "rotate-90" : ""}`}>
            {isActiveOrDeactiveOrLoading && (
              <div className="h-[72px] relative w-[32px]" data-name="Stroke">
                <div className="absolute inset-[-6.94%_-15.63%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 82">
                    <g filter="url(#filter0_d_79_1082)" id="Stroke">
                      <path clipRule="evenodd" d={svgPaths.p3f049500} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                    </g>
                    <defs>
                      <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="82" id="filter0_d_79_1082" width="42" x="0" y="0">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                        <feOffset />
                        <feGaussianBlur stdDeviation="2.5" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.0666667 0 0 0 0 0.0666667 0 0 0 0 0.0666667 0 0 0 0.1 0" />
                        <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_79_1082" />
                        <feBlend in="SourceGraphic" in2="effect1_dropShadow_79_1082" mode="normal" result="shape" />
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
            )}
            {isDefault && (
              <div className="relative size-[32px]" data-name="Button">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                  <path d={svgPaths.p30e0a300} fill="var(--fill-0, white)" id="Button" stroke="var(--stroke-0, #F01436)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>
            )}
          </div>
        </div>
        {isActiveOrDeactive && (
          <>
            <div className="-translate-y-1/2 absolute aspect-[40/40] content-stretch flex flex-col gap-[10px] items-center justify-center left-0 max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] right-[55.56%] rounded-[999px] top-1/2" data-name="Button">
              <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
                <div className="-scale-y-100 flex-none size-full">
                  <div className="relative size-full" data-name="Button">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                      <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Button" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                    <g id="Union">
                      <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                      <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[10px] items-center justify-center left-[calc(50%+20px)] max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] rounded-[999px] size-[32px] top-1/2" data-name="Button">
              <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
                <div className="-scale-y-100 flex-none size-full">
                  <div className="relative size-full" data-name="Button">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                      <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Button" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={`-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2 ${state === "Deactive" ? "opacity-50" : ""}`} data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                    <g id="Union">
                      <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                      <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] absolute flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] inset-[18.75%_36.11%] justify-center leading-[0] not-italic text-[14px] text-center text-white">
              <p className="leading-[20px]" dir="auto">
                ۴۴
              </p>
            </div>
          </>
        )}
        {isDefault && (
          <div className="absolute left-[48px] overflow-clip size-[16px] top-[8px]" data-name="Plus">
            <div className="absolute inset-[20.83%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
                <path clipRule="evenodd" d={svgPaths.p3818bcc0} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        )}
        {isLoading && (
          <button className="-translate-y-1/2 absolute block cursor-pointer h-[6px] left-[33.33%] right-[33.33%] top-1/2" data-name="Loading">
            <div className="absolute left-0 size-[6px] top-0">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                <circle cx="3" cy="3" fill="var(--fill-0, #FAECEE)" id="Ellipse 1" opacity="0.5" r="3" />
              </svg>
            </div>
            <div className="absolute left-[9px] size-[6px] top-0">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                <circle cx="3" cy="3" fill="var(--fill-0, #FAECEE)" id="Ellipse 2" opacity="0.5" r="3" />
              </svg>
            </div>
            <div className="absolute left-[18px] size-[6px] top-0">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                <circle cx="3" cy="3" fill="var(--fill-0, #FAECEE)" id="Ellipse 2" opacity="0.5" r="3" />
              </svg>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}