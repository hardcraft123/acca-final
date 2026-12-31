import usePinnedScrollReveal from "./usePinnedScrollReveal";

const careers = [
  {
    title: "Strategic advisors",
    description:
      "Those who deliver strategic value through leadership and decision-making",
    example: "e.g., strategy, business modelling, consulting",
  },
  {
    title: "Ethical guardians",
    description: "Those who provide assurance and build trust in information",
    example: "e.g., audit, internal audit, reporting and disclosure",
  },
  {
    title: "Value creators",
    description: "Those who create value through the deployment of capital",
    example: "e.g., CFO, finance director, CEO",
  },
  {
    title: "Insight generators",
    description: "Those who turn data into insight to support decisions",
    example: "e.g., business partners, planning and forecasting",
  },
];

const HEADER_COLOR = "#EE2A7B";
const BODY_COLOR = "#6D071A";
const CARD_RADIUS = "clamp(12px, 5cqw, 28px)";

// Page scroll (as a fraction of the viewport height) spent on each card
// while the visual is pinned at the center of the screen.
const SCROLL_PER_CARD = 0.3;

const TypesOfFutureCareers = () => {
  // Pin the grid at the center of the screen, and let page scroll fade in
  // one card at a time (and fade them out again when scrolling back up).
  const { containerRef, visibleCount, wrapperProps, stickyProps } =
    usePinnedScrollReveal(careers.length, SCROLL_PER_CARD);

  return (
    <div {...wrapperProps}>
      <div {...stickyProps}>
        <div
          ref={containerRef}
          role="list"
          aria-label="Types of future careers"
          // One column below 481px, where two columns get too narrow
          className="grid grid-cols-1 min-[481px]:grid-cols-2 gap-4 min-[481px]:gap-5 w-full max-w-[560px] mx-auto"
          style={{ containerType: "inline-size" }}
        >
          {careers.map((career, index) => {
            const isVisible = index < visibleCount;
            const number = String(index + 1).padStart(2, "0");

            return (
              <div
                key={career.title}
                role="listitem"
                className={`flex flex-col overflow-hidden text-white shadow-lg transition-all duration-500 ease-out ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{
                  backgroundColor: BODY_COLOR,
                  borderRadius: CARD_RADIUS,
                }}
              >
                {/* Header: title and number, with a pointer below it.
                    Rounded itself, since overflow clipping isn't reliable while the card animates. */}
                <div
                  className="relative flex items-start justify-between gap-2"
                  style={{
                    backgroundColor: HEADER_COLOR,
                    borderTopLeftRadius: CARD_RADIUS,
                    borderTopRightRadius: CARD_RADIUS,
                    padding: "clamp(10px, 3.5cqw, 20px)",
                    minHeight: "14cqw",
                  }}
                >
                  <h3
                    className="font-bold leading-10 text-white"
                    style={{ fontSize: "clamp(15px, 3.3cqw, 19px)" }}
                  >
                    {career.title}
                  </h3>
                  <span
                    className="font-bold leading-2 shrink-0 text-white opacity-[80%]"
                    style={{ fontSize: "clamp(20px, 4.6cqw, 26px)" }}
                  >
                    {number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-full"
                    style={{
                      left: "clamp(10px, 3.5cqw, 20px)",
                      borderLeft: "clamp(6px, 1.8cqw, 10px) solid transparent",
                      borderRight: "clamp(6px, 1.8cqw, 10px) solid transparent",
                      borderTop: `clamp(6px, 1.8cqw, 10px) solid ${HEADER_COLOR}`,
                    }}
                  />
                </div>

                {/* Body: description, accent line, examples */}
                <div
                  className="flex flex-1 flex-col"
                  style={{
                    padding: "clamp(12px, 3.5cqw, 20px)",
                    paddingTop: "clamp(14px, 4.5cqw, 26px)",
                    minHeight: "30cqw",
                  }}
                >
                  <p
                    className="leading-snug"
                    style={{ fontSize: "clamp(12px, 2.7cqw, 13px)" }}
                  >
                    {career.description}
                  </p>
                  <div className="mt-auto pt-[3cqw]">
                    <div
                      aria-hidden="true"
                      className="h-[2px] mb-[1.5cqw]"
                      style={{ width: "6cqw", backgroundColor: HEADER_COLOR }}
                    />
                    {/* Reserve two lines so one-line examples start level with two-line ones */}
                    <p
                      className="leading-snug text-[#F6B3CE]"
                      style={{
                        fontSize: "clamp(11px, 2.2cqw, 13px)",
                        minHeight: "calc(2 * 1.375em)",
                      }}
                    >
                      {career.example}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TypesOfFutureCareers;
