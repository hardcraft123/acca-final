import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Briefcase,
  MessagesSquare,
  User,
  Sprout,
  Cpu,
  BarChart3,
  RefreshCw,
  Globe,
} from "lucide-react";

// Placeholder icons: replace with the original SVGs later.
// Order is clockwise, starting from the top.
const drivers: { label: ReactNode; icon: ReactNode }[] = [
  { label: <>Role of<br />professions</>, icon: <Briefcase /> },
  { label: <>Societal<br />expectations</>, icon: <MessagesSquare /> },
  { label: <>Personal<br />expectations</>, icon: <User /> },
  { label: <>Sustainable<br />world</>, icon: <Sprout /> },
  { label: "Technology", icon: <Cpu /> },
  { label: "Demographics", icon: <BarChart3 /> },
  { label: <>Enforced<br />changes</>, icon: <RefreshCw /> },
  { label: <>Geopolitics<br />and economics</>, icon: <Globe /> },
];

const RING_RADIUS = 37; // % of the container, measured from its center
const NODE_SIZE = 22; // node diameter, % of the container width
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

// Page scroll (as a fraction of the viewport height) spent on each driver
// while the visual is pinned at the center of the screen.
const SCROLL_PER_DRIVER = 0.3;

const DriversOfFutureCareers = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [pin, setPin] = useState<{
    top: number;
    scrollDistance: number;
    visualHeight: number;
  } | null>(null);

  // Pin the visual at the center of the screen, and let page scroll reveal
  // one driver at a time until the circle is complete, then release it.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setVisibleCount(drivers.length);
      return;
    }

    let frame = 0;
    let pinTop = 0;
    let scrollDistance = 0;

    const measure = () => {
      const visual = containerRef.current;
      if (!visual) return;
      const viewportHeight = window.innerHeight;
      pinTop = (viewportHeight - visual.offsetHeight) / 2;
      scrollDistance = viewportHeight * SCROLL_PER_DRIVER * drivers.length;
      setPin({ top: pinTop, scrollDistance, visualHeight: visual.offsetHeight });
    };

    const update = () => {
      frame = 0;
      const wrapper = wrapperRef.current;
      if (!wrapper || !scrollDistance) return;
      // 0 when the visual reaches the center, 1 at the end of the pinned scroll
      const progress =
        (pinTop - wrapper.getBoundingClientRect().top) / scrollDistance;
      const count =
        progress < 0 ? 0 : Math.floor(progress * drivers.length) + 1;
      setVisibleCount(Math.min(count, drivers.length));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    const resizeObserver = new ResizeObserver(onResize);
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const ringProgress = visibleCount / drivers.length;

  return (
    // Extra height gives the page room to scroll while the visual stays pinned
    <div
      ref={wrapperRef}
      style={
        pin
          ? { height: pin.visualHeight + pin.scrollDistance }
          : undefined
      }
    >
    <div
      className={pin ? "sticky" : undefined}
      style={pin ? { top: pin.top } : undefined}
    >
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
            <span className="mb-[0.4em] [&>svg]:w-[1.4em] [&>svg]:h-[1.4em] [&>svg]:stroke-[1.5]" style={{ color: "#fff", fontSize: "clamp(9px, 2.8cqw, 16px)" }}>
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
