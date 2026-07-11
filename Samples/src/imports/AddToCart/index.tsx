import svgPaths from "./svg-1an0o37t0m";
type AddToCartButtonGroupProps = {
  className?: string;
  state?: "Loading" | "Active" | "Default" | "Deactive";
};

function AddToCartButtonGroup({ className, state = "Default" }: AddToCartButtonGroupProps) {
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
            <div className="-translate-y-1/2 absolute aspect-[40/40] content-stretch flex flex-col gap-[10px] items-center justify-center left-0 max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] right-[55.56%] rounded-[999px] top-1/2" data-name="<Button>">
              <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
                <div className="-scale-y-100 flex-none size-full">
                  <div className="relative size-full" data-name="Button">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                      <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Button" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 overflow-clip p-[2px] size-[20px] top-1/2" data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g id="Union">
                      <path d={svgPaths.p16e87d00} fill="var(--fill-0, #454545)" />
                      <path clipRule="evenodd" d={svgPaths.p31bad780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[10px] items-center justify-center left-[calc(50%+20px)] max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] rounded-[999px] size-[32px] top-1/2" data-name="<Button>">
              <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
                <div className="-scale-y-100 flex-none size-full">
                  <div className="relative size-full" data-name="Button">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                      <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Button" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={`-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 overflow-clip p-[2px] size-[20px] top-1/2 ${state === "Deactive" ? "opacity-50" : ""}`} data-name="Style=Outline">
                <div className="absolute inset-[8.33%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g id="Union">
                      <path d={svgPaths.p16e87d00} fill="var(--fill-0, #454545)" />
                      <path clipRule="evenodd" d={svgPaths.p31bad780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] absolute flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] inset-[18.75%_36.11%] justify-center leading-[0] not-italic text-[#faecee] text-[14px] text-center">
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
type AddToCartProps = {
  className?: string;
  state?: "Default" | "Add One" | "Add Two" | "No More" | "Loading";
};

export default function AddToCart({ className, state = "Default" }: AddToCartProps) {
  const isAddOne = state === "Add One";
  const isNoMore = state === "No More";
  return (
    <div className={className || "h-[32px] relative w-[72px]"}>
      {["Add One", "Add Two", "No More"].includes(state) && (
        <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[72px]" data-name="<Add to Cart button group>">
          <div className="h-[32px] overflow-clip relative shrink-0 w-full" data-name>
            <div className="absolute flex h-[32px] items-center justify-center right-0 top-0 w-[72px]">
              <div className="-scale-y-100 flex-none rotate-90">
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
              </div>
            </div>
            <div className="-translate-y-1/2 absolute aspect-[40/40] content-stretch flex flex-col gap-[10px] items-center justify-center left-0 max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] right-[55.56%] rounded-[999px] top-1/2" data-name="<Button>">
              <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
                <div className="-scale-y-100 flex-none size-full">
                  <div className="relative size-full" data-name="Button">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                      <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Button" />
                    </svg>
                  </div>
                </div>
              </div>
              {["Add Two", "No More"].includes(state) && (
                <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Style=Outline, Type=Symbol">
                  <div className="absolute inset-[47%_23%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.8 1.2">
                      <path clipRule="evenodd" d={svgPaths.pc00500} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              )}
              {isAddOne && (
                <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Style=Outline">
                  <div className="absolute inset-[37.68%_18.06%_8.35%_18.06%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.7773 10.7934">
                      <path clipRule="evenodd" d={svgPaths.p1b7e0e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                  <div className="absolute inset-[24.58%_12.44%_69.17%_12.44%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.0246 1.25">
                      <path clipRule="evenodd" d={svgPaths.p21a9f500} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                  <div className="absolute inset-[10.4%_31.16%_69.17%_31.18%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.53271 4.0845">
                      <path clipRule="evenodd" d={svgPaths.p1796bd80} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[10px] items-center justify-center left-[calc(50%+20px)] max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] rounded-[999px] size-[32px] top-1/2" data-name="<Button>">
              <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
                <div className="-scale-y-100 flex-none size-full">
                  <div className="relative size-full" data-name="Button">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                      <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Button" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={`-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2 ${isNoMore ? "opacity-50" : ""}`} data-name="Style=Outline, Type=Symbol">
                <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.8 10.8">
                    <path d={svgPaths.p26f2d380} fill="var(--fill-0, white)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] absolute flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] inset-[18.75%_36.11%] justify-center leading-[0] not-italic text-[#faecee] text-[14px] text-center">
              <p className="leading-[20px]" dir="auto">
                {isNoMore ? "3" : state === "Add Two" ? "2" : isAddOne ? "1" : ""}
              </p>
            </div>
          </div>
        </div>
      )}
      {["Default", "Loading"].includes(state) && <AddToCartButtonGroup className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[72px]" state={state === "Loading" ? "Loading" : undefined} />}
    </div>
  );
}