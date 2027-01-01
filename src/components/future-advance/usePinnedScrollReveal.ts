import { useEffect, useRef, useState, type CSSProperties } from "react";

// Pins a visual at the vertical center of the screen and turns page scroll
// into a count of revealed items (0..total). Scrolling back up lowers the
// count again, so items fade out in reverse. The visual is released once
// every item is visible. On mobile (and with reduced motion) nothing is
// pinned or animated: every item is shown straight away.
//
// Usage: put wrapperProps on an outer div, stickyProps on a div inside it,
// and containerRef on the visual itself. Optionally pass itemRef(i) to each
// item, so stacked items of different heights are revealed accurately.
// Below Tailwind's md breakpoint
const MOBILE_QUERY = "(max-width: 767px)";

const usePinnedScrollReveal = (
  total: number,
  // Page scroll (as a fraction of the viewport height) spent on each item
  scrollPerItem = 0.3
) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);
  // Start fully shown on mobile, so items don't even fade in on first load
  const [visibleCount, setVisibleCount] = useState(() =>
    window.matchMedia(MOBILE_QUERY).matches ? total : 0
  );
  const [pin, setPin] = useState<{
    top: number;
    scrollDistance: number;
    visualHeight: number;
  } | null>(null);

  // No scroll animation on mobile: everything is shown at once, unpinned
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches
  );
  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setIsMobile(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || isMobile) {
      setPin(null);
      setVisibleCount(total);
      return;
    }

    let frame = 0;
    let pinTop = 0;
    let scrollDistance = 0;
    // True when the visual is too tall to pin (e.g. a stacked layout on mobile)
    let unpinned = false;

    const measure = () => {
      const visual = containerRef.current;
      if (!visual) return;
      const viewportHeight = window.innerHeight;
      unpinned = visual.offsetHeight > viewportHeight * 0.9;
      if (unpinned) {
        scrollDistance = 0;
        setPin(null);
        return;
      }
      pinTop = (viewportHeight - visual.offsetHeight) / 2;
      scrollDistance = viewportHeight * scrollPerItem * total;
      setPin({ top: pinTop, scrollDistance, visualHeight: visual.offsetHeight });
    };

    // Unpinned: each item is revealed once its top part has scrolled above
    // 85% of the viewport. Items registered with itemRef are measured; for
    // the rest, items are assumed to be stacked evenly in the container.
    const updateUnpinned = () => {
      const visual = containerRef.current;
      if (!visual) return;
      const rect = visual.getBoundingClientRect();
      const revealLine = window.innerHeight * 0.85;
      let count = 0;
      for (let i = 0; i < total; i++) {
        const item = itemsRef.current[i]?.getBoundingClientRect();
        const itemTop = item
          ? item.top + item.height * 0.25
          : rect.top + ((i + 0.25) * rect.height) / total;
        if (itemTop < revealLine) count++;
      }
      setVisibleCount(count);
    };

    const update = () => {
      frame = 0;
      if (unpinned) {
        updateUnpinned();
        return;
      }
      const wrapper = wrapperRef.current;
      if (!wrapper || !scrollDistance) return;
      // 0 when the visual reaches the center, 1 at the end of the pinned scroll
      const progress =
        (pinTop - wrapper.getBoundingClientRect().top) / scrollDistance;
      const count = progress < 0 ? 0 : Math.floor(progress * total) + 1;
      setVisibleCount(Math.min(count, total));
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
  }, [total, scrollPerItem, isMobile]);

  // Extra height gives the page room to scroll while the visual stays pinned
  const wrapperProps: { ref: typeof wrapperRef; style?: CSSProperties } = {
    ref: wrapperRef,
    style: pin ? { height: pin.visualHeight + pin.scrollDistance } : undefined,
  };
  const stickyProps: { className?: string; style?: CSSProperties } = pin
    ? { className: "sticky", style: { top: pin.top } }
    : {};

  // Optional: register item elements so the unpinned layout can measure them
  const itemRef = (index: number) => (el: HTMLElement | null) => {
    itemsRef.current[index] = el;
  };

  return { containerRef, itemRef, visibleCount, wrapperProps, stickyProps, isMobile };
};

export default usePinnedScrollReveal;
