import svgPaths from "./svg-matump393j";

function Component() {
  return (
    <div className="h-[32px] relative rounded-[999px] shrink-0 w-[72px]" data-name>
      <div className="absolute flex items-center justify-center left-[40px] size-[32px] top-0">
        <div className="-scale-y-100 flex-none">
          <div className="relative size-[32px]" data-name="Button">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
              <path d={svgPaths.p30e0a300} fill="var(--fill-0, white)" id="Button" stroke="var(--stroke-0, #F01436)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute left-[48px] overflow-clip size-[16px] top-[8px]" data-name="Plus">
        <div className="absolute inset-[20.83%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
            <path clipRule="evenodd" d={svgPaths.p3818bcc0} fill="var(--fill-0, #F01436)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function AddToCartButtonGroup() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Add to Cart button group">
      <Component />
    </div>
  );
}