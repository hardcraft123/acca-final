import type { ReactNode } from "react";
import usePinnedScrollReveal from "./usePinnedScrollReveal";
import finance1 from "../../assets/icons/finance1.svg";
import finance2 from "../../assets/icons/finance2.svg";
import finance3 from "../../assets/icons/finance3.svg";
import finance4 from "../../assets/icons/finance4.svg";
import finance5 from "../../assets/icons/finance5.svg";
import finance6 from "../../assets/icons/finance6.svg";
import finance7 from "../../assets/icons/finance7.svg";
import finance8 from "../../assets/icons/finance8.svg";

// Placeholder icons: replace with the original SVGs later.
// Order is clockwise, starting from the top.
const drivers: { label: ReactNode; icon: ReactNode }[] = [
  { label: <>Role of<br />professions</>, icon: <img src={finance1} alt="" /> },
  { label: <>Societal<br />expectations</>, icon: <img src={finance2} alt="" /> },
  { label: <>Personal<br />expectations</>, icon: <img src={finance3} alt="" /> },
  { label: <>Sustainable<br />world</>, icon: <img src={finance4} alt="" /> },
  { label: "Technology", icon: <img src={finance5} alt="" /> },
  { label: "Demographics", icon: <img src={finance6} alt="" /> },
  { label: <>Enforced<br />changes</>, icon: <img src={finance7} alt="" /> },
  { label: <>Geopolitics<br />and economics</>, icon: <img src={finance8} alt="" /> },
];

const RING_RADIUS = 37; // % of the container, measured from its center
const NODE_SIZE = 22; // node diameter, % of the container width
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

// Page scroll (as a fraction of the viewport height) spent on each driver
// while the visual is pinned at the center of the screen.
const SCROLL_PER_DRIVER = 0.3;

const DriversOfFutureCareers = () => {
  // Pin the visual at the center of the screen, and let page scroll reveal
  // one driver at a time until the circle is complete, then release it.
  const { containerRef, visibleCount, wrapperProps, stickyProps } =
    usePinnedScrollReveal(drivers.length, SCROLL_PER_DRIVER);

  const ringProgress = visibleCount / drivers.length;

  return (
    <div {...wrapperProps}>
    <div {...stickyProps}>
    <div
      ref={containerRef}
      role="img"
      aria-label="Drivers of future careers: Role of professions, Societal expectations, Personal expectations, Sustainable world, Technology, Demographics, Enforced changes, Geopolitics and economics"
      className="relative w-full max-w-[560px] aspect-square mx-auto"
      style={{ containerType: "inline-size" }}
    >
      {/* Connecting ring, drawn clockwise from the top as drivers appear */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="50"
          cy="50"
          r={RING_RADIUS}
          fill="none"
          stroke="#E0157A"
          strokeWidth="0.4"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={RING_CIRCUMFERENCE * (1 - ringProgress)}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>

      {drivers.map((driver, index) => {
        const angle = (index / drivers.length) * 2 * Math.PI - Math.PI / 2;
        const left = 50 + RING_RADIUS * Math.cos(angle);
        const top = 50 + RING_RADIUS * Math.sin(angle);
        const isVisible = index < visibleCount;

        return (
          <div
            key={index}
            aria-hidden="true"
            className={`absolute flex flex-col items-center justify-center text-center rounded-full bg-[#6D071A] text-white border-2 border-[#EE2A7B] shadow-lg transition-all duration-500 ease-out ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
            }`}
            style={{
              width: `${NODE_SIZE}%`,
              height: `${NODE_SIZE}%`,
              left: `${left}%`,
              top: `${top}%`,
              translate: "-50% -50%",
            }}
          >
            <span className="mb-[0.4em] [&>svg]:w-[1.4em] [&>svg]:h-[1.4em] [&>svg]:stroke-[1.5] [&>img]:w-[1.4em] [&>img]:h-[1.4em] [&>img]:object-contain" style={{ color: "#fff", fontSize: "clamp(9px, 2.8cqw, 16px)" }}>
              {driver.icon}
            </span>
            <span
              className="font-medium text-[#fff] leading-tight px-[4%]"
              style={{ fontSize: "clamp(8px, 2.6cqw, 15px)" }}
            >
              {driver.label}
            </span>
          </div>
        );
      })}
    </div>
    </div>
    </div>
  );
};

export default DriversOfFutureCareers;
