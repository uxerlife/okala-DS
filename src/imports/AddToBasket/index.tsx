import svgPaths from "./svg-pnfyjphlvy";
type ConnectedButtonGroupProps = {
  className?: string;
  size?: "Medium" | "Small";
  state?: "Loading" | "Default";
};

function ConnectedButtonGroup({ className, size = "Small", state = "Loading" }: ConnectedButtonGroupProps) {
  const isDefault = state === "Default";
  const isMediumAndDefault = size === "Medium" && state === "Default";
  const isMediumAndLoading = size === "Medium" && state === "Loading";
  const isSmallAndDefault = size === "Small" && state === "Default";
  return (
    <div className={className || `content-stretch flex items-center relative ${isSmallAndDefault ? "justify-between max-h-[24px] max-w-[72px] min-h-[24px] min-w-[72px] w-[72px]" : isMediumAndDefault ? "justify-between max-h-[32px] max-w-[90px] min-h-[32px] min-w-[90px] w-[90px]" : isMediumAndLoading ? "justify-center max-h-[32px] max-w-[90px] min-h-[32px] min-w-[90px] w-[90px]" : "justify-center max-h-[24px] max-w-[72px] min-h-[24px] min-w-[72px] w-[72px]"}`}>
      <div className={`content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 ${isSmallAndDefault ? "gap-[10px] max-h-[32px] max-w-[32px] min-h-[24px] min-w-[24px] size-[24px]" : isMediumAndDefault ? "gap-[10px] max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] size-[32px]" : isMediumAndLoading ? "size-[20px]" : "size-[18px]"}`} data-name="<Button>">
        {state === "Loading" && (
          <button className={`-translate-x-1/2 -translate-y-1/2 absolute cursor-pointer left-1/2 top-1/2 ${isMediumAndLoading ? "size-[20px]" : "size-[16px]"}`} data-name="Loading">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[2px] items-center px-px py-[12px] relative size-full">
                <div className="aspect-[6/6] flex-[1_0_0] min-w-px relative">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isMediumAndLoading ? "0 0 4.66667 4.66667" : "0 0 3.33333 3.33333"}>
                    {size === "Small" && state === "Loading" && <ellipse cx="1.66667" cy="1.66667" fill="var(--fill-0, #F01436)" id="Ellipse 1" opacity="0.5" rx="1.66667" ry="1.66667" />}
                    {isMediumAndLoading && <circle cx="2.33333" cy="2.33333" fill="var(--fill-0, #F01436)" id="Ellipse 1" opacity="0.5" r="2.33333" />}
                  </svg>
                </div>
                <div className="aspect-[6/6] flex-[1_0_0] min-w-px relative">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isMediumAndLoading ? "0 0 4.66667 4.66667" : "0 0 3.33333 3.33333"}>
                    <circle cx={isMediumAndLoading ? "2.33333" : "1.66667"} cy={isMediumAndLoading ? "2.33333" : "1.66667"} fill="var(--fill-0, #F01436)" id="Ellipse 2" opacity="0.5" r={isMediumAndLoading ? "2.33333" : "1.66667"} />
                  </svg>
                </div>
                <div className="aspect-[6/6] flex-[1_0_0] min-w-px relative">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isMediumAndLoading ? "0 0 4.66667 4.66667" : "0 0 3.33333 3.33333"}>
                    <circle cx={isMediumAndLoading ? "2.33333" : "1.66667"} cy={isMediumAndLoading ? "2.33333" : "1.66667"} fill="var(--fill-0, #F01436)" id="Ellipse 2" opacity="0.5" r={isMediumAndLoading ? "2.33333" : "1.66667"} />
                  </svg>
                </div>
              </div>
            </div>
          </button>
        )}
        {isDefault && (
          <>
            <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
              <div className="-scale-y-100 flex-none size-full">
                <div className="relative size-full" data-name="Button">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndDefault ? "0 0 24 24" : "0 0 32 32"}>
                    <path clipRule="evenodd" d={isSmallAndDefault ? svgPaths.p6689c32 : svgPaths.p1b434700} fill="var(--fill-0, #FAECEE)" fillRule="evenodd" id="Button" />
                  </svg>
                </div>
              </div>
            </div>
            <div className={`-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 overflow-clip p-[2px] top-1/2 ${isSmallAndDefault ? "size-[16px]" : "size-[20px]"}`} data-name="Style=Outline">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g id="Union">
                    <path d={svgPaths.p16e87d00} fill="var(--fill-0, #454545)" />
                    <path clipRule="evenodd" d={svgPaths.p31bad780} fill="var(--fill-0, #454545)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          </>
        )}
      </div>
      {isDefault && (
        <>
          <div className={`[word-break:break-word] flex flex-col font-["Yekan_Bakh_FaNum:Regular",sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] text-center w-[20px] ${isSmallAndDefault ? "overflow-hidden text-ellipsis whitespace-nowrap" : ""}`}>
            <p className={`leading-[20px] ${isSmallAndDefault ? "overflow-hidden text-ellipsis" : ""}`} dir="auto">
              ۴۴
            </p>
          </div>
          <div className={`content-stretch flex flex-col gap-[10px] items-center justify-center relative rounded-[999px] shrink-0 ${isSmallAndDefault ? "max-h-[32px] max-w-[32px] min-h-[24px] min-w-[24px] size-[24px]" : "max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] size-[32px]"}`} data-name="<Button>">
            <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
              <div className="-scale-y-100 flex-none size-full">
                <div className="relative size-full" data-name="Button">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndDefault ? "0 0 24 24" : "0 0 32 32"}>
                    <path clipRule="evenodd" d={isSmallAndDefault ? svgPaths.p6689c32 : svgPaths.p1b434700} fill="var(--fill-0, #FAECEE)" fillRule="evenodd" id="Button" />
                  </svg>
                </div>
              </div>
            </div>
            <div className={`-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 overflow-clip p-[2px] top-1/2 ${isSmallAndDefault ? "size-[16px]" : "size-[20px]"}`} data-name="Style=Outline">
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
        </>
      )}
    </div>
  );
}
type AddToBasketProps = {
  className?: string;
  size?: "Small" | "Larg";
  state?: "Default" | "Loading" | "Out of Stock" | "No Less" | "No More" | "Add More" | "Add One";
};

export default function AddToBasket({ className, size = "Small", state = "Default" }: AddToBasketProps) {
  const isLargAndOutOfStock = size === "Larg" && state === "Out of Stock";
  const isNoLess = state === "No Less";
  const isNoMore = state === "No More";
  const isOutOfStock = state === "Out of Stock";
  const isSmallAndAddOne = size === "Small" && state === "Add One";
  const isSmallAndDefault = size === "Small" && state === "Default";
  const isSmallAndIsAddMoreOrNoLessOrNoMore = size === "Small" && ["Add More", "No Less", "No More"].includes(state);
  const isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore = size === "Small" && ["Add One", "Add More", "No Less", "No More"].includes(state);
  const isSmallAndIsDefaultOrOutOfStock = size === "Small" && ["Default", "Out of Stock"].includes(state);
  const isSmallAndNoMore = size === "Small" && state === "No More";
  const isSmallAndOutOfStock = size === "Small" && state === "Out of Stock";
  return (
    <div className={className || `relative ${isSmallAndOutOfStock ? "content-stretch flex items-center justify-between max-h-[24px] max-w-[72px] min-h-[24px] min-w-[72px] w-[72px]" : isSmallAndDefault ? "size-[24px]" : isLargAndOutOfStock ? "content-stretch flex items-center justify-between max-h-[32px] max-w-[90px] min-h-[32px] min-w-[90px] w-[90px]" : size === "Larg" && state === "Default" ? "size-[32px]" : size === "Small" && ["Loading", "Add One", "Add More", "No Less", "No More"].includes(state) ? "h-[24px] w-[72px]" : "h-[32px] w-[90px]"}`}>
      {["Add One", "Add More", "No More", "No Less"].includes(state) && (
        <div className={`absolute content-stretch flex items-center justify-between left-0 top-0 ${isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore ? "max-h-[24px] max-w-[72px] min-h-[24px] min-w-[72px] w-[72px]" : "max-h-[32px] max-w-[90px] min-h-[32px] min-w-[90px] w-[90px]"}`} data-name="<Connected button group>">
          <div className={`content-stretch flex flex-col gap-[10px] items-center justify-center relative rounded-[999px] shrink-0 ${size === "Small" && state === "No Less" ? "min-h-[24px] min-w-[24px] size-[24px]" : size === "Small" && ["Add One", "Add More", "No More"].includes(state) ? "max-h-[32px] max-w-[32px] min-h-[24px] min-w-[24px] size-[24px]" : "max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] size-[32px]"}`} data-name="<Button>">
            <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
              <div className="-scale-y-100 flex-none size-full">
                <div className="relative size-full" data-name="Button">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore ? "0 0 24 24" : "0 0 32 32"}>
                    <path clipRule="evenodd" d={isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore ? svgPaths.p6689c32 : svgPaths.p1b434700} fill={isNoLess ? "var(--fill-0, #E7E7E7)" : "var(--fill-0, #FAECEE)"} fillRule="evenodd" id="Button" />
                  </svg>
                </div>
              </div>
            </div>
            {["Add More", "No More", "No Less"].includes(state) && (
              <div className={`-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip top-1/2 ${isSmallAndIsAddMoreOrNoLessOrNoMore ? "size-[16px]" : "size-[20px]"}`} data-name="Style=Outline, Type=Symbol">
                <div className="absolute inset-[47%_23%]" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndIsAddMoreOrNoLessOrNoMore ? "0 0 8.64 0.96" : "0 0 10.8 1.2"}>
                    <path clipRule="evenodd" d={isSmallAndIsAddMoreOrNoLessOrNoMore ? svgPaths.p2ec32cf0 : svgPaths.pc00500} fill={isNoLess ? "var(--fill-0, #B0B0B0)" : "var(--fill-0, #F01436)"} fillRule="evenodd" id="Vector" />
                  </svg>
                </div>
              </div>
            )}
            {state === "Add One" && (
              <div className={`-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip top-1/2 ${isSmallAndAddOne ? "size-[16px]" : "size-[20px]"}`} data-name="Style=Outline">
                <div className="absolute inset-[37.68%_18.06%_8.35%_18.06%]" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndAddOne ? "0 0 10.2218 8.63468" : "0 0 12.7773 10.7934"}>
                    <path clipRule="evenodd" d={isSmallAndAddOne ? svgPaths.pf456400 : svgPaths.p1b7e0e00} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Vector" />
                  </svg>
                </div>
                <div className="absolute inset-[24.58%_12.44%_69.17%_12.44%]" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndAddOne ? "0 0 12.0197 1" : "0 0 15.0246 1.25"}>
                    <path clipRule="evenodd" d={isSmallAndAddOne ? svgPaths.p28f53580 : svgPaths.p21a9f500} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Vector" />
                  </svg>
                </div>
                <div className="absolute inset-[10.4%_31.16%_69.17%_31.18%]" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndAddOne ? "0 0 6.02617 3.2676" : "0 0 7.53271 4.0845"}>
                    <path clipRule="evenodd" d={isSmallAndAddOne ? svgPaths.p33e47600 : svgPaths.p1796bd80} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Vector" />
                  </svg>
                </div>
              </div>
            )}
          </div>
          <div className={`[word-break:break-word] flex flex-col font-["Yekan_Bakh_FaNum:Regular",sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] text-center w-[20px] ${isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore ? "overflow-hidden text-ellipsis whitespace-nowrap" : ""}`}>
            <p className={`leading-[20px] ${isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore ? "overflow-hidden text-ellipsis" : ""}`} dir="auto">
              {isSmallAndNoMore ? "۵" : size === "Small" && ["Add More", "No Less"].includes(state) ? "۲" : isSmallAndAddOne ? "۱" : size === "Larg" && ["Add One", "Add More", "No More", "No Less"].includes(state) ? "۴۴" : ""}
            </p>
          </div>
          <div className={`content-stretch flex flex-col gap-[10px] items-center justify-center relative rounded-[999px] shrink-0 ${isSmallAndNoMore ? "min-h-[24px] min-w-[24px] size-[24px]" : size === "Small" && ["Add One", "Add More", "No Less"].includes(state) ? "max-h-[32px] max-w-[32px] min-h-[24px] min-w-[24px] size-[24px]" : "max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] size-[32px]"}`} data-name="<Button>">
            <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
              <div className="-scale-y-100 flex-none size-full">
                <div className="relative size-full" data-name="Button">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore ? "0 0 24 24" : "0 0 32 32"}>
                    <path clipRule="evenodd" d={isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore ? svgPaths.p6689c32 : svgPaths.p1b434700} fill={isNoMore ? "var(--fill-0, #E7E7E7)" : "var(--fill-0, #FAECEE)"} fillRule="evenodd" id="Button" />
                  </svg>
                </div>
              </div>
            </div>
            <div className={`-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip top-1/2 ${isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore ? "size-[16px]" : "size-[20px]"}`} data-name="Style=Outline, Type=Symbol">
              <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore ? "0 0 8.64 8.64" : "0 0 10.8 10.8"}>
                  <path d={isSmallAndIsAddOneOrAddMoreOrNoLessOrNoMore ? svgPaths.p1bbab800 : svgPaths.p26f2d380} fill={isNoMore ? "var(--fill-0, #B0B0B0)" : "var(--fill-0, #F01436)"} id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}
      {["Default", "Out of Stock"].includes(state) && (
        <div className={`content-stretch flex flex-col gap-[10px] items-center justify-center rounded-[999px] ${isSmallAndOutOfStock ? "max-h-[32px] max-w-[32px] min-h-[24px] min-w-[24px] relative shrink-0 size-[24px]" : isSmallAndDefault ? "absolute left-0 max-h-[32px] max-w-[32px] min-h-[24px] min-w-[24px] size-[24px] top-0" : isLargAndOutOfStock ? "max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative shrink-0 size-[32px]" : "absolute left-0 max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] size-[32px] top-0"}`} data-name="<Button>">
          <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
            <div className="-scale-y-100 flex-none size-full">
              <div className="relative size-full" data-name="Button">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndIsDefaultOrOutOfStock ? "0 0 24 24" : "0 0 32 32"}>
                  <path clipRule="evenodd" d={isSmallAndIsDefaultOrOutOfStock ? svgPaths.p6689c32 : svgPaths.p1b434700} fill="var(--fill-0, #FAECEE)" fillRule="evenodd" id="Button" />
                </svg>
              </div>
            </div>
          </div>
          {state === "Default" && (
            <div className={`-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip top-1/2 ${isSmallAndDefault ? "size-[16px]" : "size-[20px]"}`} data-name="Style=Outline, Type=Symbol">
              <div className="absolute bottom-[24%] left-[21%] right-1/4 top-[22%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndDefault ? "0 0 8.64 8.64" : "0 0 10.8 10.8"}>
                  <path d={isSmallAndDefault ? svgPaths.p1bbab800 : svgPaths.p26f2d380} fill="var(--fill-0, #F01436)" id="Vector" />
                </svg>
              </div>
            </div>
          )}
          {isOutOfStock && (
            <div className={`-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip top-1/2 ${isSmallAndOutOfStock ? "size-[16px]" : "size-[20px]"}`} data-name="Style=Outline">
              <div className="absolute inset-[37.68%_18.06%_8.35%_18.06%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndOutOfStock ? "0 0 10.2218 8.63468" : "0 0 12.7773 10.7934"}>
                  <path clipRule="evenodd" d={isSmallAndOutOfStock ? svgPaths.pf456400 : svgPaths.p1b7e0e00} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Vector" />
                </svg>
              </div>
              <div className="absolute inset-[24.58%_12.44%_69.17%_12.44%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndOutOfStock ? "0 0 12.0197 1" : "0 0 15.0246 1.25"}>
                  <path clipRule="evenodd" d={isSmallAndOutOfStock ? svgPaths.p28f53580 : svgPaths.p21a9f500} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Vector" />
                </svg>
              </div>
              <div className="absolute inset-[10.4%_31.16%_69.17%_31.18%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={isSmallAndOutOfStock ? "0 0 6.02617 3.2676" : "0 0 7.53271 4.0845"}>
                  <path clipRule="evenodd" d={isSmallAndOutOfStock ? svgPaths.p33e47600 : svgPaths.p1796bd80} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Vector" />
                </svg>
              </div>
            </div>
          )}
        </div>
      )}
      {state === "Loading" && <ConnectedButtonGroup className={`absolute content-stretch flex items-center justify-center left-0 top-0 ${size === "Small" && state === "Loading" ? "max-h-[24px] max-w-[72px] min-h-[24px] min-w-[72px] w-[72px]" : "max-h-[32px] max-w-[90px] min-h-[32px] min-w-[90px] w-[90px]"}`} size={size === "Larg" && state === "Loading" ? "Medium" : undefined} />}
      {isOutOfStock && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#b0b0b0] text-[12px] whitespace-nowrap" dir="auto">
          ناموجود
        </p>
      )}
    </div>
  );
}