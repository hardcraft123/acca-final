import { useEffect, useRef, useState, type CSSProperties } from "react";

// Pins a visual at the vertical center of the screen and turns page scroll
// into a count of revealed items (0..total). Scrolling back up lowers the
// count again, so items fade out in reverse. The visual is released once
// every item is visible.
//
// Usage: put wrapperProps on an outer div, stickyProps on a div inside it,
// and containerRef on the visual itself.
const usePinnedScrollReveal = (
  total: number,
  // Page scroll (as a fraction of the viewport height) spent on each item
  scrollPerItem = 0.3
) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [pin, setPin] = useState<{
    top: number;
    scrollDistance: number;
    visualHeight: number;
  } | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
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

    // Unpinned: items are assumed to be stacked evenly, and each one is
    // revealed once its top part has scrolled above 85% of the viewport.
    const updateUnpinned = () => {
      const visual = containerRef.current;
      if (!visual) return;
      const rect = visual.getBoundingClientRect();
      const revealLine = window.innerHeight * 0.85;
      let count = 0;
      for (let i = 0; i < total; i++) {
        if (rect.top + ((i + 0.25) * rect.height) / total < revealLine) count++;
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
  }, [total, scrollPerItem]);

  // Extra height gives the page room to scroll while the visual stays pinned
  const wrapperProps: { ref: typeof wrapperRef; style?: CSSProperties } = {
    ref: wrapperRef,
    style: pin ? { height: pin.visualHeight + pin.scrollDistance } : undefined,
  };
  const stickyProps: { className?: string; style?: CSSProperties } = pin
    ? { className: "sticky", style: { top: pin.top } }
    : {};

  return { containerRef, visibleCount, wrapperProps, stickyProps };
};

export default usePinnedScrollReveal;
