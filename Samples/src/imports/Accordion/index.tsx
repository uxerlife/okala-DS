import svgPaths from "./svg-62gg2kerxa";
type ArrowProps = {
  className?: string;
  direction?: "Down" | "Left" | "Right" | "Up";
  sryle?: "Bold" | "Outline";
  type?: "Symbol" | "Round" | "Line" | "RoundLine" | "Triangle" | "Play";
};

function Arrow({ className, direction = "Down", sryle = "Outline", type = "Symbol" }: ArrowProps) {
  if (sryle === "Bold" && type === "Symbol" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Symbol, Direction=Down">
        <div className="absolute inset-[32%_19%_32%_17%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.3598 8.64015">
            <path clipRule="evenodd" d={svgPaths.p2f01a300} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Symbol" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Symbol, Direction=Up">
        <div className="absolute flex inset-[33%_21%_33%_17%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.8806 8.15967">
                <path clipRule="evenodd" d={svgPaths.p36830f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Symbol" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Symbol, Direction=Up">
        <div className="absolute flex inset-[32%_19%_32%_17%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.3598 8.64015">
                <path clipRule="evenodd" d={svgPaths.p2f01a300} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Symbol" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Symbol, Direction=Right">
        <div className="absolute flex inset-[19%_35%_19%_31%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.8806 8.15967">
                <path clipRule="evenodd" d={svgPaths.p36830f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Symbol" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Symbol, Direction=Right">
        <div className="absolute flex inset-[18%_33%_18%_31%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.3598 8.64015">
                <path clipRule="evenodd" d={svgPaths.p2f01a300} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Symbol" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Symbol, Direction=Left">
        <div className="absolute flex inset-[19%_35%_19%_31%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.8806 8.15967">
                <path clipRule="evenodd" d={svgPaths.p36830f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Symbol" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Symbol, Direction=Left">
        <div className="absolute flex inset-[18%_33%_18%_31%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.3598 8.64015">
                <path clipRule="evenodd" d={svgPaths.p2f01a300} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Round" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Round, Direction=Down">
        <div className="absolute inset-[10%_12%_10%_8%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 19.2">
            <g id="Vector">
              <path d={svgPaths.p120ec900} fill="var(--fill-0, #454545)" />
              <path clipRule="evenodd" d={svgPaths.p390fdb80} fill="var(--fill-0, #454545)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Round" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Round, Direction=Down">
        <div className="absolute inset-[11%_12%_11%_10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.72 18.72">
            <path clipRule="evenodd" d={svgPaths.p2245ba80} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Round" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Round, Direction=Up">
        <div className="absolute inset-[10%_12%_10%_8%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 19.2">
            <g id="Vector">
              <path d={svgPaths.p30333df2} fill="var(--fill-0, #454545)" />
              <path clipRule="evenodd" d={svgPaths.p390fdb80} fill="var(--fill-0, #454545)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Round" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Round, Direction=Up">
        <div className="absolute flex inset-[11%_12%_11%_10%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.72 18.72">
                <path clipRule="evenodd" d={svgPaths.p2245ba80} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Round" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Round, Direction=Right">
        <div className="absolute inset-[10%_12%_10%_8%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 19.2">
            <g id="Vector">
              <path d={svgPaths.p301b1080} fill="var(--fill-0, #454545)" />
              <path clipRule="evenodd" d={svgPaths.p390fdb80} fill="var(--fill-0, #454545)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Round" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Round, Direction=Right">
        <div className="absolute flex inset-[11%_12%_11%_10%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.72 18.72">
                <path clipRule="evenodd" d={svgPaths.p2245ba80} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Round" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Round, Direction=Left">
        <div className="absolute inset-[10%_12%_10%_8%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 19.2">
            <g id="Vector">
              <path d={svgPaths.pfc0fa00} fill="var(--fill-0, #454545)" />
              <path clipRule="evenodd" d={svgPaths.p390fdb80} fill="var(--fill-0, #454545)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Round" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Round, Direction=Left">
        <div className="absolute flex inset-[11%_12%_11%_10%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.72 18.72">
                <path clipRule="evenodd" d={svgPaths.p2245ba80} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Line" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Line, Direction=Down">
        <div className="absolute inset-[17%_24.9%_17%_20.9%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.0062 15.8404">
            <path d={svgPaths.p23d8fe80} fill="var(--fill-0, #454545)" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Line" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Line, Direction=Down">
        <div className="absolute inset-[16%_22.9%_16%_20.9%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.488 16.32">
            <path clipRule="evenodd" d={svgPaths.p2a896520} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Line" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Line, Direction=Up">
        <div className="absolute flex inset-[17%_24.9%_17%_20.9%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.0062 15.8404">
                <path d={svgPaths.p23d8fe80} fill="var(--fill-0, #454545)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Line" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Line, Direction=Up">
        <div className="absolute flex inset-[16%_22.9%_16%_20.9%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.488 16.32">
                <path clipRule="evenodd" d={svgPaths.p2a896520} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Line" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Line, Direction=Right">
        <div className="absolute flex inset-[22.9%_19%_22.9%_15%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.0062 15.8404">
                <path d={svgPaths.p23d8fe80} fill="var(--fill-0, #454545)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Line" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Line, Direction=Right">
        <div className="absolute flex inset-[21.9%_17%_21.9%_15%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.488 16.32">
                <path clipRule="evenodd" d={svgPaths.p2a896520} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Line" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Line, Direction=Left">
        <div className="absolute flex inset-[22.9%_19%_22.9%_15%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.0062 15.8404">
                <path d={svgPaths.p23d8fe80} fill="var(--fill-0, #454545)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Line" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Line, Direction=Left">
        <div className="absolute flex inset-[21.9%_17%_21.9%_15%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.488 16.32">
                <path clipRule="evenodd" d={svgPaths.p2a896520} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "RoundLine" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=RoundLine, Direction=Down">
        <div className="absolute inset-[10%_12%_10%_8%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 19.2">
            <g id="Vector">
              <path d={svgPaths.p5cb8d80} fill="var(--fill-0, #454545)" />
              <path clipRule="evenodd" d={svgPaths.p390fdb80} fill="var(--fill-0, #454545)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "RoundLine" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=RoundLine, Direction=Down">
        <div className="absolute inset-[11%_12%_11%_10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.72 18.72">
            <path clipRule="evenodd" d={svgPaths.p2b2cb700} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "RoundLine" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=RoundLine, Direction=Up">
        <div className="absolute inset-[10%_12%_10%_8%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 19.2">
            <g id="Vector">
              <path d={svgPaths.p35a1c500} fill="var(--fill-0, #454545)" />
              <path clipRule="evenodd" d={svgPaths.p390fdb80} fill="var(--fill-0, #454545)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "RoundLine" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=RoundLine, Direction=Up">
        <div className="absolute flex inset-[11%_12%_11%_10%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.72 18.72">
                <path clipRule="evenodd" d={svgPaths.p2b2cb700} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "RoundLine" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=RoundLine, Direction=Right">
        <div className="absolute inset-[10%_12%_10%_8%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 19.2">
            <g id="Vector">
              <path d={svgPaths.p309a4e70} fill="var(--fill-0, #454545)" />
              <path clipRule="evenodd" d={svgPaths.p390fdb80} fill="var(--fill-0, #454545)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "RoundLine" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=RoundLine, Direction=Right">
        <div className="absolute flex inset-[11%_12%_11%_10%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.72 18.72">
                <path clipRule="evenodd" d={svgPaths.p2b2cb700} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "RoundLine" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=RoundLine, Direction=Left">
        <div className="absolute inset-[10%_12%_10%_8%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 19.2">
            <g id="Vector">
              <path d={svgPaths.p2f35a300} fill="var(--fill-0, #454545)" />
              <path clipRule="evenodd" d={svgPaths.p390fdb80} fill="var(--fill-0, #454545)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "RoundLine" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=RoundLine, Direction=Left">
        <div className="absolute flex inset-[11%_12%_11%_10%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.72 18.72">
                <path clipRule="evenodd" d={svgPaths.p2b2cb700} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Triangle" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Triangle, Direction=Down">
        <div className="absolute inset-[13.78%_30.42%_13.78%_26.42%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3563 17.3848">
            <path clipRule="evenodd" d={svgPaths.p208c73f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Triangle" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Triangle, Direction=Down">
        <div className="absolute inset-[13.29%_30.43%_13.29%_26.42%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3572 17.6189">
            <path clipRule="evenodd" d={svgPaths.p28aa10f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Triangle" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Triangle, Direction=Up">
        <div className="absolute flex inset-[13.78%_30.42%_13.78%_26.42%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3563 17.3848">
                <path clipRule="evenodd" d={svgPaths.p208c73f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Triangle" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Triangle, Direction=Up">
        <div className="absolute flex inset-[13.29%_30.43%_13.29%_26.42%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3572 17.6189">
                <path clipRule="evenodd" d={svgPaths.p28aa10f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Triangle" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Triangle, Direction=Right">
        <div className="absolute flex inset-[28.42%_15.78%_28.42%_11.78%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3563 17.3848">
                <path clipRule="evenodd" d={svgPaths.p208c73f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Triangle" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Triangle, Direction=Right">
        <div className="absolute flex inset-[28.42%_14.29%_28.42%_12.29%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3572 17.6189">
                <path clipRule="evenodd" d={svgPaths.p28aa10f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Triangle" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Triangle, Direction=Left">
        <div className="absolute flex inset-[28.42%_15.78%_28.42%_11.78%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3563 17.3848">
                <path clipRule="evenodd" d={svgPaths.p208c73f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Triangle" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Triangle, Direction=Left">
        <div className="absolute flex inset-[28.42%_14.29%_28.42%_12.29%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3572 17.6189">
                <path clipRule="evenodd" d={svgPaths.p28aa10f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Play" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Play, Direction=Down">
        <div className="absolute inset-[29.17%_29.17%_33.33%_29.17%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 9">
            <path clipRule="evenodd" d={svgPaths.p346e4f00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Play" && direction === "Down") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Play, Direction=Down">
        <div className="absolute inset-[29.17%_29.17%_33.33%_29.17%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 9">
            <path clipRule="evenodd" d={svgPaths.pd3d8c00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Play" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Play, Direction=Left">
        <div className="absolute inset-[29.17%_29.17%_29.17%_33.33%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 10">
            <path clipRule="evenodd" d={svgPaths.p1fea4d00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Play" && direction === "Left") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Play, Direction=Left">
        <div className="absolute inset-[29.17%_29.17%_29.17%_33.33%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 10">
            <path clipRule="evenodd" d={svgPaths.p39959100} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Play" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Play, Direction=Right">
        <div className="absolute inset-[29.17%_29.17%_29.17%_33.33%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 10">
            <path clipRule="evenodd" d={svgPaths.p1dd32e00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Play" && direction === "Right") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Play, Direction=Right">
        <div className="absolute inset-[29.17%_29.17%_29.17%_33.33%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 10">
            <path clipRule="evenodd" d={svgPaths.p3871c600} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Bold" && type === "Play" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Bold, Type=Play, Direction=Up">
        <div className="absolute inset-[29.17%_29.17%_33.33%_29.17%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 9">
            <path clipRule="evenodd" d={svgPaths.p14847a00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  if (sryle === "Outline" && type === "Play" && direction === "Up") {
    return (
      <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Play, Direction=Up">
        <div className="absolute inset-[29.17%_29.17%_33.33%_29.17%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 9">
            <path clipRule="evenodd" d={svgPaths.p3146bf00} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    );
  }
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-name="Sryle=Outline, Type=Symbol, Direction=Down">
      <div className="absolute inset-[33%_21%_33%_17%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.8806 8.15967">
          <path clipRule="evenodd" d={svgPaths.p36830f0} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
    </div>
  );
}
type AccordionProps = {
  className?: string;
  state?: "Open" | "Close";
};

export default function Accordion({ className, state = "Close" }: AccordionProps) {
  const isClose = state === "Close";
  const isOpen = state === "Open";
  return (
    <div className={className || "bg-white content-stretch flex flex-col gap-[8px] items-end justify-center min-h-[56px] p-[12px] relative rounded-[12px] w-[328px]"}>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Title">
        {isOpen && (
          <>
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Arrow">
              <div className="absolute flex inset-[33%_21%_33%_17%] items-center justify-center" style={{ containerType: "size" }}>
                <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                  <div className="relative size-full" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.92041 5.43978">
                      <path clipRule="evenodd" d={svgPaths.p2c7a9100} fill="var(--fill-0, #454545)" fillRule="evenodd" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[20px] min-w-px not-italic overflow-hidden relative text-[#111] text-[13px] text-ellipsis text-right" dir="auto">
              متن آزمایشی
            </p>
          </>
        )}
        {isClose && (
          <>
            <Arrow className="overflow-clip relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] flex-[1_0_0] font-['Yekan_Bakh_FaNum:SemiBold',sans-serif] leading-[20px] min-w-px not-italic overflow-hidden relative text-[#111] text-[13px] text-ellipsis text-right" dir="auto">
              متن آزمایشی
            </p>
          </>
        )}
      </div>
      {isOpen && (
        <p className="[word-break:break-word] font-['Yekan_Bakh_FaNum',sans-serif] font-normal leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#454545] text-[12px] text-ellipsis text-right w-full" dir="auto">
          لازم است هنگام دریافت سفارش، موارد عدم تطابق کالاهای دریافتی با اقلام سفارش‌گذاری شده، ناقص بودن سفارش و مغایرت اقلام دریافتی با تعداد کالاهای داخل فاکتور، توسط مشتری بررسی شود. در صورت وجود مشکل پس از بررسی اولیه سفارش، حداکثر تا ۲۴ ساعت پس از دریافت آن می توانید از طریق جزئیات سفارش، بخش پشتیبانی اقدام به ثبت مشکل نمایید یا با پشتیبانی اُکالا تماس بگیرید.در صورتی که بیش از یک قلم کالا مشکل دارد، حتما همان بار اول تمامی اقلام در اپلیکیشن ثبت گردد یا در همان تماس اول، تمامی موارد به مرکز تماس اعلام شود.
        </p>
      )}
    </div>
  );
}