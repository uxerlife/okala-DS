import svgPaths from "./svg-s8l4fpymos";
type PromoTagProps = {
  className?: string;
  size?: "Medium" | "Large";
};

export default function PromoTag({ className, size = "Large" }: PromoTagProps) {
  const isMedium = size === "Medium";
  return (
    <div className={className || `h-[32px] overflow-clip relative rounded-bl-[12px] ${isMedium ? "w-[103px]" : "w-[129px]"}`} style={isMedium ? { backgroundImage: "linear-gradient(-0.464464deg, rgb(246, 246, 246) 36.283%, rgba(246, 246, 246, 0) 95.673%)" } : { backgroundImage: "linear-gradient(-0.370854deg, rgb(246, 246, 246) 36.283%, rgba(246, 246, 246, 0) 95.673%)" }}>
      <div className="absolute content-stretch flex items-end left-[6px] overflow-clip top-[10px] w-[32px]" data-name="Speaker megaphone">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Blank">
          <div className="absolute inset-[8.33%]" data-name="Union">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
              <g id="Union">
                <path d={svgPaths.p2e9c8780} fill="var(--fill-0, #888888)" />
                <path clipRule="evenodd" d={svgPaths.p1b8c3780} fill="var(--fill-0, #888888)" fillRule="evenodd" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}