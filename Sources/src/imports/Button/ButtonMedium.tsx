import svgPaths from "./svg-fntnkbp6zg";
import type { ButtonProps } from "./types";

export default function ButtonMedium({ className, icon = null, iconOnly = false, label = "عنوان", leftIcon = true, leftIcon1 = null, rightIcon = true, rightIcon1 = null, state = "Default", type = "Primary" }: ButtonProps) {
  const size = "Medium";
  if (type === "Destructive" && size === "Medium" && state === "Disable" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Destructive, Size=Medium, State=Disable, IconOnly=True">
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Link" && size === "Medium" && state === "Disable" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Link, Size=Medium, State=Disable, IconOnly=True">
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Utility" && size === "Medium" && state === "Disable" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Utility, Size=Medium, State=Disable, IconOnly=True">
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Outline" && size === "Medium" && state === "Disable" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Outline, Size=Medium, State=Disable, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #E7E7E7)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Ghost" && size === "Medium" && state === "Disable" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Ghost, Size=Medium, State=Disable, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #E7E7E7)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Tertiary" && size === "Medium" && state === "Disable" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Tertiary, Size=Medium, State=Disable, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #E7E7E7)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Secondary" && size === "Medium" && state === "Disable" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Secondary, Size=Medium, State=Disable, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #E7E7E7)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Primary" && size === "Medium" && state === "Disable" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Primary, Size=Medium, State=Disable, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #E7E7E7)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Destructive" && size === "Medium" && state === "Loading" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Destructive, Size=Medium, State=Loading, IconOnly=True">
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center overflow-clip p-[1.2px] relative shrink-0 size-[24px] z-10" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 12">
              <path d={svgPaths.p39e38380} fill="var(--fill-0, #FCDBE0)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Link" && size === "Medium" && state === "Loading" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Link, Size=Medium, State=Loading, IconOnly=True">
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center overflow-clip p-[1.2px] relative shrink-0 size-[24px] z-10" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 12">
              <path d={svgPaths.p39e38380} fill="var(--fill-0, #FCDBE0)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Utility" && size === "Medium" && state === "Loading" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Utility, Size=Medium, State=Loading, IconOnly=True">
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center overflow-clip p-[1.2px] relative shrink-0 size-[24px] z-10" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 12">
              <path d={svgPaths.p39e38380} fill="var(--fill-0, #FCDBE0)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Outline" && size === "Medium" && state === "Loading" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Outline, Size=Medium, State=Loading, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path d={svgPaths.p2bbcf600} id="Button" stroke="var(--stroke-0, #D1D1D1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 z-10 overflow-clip p-[1.2px] size-[20px] top-1/2" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 10">
              <path d={svgPaths.pe250280} fill="var(--fill-0, #454545)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Ghost" && size === "Medium" && state === "Loading" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Ghost, Size=Medium, State=Loading, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #E7E7E7)" fillOpacity="0.5" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 z-10 overflow-clip p-[1.2px] size-[20px] top-1/2" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 10">
              <path d={svgPaths.pe250280} fill="var(--fill-0, #888888)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Tertiary" && size === "Medium" && state === "Loading" && iconOnly) {
    return (
      <div className={className || "bg-[#faecee] content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Tertiary, Size=Medium, State=Loading, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #FAECEE)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 z-10 overflow-clip p-[1.2px] size-[20px] top-1/2" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 10">
              <path d={svgPaths.pe250280} fill="var(--fill-0, #F01436)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Secondary" && size === "Medium" && state === "Loading" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Secondary, Size=Medium, State=Loading, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 z-10 overflow-clip p-[1.2px] size-[20px] top-1/2" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 10">
              <path d={svgPaths.pe250280} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Primary" && size === "Medium" && state === "Loading" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Primary, Size=Medium, State=Loading, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 z-10 overflow-clip p-[1.2px] size-[20px] top-1/2" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 10">
              <path d={svgPaths.pe250280} fill="var(--fill-0, #FCDBE0)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Destructive" && size === "Medium" && state === "Pressed" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Destructive, Size=Medium, State=Pressed, IconOnly=True">
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Link" && size === "Medium" && state === "Pressed" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Link, Size=Medium, State=Pressed, IconOnly=True">
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #02A0A4)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Utility" && size === "Medium" && state === "Pressed" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Utility, Size=Medium, State=Pressed, IconOnly=True">
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Outline" && size === "Medium" && state === "Pressed" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Outline, Size=Medium, State=Pressed, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path d={svgPaths.p2bbcf600} id="Button" stroke="var(--stroke-0, #6D6D6D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Ghost" && size === "Medium" && state === "Pressed" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Ghost, Size=Medium, State=Pressed, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #E7E7E7)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Tertiary" && size === "Medium" && state === "Pressed" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Tertiary, Size=Medium, State=Pressed, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #FFC1C9)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Secondary" && size === "Medium" && state === "Pressed" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Secondary, Size=Medium, State=Pressed, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #111111)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Primary" && size === "Medium" && state === "Pressed" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Primary, Size=Medium, State=Pressed, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #CA0B29)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Destructive" && size === "Medium" && state === "Default" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Destructive, Size=Medium, State=Default, IconOnly=True">
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Link" && size === "Medium" && state === "Default" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Link, Size=Medium, State=Default, IconOnly=True">
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #02A0A4)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Utility" && size === "Medium" && state === "Default" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col items-center justify-center relative rounded-[999px] size-[20px]"} data-name="Type=Utility, Size=Medium, State=Default, IconOnly=True">
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Outline" && size === "Medium" && state === "Default" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Outline, Size=Medium, State=Default, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path d={svgPaths.p2bbcf600} id="Button" stroke="var(--stroke-0, #D1D1D1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Ghost" && size === "Medium" && state === "Default" && iconOnly) {
    return (
      <div className={className || "bg-[rgba(231,231,231,0.5)] content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Ghost, Size=Medium, State=Default, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #E7E7E7)" fillOpacity="0.5" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Tertiary" && size === "Medium" && state === "Default" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Tertiary, Size=Medium, State=Default, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #FAECEE)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Secondary" && size === "Medium" && state === "Default" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Secondary, Size=Medium, State=Default, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Primary" && size === "Medium" && state === "Default" && iconOnly) {
    return (
      <div className={className || "content-stretch flex flex-col gap-[10px] items-center justify-center max-h-[40px] max-w-[40px] min-h-[32px] min-w-[32px] relative rounded-[999px] size-[32px]"} data-name="Type=Primary, Size=Medium, State=Default, IconOnly=True">
        <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
          <div className="-scale-y-100 flex-none size-full">
            <div className="relative size-full" data-name="Button">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p1b434700} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Button" />
              </svg>
            </div>
          </div>
        </div>
        {icon || (
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="Blank">
            <div className="absolute inset-[8.33%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <g id="Union">
                  <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                  <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  if (type === "Destructive" && size === "Medium" && state === "Disable" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center relative rounded-[999px]"} data-name="Type=Destructive, Size=Medium, State=Disable, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Link" && size === "Medium" && state === "Disable" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center relative rounded-[999px]"} data-name="Type=Link, Size=Medium, State=Disable, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Utility" && size === "Medium" && state === "Disable" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center relative rounded-[999px]"} data-name="Type=Utility, Size=Medium, State=Disable, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Outline" && size === "Medium" && state === "Disable" && !iconOnly) {
    return (
      <div className={className || "bg-[#e7e7e7] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Outline, Size=Medium, State=Disable, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Ghost" && size === "Medium" && state === "Disable" && !iconOnly) {
    return (
      <div className={className || "bg-[#e7e7e7] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Ghost, Size=Medium, State=Disable, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Tertiary" && size === "Medium" && state === "Disable" && !iconOnly) {
    return (
      <div className={className || "bg-[#e7e7e7] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Tertiary, Size=Medium, State=Disable, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Secondary" && size === "Medium" && state === "Disable" && !iconOnly) {
    return (
      <div className={className || "bg-[#e7e7e7] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Secondary, Size=Medium, State=Disable, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Primary" && size === "Medium" && state === "Disable" && !iconOnly) {
    return (
      <div className={className || "bg-[#e7e7e7] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Primary, Size=Medium, State=Disable, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #B0B0B0)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #B0B0B0)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Destructive" && size === "Medium" && state === "Loading" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex items-center justify-center relative rounded-[999px]"} data-name="Type=Destructive, Size=Medium, State=Loading, IconOnly=False">
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center overflow-clip p-[1.2px] relative shrink-0 size-[24px] z-10" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 12">
              <path d={svgPaths.p39e38380} fill="var(--fill-0, #FCDBE0)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Link" && size === "Medium" && state === "Loading" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex items-center justify-center relative rounded-[999px]"} data-name="Type=Link, Size=Medium, State=Loading, IconOnly=False">
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center overflow-clip p-[1.2px] relative shrink-0 size-[24px] z-10" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 12">
              <path d={svgPaths.p39e38380} fill="var(--fill-0, #FCDBE0)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Utility" && size === "Medium" && state === "Loading" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex items-center justify-center relative rounded-[999px]"} data-name="Type=Utility, Size=Medium, State=Loading, IconOnly=False">
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center overflow-clip p-[1.2px] relative shrink-0 size-[24px] z-10" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 12">
              <path d={svgPaths.p39e38380} fill="var(--fill-0, #FCDBE0)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Outline" && size === "Medium" && state === "Loading" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Outline, Size=Medium, State=Loading, IconOnly=False">
        <div aria-hidden className="absolute border border-[#d1d1d1] border-solid inset-0 pointer-events-none rounded-[999px]" />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center z-10 overflow-clip p-[1.2px] relative shrink-0 size-[20px]" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 10">
              <path d={svgPaths.pe250280} fill="var(--fill-0, #454545)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Ghost" && size === "Medium" && state === "Loading" && !iconOnly) {
    return (
      <div className={className || "bg-[rgba(231,231,231,0.5)] content-stretch flex items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Ghost, Size=Medium, State=Loading, IconOnly=False">
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center z-10 overflow-clip p-[1.2px] relative shrink-0 size-[20px]" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 10">
              <path d={svgPaths.pe250280} fill="var(--fill-0, #888888)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Tertiary" && size === "Medium" && state === "Loading" && !iconOnly) {
    return (
      <div className={className || "bg-[#faecee] content-stretch flex items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Tertiary, Size=Medium, State=Loading, IconOnly=False">
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center z-10 overflow-clip p-[1.2px] relative shrink-0 size-[20px]" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 10">
              <path d={svgPaths.pe250280} fill="var(--fill-0, #F01436)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Secondary" && size === "Medium" && state === "Loading" && !iconOnly) {
    return (
      <div className={className || "bg-[#454545] content-stretch flex items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Secondary, Size=Medium, State=Loading, IconOnly=False">
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center z-10 overflow-clip p-[1.2px] relative shrink-0 size-[20px]" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 10">
              <path d={svgPaths.pe250280} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Primary" && size === "Medium" && state === "Loading" && !iconOnly) {
    return (
      <div className={className || "bg-[#f01436] content-stretch flex items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Primary, Size=Medium, State=Loading, IconOnly=False">
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out infinite" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ border: "1px solid white", width: 80, height: 80, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "okala-ripple 1.2s ease-out 0.6s infinite" }} />
        <div className="content-stretch flex items-center justify-center z-10 overflow-clip p-[1.2px] relative shrink-0 size-[20px]" data-name="Okala">
          <div className="absolute bottom-1/4 left-1/4 right-[29.17%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 10">
              <path d={svgPaths.pe250280} fill="var(--fill-0, #FCDBE0)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "Destructive" && size === "Medium" && state === "Pressed" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center relative rounded-[999px]"} data-name="Type=Destructive, Size=Medium, State=Pressed, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f01436] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Link" && size === "Medium" && state === "Pressed" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center relative rounded-[999px]"} data-name="Type=Link, Size=Medium, State=Pressed, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #02A0A4)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#02a0a4] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #02A0A4)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Utility" && size === "Medium" && state === "Pressed" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center relative rounded-[999px]"} data-name="Type=Utility, Size=Medium, State=Pressed, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Outline" && size === "Medium" && state === "Pressed" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Outline, Size=Medium, State=Pressed, IconOnly=False">
        <div aria-hidden className="absolute border border-[#6d6d6d] border-solid inset-0 pointer-events-none rounded-[999px]" />
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Ghost" && size === "Medium" && state === "Pressed" && !iconOnly) {
    return (
      <div className={className || "bg-[#e7e7e7] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Ghost, Size=Medium, State=Pressed, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Tertiary" && size === "Medium" && state === "Pressed" && !iconOnly) {
    return (
      <div className={className || "bg-[#ffc1c9] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Tertiary, Size=Medium, State=Pressed, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f01436] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Secondary" && size === "Medium" && state === "Pressed" && !iconOnly) {
    return (
      <div className={className || "bg-[#111] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Secondary, Size=Medium, State=Pressed, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-right text-white whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Primary" && size === "Medium" && state === "Pressed" && !iconOnly) {
    return (
      <div className={className || "bg-[#ca0b29] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Primary, Size=Medium, State=Pressed, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-right text-white whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Destructive" && size === "Medium" && state === "Default" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center relative rounded-[999px]"} data-name="Type=Destructive, Size=Medium, State=Default, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f01436] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Link" && size === "Medium" && state === "Default" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center relative rounded-[999px]"} data-name="Type=Link, Size=Medium, State=Default, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #02A0A4)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#02a0a4] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #02A0A4)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #02A0A4)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Utility" && size === "Medium" && state === "Default" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center relative rounded-[999px]"} data-name="Type=Utility, Size=Medium, State=Default, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Outline" && size === "Medium" && state === "Default" && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Outline, Size=Medium, State=Default, IconOnly=False">
        <div aria-hidden className="absolute border border-[#d1d1d1] border-solid inset-0 pointer-events-none rounded-[999px]" />
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Ghost" && size === "Medium" && state === "Default" && !iconOnly) {
    return (
      <div className={className || "bg-[rgba(231,231,231,0.5)] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Ghost, Size=Medium, State=Default, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #111111)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #111111)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Tertiary" && size === "Medium" && state === "Default" && !iconOnly) {
    return (
      <div className={className || "bg-[#faecee] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Tertiary, Size=Medium, State=Default, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f01436] text-[13px] text-right whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, #F01436)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, #F01436)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Secondary" && size === "Medium" && state === "Default" && !iconOnly) {
    return (
      <div className={className || "bg-[#454545] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Secondary, Size=Medium, State=Default, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-right text-white whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (type === "Primary" && size === "Medium" && state === "Default" && !iconOnly) {
    return (
      <div className={className || "bg-[#f01436] content-stretch flex gap-[4px] items-center justify-center max-h-[32px] min-h-[32px] min-w-[72px] px-[12px] py-[8px] relative rounded-[999px]"} data-name="Type=Primary, Size=Medium, State=Default, IconOnly=False">
        {leftIcon &&
          (leftIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
        <div className="[word-break:break-word] flex flex-col font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-right text-white whitespace-nowrap">
          <p className="leading-[20px]" dir="auto">
            {label}
          </p>
        </div>
        {rightIcon &&
          (rightIcon1 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Blank">
              <div className="absolute inset-[8.33%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <g id="Union">
                    <path d={svgPaths.p19304180} fill="var(--fill-0, white)" />
                    <path clipRule="evenodd" d={svgPaths.pc61ea00} fill="var(--fill-0, white)" fillRule="evenodd" />
                  </g>
                </svg>
              </div>
            </div>
          ))}
      </div>
    );
  }
  return null;
}
