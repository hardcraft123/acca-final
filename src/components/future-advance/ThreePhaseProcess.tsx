import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import usePinnedScrollReveal from "./usePinnedScrollReveal";

// ---- Content -------------------------------------------------------------

type PhaseId = "before" | "during" | "after";

const phases: { id: PhaseId; label: string; color: string }[] = [
  { id: "before", label: "BEFORE", color: "#6D071A" },
  { id: "during", label: "DURING", color: "#E50068" },
  { id: "after", label: "AFTER", color: "#A8043F" },
];

type Step = {
  phase: PhaseId;
  // One entry per line of the label inside the ring
  lines: string[];
  heading?: string;
  points: ReactNode[];
};

// Clockwise from the top of the circle
const steps: Step[] = [
  {
    phase: "before",
    lines: ["Know", "your", "objective"],
    heading: "Start by asking:",
    points: ["Why am I here?", "What do I need to achieve?"],
  },
  {
    phase: "before",
    lines: ["Know", "your", "content"],
    points: [
      "Make sure you know the implications, sources and confidentiality of the data",
      "Research your topic thoroughly",
    ],
  },
  {
    phase: "before",
    lines: ["Know", "your", "audience"],
    heading: "Understand:",
    points: [
      "Who are you trying to influence?",
      "What are their priorities?",
      "How do they like to receive information – technical detail or plain language?",
      "Anticipate the questions your audience is likely to ask",
    ],
  },
  {
    phase: "before",
    lines: ["Find the", "core and", "build your", "story"],
    points: [
      "Build your message around the central point",
      "Have a clear beginning, middle and end",
      "Plan different scenarios",
    ],
  },
  {
    phase: "before",
    lines: ["Focus on", "the ‘why’", "instead of", "the ‘what’"],
    heading: "Answer the following questions.",
    points: [
      "Why am I raising these particular points?",
      "What do I want my audience to understand?",
      "What do I want them to do afterwards?",
    ],
  },
  {
    phase: "before",
    lines: ["Structure", "and", "signpost the", "delivery"],
    points: [
      <><strong>Strong opening:</strong> use a question, a stat, or a moment that earns attention</>,
      "Use your beginning – middle – end outline to guide the audience through the story",
      <><strong>Break down the data</strong> to suit the audience’s needs</>,
    ],
  },
  {
    phase: "during",
    lines: ["Use", "visuals and", "examples"],
    points: [
      "Keep stories short, visual, and example/insight led",
      "Find the right balance between visuals and text",
      "Use dashboards and tools such as Power BI, Tableau",
    ],
  },
  {
    phase: "during",
    lines: ["Believe in", "yourself, be", "calm and", "authentic"],
    points: [
      "Behave naturally, speak clearly",
      "Maintain eye contact and positive body language",
      "Be true to your content",
      "Engage the audience, make them a part of your story",
    ],
  },
  {
    phase: "during",
    lines: ["Read the", "room and", "listen", "actively"],
    heading: "Watch for engagement signals:",
    points: [
      <>body language, eye contact, energy levels</>,
      "Stay agile: be ready to pivot and improvise as you go",
      <><strong style={{ color: "#E50068" }}>Listen to stakeholders:</strong> understand their point of view</>,
    ],
  },
  {
    phase: "after",
    lines: ["Ask for", "feedback"],
    heading: "Ask your stakeholders:",
    points: [
      "How did that land with you?",
      "Do you know what you should do now?",
      "What questions do you have for me?",
    ],
  },
  {
    phase: "after",
    lines: ["Focus on", "continuous", "improvement"],
    heading: "Review:",
    points: [
      "What went well",
      "What could have been said better",
      "What to avoid next time",
    ],
  },
];

// ---- Geometry (SVG units; the circle is drawn in a 400 x 400 view box) ----

const VIEW = 400;
const C = VIEW / 2;
const OUTER_R1 = 196; // outer ring (steps)
const OUTER_R0 = 124;
const LABEL_R = 160; // center of the step labels
const INNER_R1 = 117; // inner ring (phases)
const INNER_R0 = 100;
const SEGMENT = 360 / steps.length;
const CHEVRON = 5; // degrees the inner ring arrows point forward
const INNER_GAP = 1.2; // degrees between inner ring arrows

// Angles are in degrees, clockwise from 12 o'clock
const point = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.sin(a), C - r * Math.cos(a)] as const;
};
const xy = (r: number, deg: number) => point(r, deg).join(" ");

const sectorPath = (r0: number, r1: number, a0: number, a1: number) => {
  const large = a1 - a0 > 180 ? 1 : 0;
  return [
    `M ${xy(r1, a0)}`,
    `A ${r1} ${r1} 0 ${large} 1 ${xy(r1, a1)}`,
    `L ${xy(r0, a1)}`,
    `A ${r0} ${r0} 0 ${large} 0 ${xy(r0, a0)}`,
    "Z",
  ].join(" ");
};

// A ring segment shaped like an arrow: notched at the start, pointed at the end
const chevronPath = (r0: number, r1: number, a0: number, a1: number) => {
  const large = a1 - a0 > 180 ? 1 : 0;
  const mid = (r0 + r1) / 2;
  return [
    `M ${xy(r1, a0)}`,
    `A ${r1} ${r1} 0 ${large} 1 ${xy(r1, a1)}`,
    `L ${xy(mid, a1 + CHEVRON)}`,
    `L ${xy(r0, a1)}`,
    `A ${r0} ${r0} 0 ${large} 0 ${xy(r0, a0)}`,
    `L ${xy(mid, a0 + CHEVRON)}`,
    "Z",
  ].join(" ");
};

// Path for text along the ring, drawn clockwise so every label faces the outer circle
const labelArcPath = (r: number, a0: number, a1: number) => {
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${xy(r, a0)} A ${r} ${r} 0 ${large} 1 ${xy(r, a1)}`;
};

// Each phase spans the steps that belong to it
const phaseArcs = phases.map((phase) => {
  const first = steps.findIndex((step) => step.phase === phase.id);
  const count = steps.filter((step) => step.phase === phase.id).length;
  return { ...phase, a0: first * SEGMENT, a1: (first + count) * SEGMENT };
});

// ---- Reveal order ----------------------------------------------------------
// 1: title, 2-4: inner ring Before / During / After,
// 5-7: outer ring Before / During / After steps
const TITLE_STEP = 1;
const innerStep = (phaseIndex: number) => 2 + phaseIndex;
const outerStep = (phaseIndex: number) => 2 + phases.length + phaseIndex;
const TOTAL_STEPS = 1 + phases.length * 2;

const SCROLL_PER_STEP = 0.3;

const revealStyle = (visible: boolean, from = 0.9): CSSProperties => ({
  opacity: visible ? 1 : 0,
  transform: visible ? "scale(1)" : `scale(${from})`,
  transformBox: "view-box",
  transformOrigin: "50% 50%",
  transition: "opacity 600ms ease-out, transform 600ms ease-out",
});

// ---- Popup placement -------------------------------------------------------

// Where each step's popup sits, as in the design: in a column beside the
// circle, or above / below it. Fractions are of the circle's size.
//  - left / right: y is the popup's top edge, from the circle's top
//  - top / bottom: x is where the popup lines up, from the circle's left;
//    align says which edge of the popup sits at x
type Slot =
  | { side: "left" | "right"; y: number }
  | { side: "top" | "bottom"; x: number; align: "start" | "center" | "end" };

// One per step, in the same order as steps
const slots: Slot[] = [
  { side: "top", x: 0.55, align: "start" }, // Know your objective
  { side: "right", y: -0.05 }, // Know your content
  { side: "right", y: 0.17 }, // Know your audience
  { side: "right", y: 0.56 }, // Find the core and build your story
  { side: "right", y: 0.83 }, // Focus on the 'why'
  { side: "bottom", x: 0.5, align: "center" }, // Structure and signpost
  { side: "left", y: 0.85 }, // Use visuals and examples
  { side: "left", y: 0.55 }, // Believe in yourself
  { side: "left", y: 0.21 }, // Read the room
  { side: "left", y: -0.06 }, // Ask for feedback
  { side: "top", x: 0.45, align: "end" }, // Focus on continuous improvement
];

const POPUP_WIDTH = 190;
const BOTTOM_POPUP_WIDTH = 250; // wider, so the long bottom popup stays short
const NARROW_POPUP_WIDTH = 260;
const SIDE_GAP = 16; // px between the circle and the side columns
const VERTICAL_GAP = 0.04; // fraction of the circle between it and top / bottom popups
const MIN_CIRCLE = 360; // px; below this the side columns don't fit
const MIN_CIRCLE_FOR_HEIGHT = 280; // px; smallest circle when shrunk to fit the screen height
const MAX_CIRCLE = 560;
// Share of the screen height the visual and its top / bottom popups may use,
// so the whole thing stays on screen while pinned
const MAX_SCREEN_SHARE = 0.88;
const DOT_GAP = 8; // px between the step's outer edge and the connector dot's center
const LINE_INSET = 12; // px a connector line keeps from the popup's corners

const popupWidth = (index: number) =>
  slots[index].side === "bottom" ? BOTTOM_POPUP_WIDTH : POPUP_WIDTH;

// "wide": circle with popup columns beside it and room above and below for
// the top / bottom popups, as in the design.
// "narrow": no room beside the circle, so popups open over its center.
type Layout = { wide: boolean; size: number; padTop: number; padBottom: number };

const NARROW_LAYOUT: Layout = { wide: false, size: MAX_CIRCLE, padTop: 0, padBottom: 0 };

type PopupPosition = {
  left: number;
  top: number;
  width: number;
  // Connector from the step to the popup (wide layout only)
  line: { x1: number; y1: number; x2: number; y2: number } | null;
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max));

const POPUP_CLASS =
  "rounded-md bg-[#F0F0F0] px-3 py-2.5 text-[10px] leading-snug text-[#6D071A]";

const PopupBody = ({ step }: { step: Step }) => {
  const color = phases.find((phase) => phase.id === step.phase)?.color;
  return (
    <>
      {step.heading && <p className="font-bold mb-1 leading-tight" style={{ color }}>{step.heading}</p>}
      <ul className="space-y-1">
        {step.points.map((pointText, pointIndex) => (
          <li key={pointIndex} className="grid grid-cols-[10px_1fr]">
            <span aria-hidden="true" style={{ color: "#6D071A" }}>•</span>
            <span style={{ color: "#6D071A" }}>{pointText}</span>
          </li>
        ))}
      </ul>
    </>
  );
};

const ThreePhaseProcess = () => {
  const { containerRef, visibleCount, wrapperProps, stickyProps, isMobile } =
    usePinnedScrollReveal(TOTAL_STEPS, SCROLL_PER_STEP);

  const circleRef = useRef<HTMLDivElement | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const [layout, setLayout] = useState<Layout>(NARROW_LAYOUT);
  const [anchor, setAnchor] = useState<{ x: number; y: number } | null>(null);
  const [position, setPosition] = useState<PopupPosition | null>(null);

  const phaseIndexOf = (id: PhaseId) => phases.findIndex((p) => p.id === id);
  const isStepVisible = (index: number) =>
    visibleCount >= outerStep(phaseIndexOf(steps[index].phase));

  // Leave room for a popup column on each side of the circle when it fits,
  // and room above and below it for the tallest top / bottom popup. The
  // circle shrinks so all of it fits on screen while the visual is pinned.
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const update = () => {
      const room = container.clientWidth - 2 * (POPUP_WIDTH + SIDE_GAP);
      if (room < MIN_CIRCLE) {
        setLayout((current) => (current.wide ? NARROW_LAYOUT : current));
        return;
      }

      // Tallest top and bottom popups, from the hidden copies below
      let topHeight = 0;
      let bottomHeight = 0;
      measureRef.current
        ?.querySelectorAll<HTMLElement>("[data-measure]")
        .forEach((el) => {
          const side = slots[Number(el.dataset.measure)].side;
          if (side === "top") topHeight = Math.max(topHeight, el.offsetHeight);
          if (side === "bottom") bottomHeight = Math.max(bottomHeight, el.offsetHeight);
        });

      const heightRoom =
        (window.innerHeight * MAX_SCREEN_SHARE - topHeight - bottomHeight) /
        (1 + 2 * VERTICAL_GAP);
      const size = Math.round(
        Math.max(MIN_CIRCLE_FOR_HEIGHT, Math.min(MAX_CIRCLE, room, heightRoom))
      );
      const next: Layout = {
        wide: true,
        size,
        padTop: Math.ceil(topHeight + VERTICAL_GAP * size),
        padBottom: Math.ceil(bottomHeight + VERTICAL_GAP * size),
      };
      setLayout((current) =>
        current.wide === next.wide &&
        current.size === next.size &&
        current.padTop === next.padTop &&
        current.padBottom === next.padBottom
          ? current
          : next
      );
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [containerRef]);

  // Place the active step's popup in its slot (wide) or below the circle (narrow)
  useLayoutEffect(() => {
    if (active === null) {
      setAnchor(null);
      setPosition(null);
      return;
    }

    const place = () => {
      const container = containerRef.current;
      const circle = circleRef.current;
      const popup = popupRef.current;
      if (!container || !circle || !popup) return;

      const containerRect = container.getBoundingClientRect();
      const circleRect = circle.getBoundingClientRect();
      const size = circleRect.width;
      const circleLeft = circleRect.left - containerRect.left;
      const circleTop = circleRect.top - containerRect.top;

      // Just outside the step's outer edge, where the dot and connector start
      const scale = size / VIEW;
      const [px, py] = point(
        OUTER_R1 + DOT_GAP / scale,
        (active + 0.5) * SEGMENT
      );
      const x = circleLeft + px * scale;
      const y = circleTop + py * scale;
      setAnchor({ x, y });

      if (!layout.wide) {
        // Over the center of the circle, so it is always on screen
        const width = Math.min(NARROW_POPUP_WIDTH, size * 0.8);
        popup.style.width = `${width}px`;
        setPosition({
          left: circleLeft + (size - width) / 2,
          top: circleTop + (size - popup.offsetHeight) / 2,
          width,
          line: null,
        });
        return;
      }

      const width = popupWidth(active);
      popup.style.width = `${width}px`;
      const height = popup.offsetHeight;
      const slot = slots[active];
      let left: number;
      let top: number;
      let x2: number;
      let y2: number;

      if (!("x" in slot)) {
        left =
          slot.side === "left"
            ? circleLeft - SIDE_GAP - width
            : circleLeft + size + SIDE_GAP;
        top = circleTop + slot.y * size;
        x2 = slot.side === "left" ? left + width : left;
        y2 = clamp(y, top + LINE_INSET, top + height - LINE_INSET);
      } else {
        const alignAt = circleLeft + slot.x * size;
        left =
          slot.align === "start"
            ? alignAt
            : slot.align === "end"
              ? alignAt - width
              : alignAt - width / 2;
        top =
          slot.side === "top"
            ? circleTop - VERTICAL_GAP * size - height
            : circleTop + size + VERTICAL_GAP * size;
        x2 = clamp(x, left + LINE_INSET, left + width - LINE_INSET);
        y2 = slot.side === "top" ? top + height : top;
      }

      setPosition({ left, top, width, line: { x1: x, y1: y, x2, y2 } });
    };

    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active, layout, containerRef]);

  // Close the popup on Escape, a click outside it, or when its step hides again
  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (popupRef.current?.contains(target)) return;
      if (target?.closest("[data-step]")) return;
      setActive(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [active]);

  useEffect(() => {
    // Also close it when the screen becomes mobile-sized, where popups aren't shown
    if (active !== null && (isMobile || !isStepVisible(active))) setActive(null);
  });

  const toggle = (index: number) =>
    setActive((current) => (current === index ? null : index));

  const onStepKeyDown = (event: KeyboardEvent, index: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle(index);
    }
  };

  const activeStep = active !== null ? steps[active] : null;
  const activeColor = activeStep
    ? phases[phaseIndexOf(activeStep.phase)].color
    : undefined;

  return (
    <div {...wrapperProps}>
      <div {...stickyProps}>
        <div ref={containerRef} className="relative w-full">
          {/* Room above and below the circle for the top / bottom popups. Kept on an
              inner element so the container's own size changes with it. */}
          <div
            style={
              layout.wide
                ? { paddingTop: layout.padTop, paddingBottom: layout.padBottom }
                : undefined
            }
          >
          <div
            ref={circleRef}
            className={`relative aspect-square mx-auto ${
              layout.wide ? "" : "w-full max-w-[500px]"
            }`}
            style={layout.wide ? { width: layout.size } : undefined}
          >
            <svg
              viewBox={`0 0 ${VIEW} ${VIEW}`}
              className="w-full h-full overflow-visible select-none"
              role="group"
              aria-label="The three-phase process: before, during and after. Select a step to see more."
            >
              {/* Title */}
              <text
                x={C}
                textAnchor="middle"
                fill="#6D071A"
                fontWeight={700}
                fontSize={21}
                style={revealStyle(visibleCount >= TITLE_STEP, 0.8)}
              >
                <tspan x={C} y={C - 17}>The</tspan>
                <tspan x={C} y={C + 6}>three-phase</tspan>
                <tspan x={C} y={C + 29}>process</tspan>
              </text>

              {/* Inner ring: one arrow per phase */}
              {phaseArcs.map((phase, phaseIndex) => {
                const pathId = `three-phase-label-${phase.id}`;
                return (
                  <g
                    key={phase.id}
                    aria-hidden="true"
                    style={revealStyle(visibleCount >= innerStep(phaseIndex), 0.85)}
                  >
                    <path
                      d={chevronPath(
                        INNER_R0,
                        INNER_R1,
                        phase.a0 + INNER_GAP,
                        phase.a1
                      )}
                      fill={phase.color}
                    />
                    <path
                      id={pathId}
                      d={labelArcPath((INNER_R0 + INNER_R1) / 2, phase.a0, phase.a1)}
                      fill="none"
                    />
                    <text
                      fill="#fff"
                      fontSize={7.5}
                      fontWeight={700}
                      letterSpacing={1.5}
                      dy="0.35em"
                    >
                      <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
                        {phase.label}
                      </textPath>
                    </text>
                  </g>
                );
              })}

              {/* Outer ring: the steps, revealed phase by phase */}
              {phases.map((phase, phaseIndex) => {
                const visible = visibleCount >= outerStep(phaseIndex);
                return (
                  <g
                    key={phase.id}
                    style={{
                      ...revealStyle(visible, 0.94),
                      pointerEvents: visible ? undefined : "none",
                    }}
                  >
                    {steps.map((step, index) => {
                      if (step.phase !== phase.id) return null;
                      const a0 = index * SEGMENT;
                      const mid = a0 + SEGMENT / 2;
                      const [lx, ly] = point(LABEL_R, mid);
                      const isActive = active === index;
                      const lineHeight = 11;
                      const firstLineY = ly - ((step.lines.length - 1) * lineHeight) / 2;

                      // On mobile the steps aren't clickable: no popups there
                      const interactive = !isMobile;

                      return (
                        <g
                          key={index}
                          {...(interactive && {
                            "data-step": index,
                            role: "button",
                            tabIndex: visible ? 0 : -1,
                            "aria-expanded": isActive,
                            "aria-label": step.lines.join(" "),
                            onClick: () => toggle(index),
                            onKeyDown: (event: KeyboardEvent) => onStepKeyDown(event, index),
                            className:
                              "cursor-pointer outline-none [&:hover>path]:opacity-85 [&:focus-visible>path]:opacity-85",
                          })}
                        >
                          <path
                            d={sectorPath(OUTER_R0, OUTER_R1, a0, a0 + SEGMENT)}
                            fill={phase.color}
                            stroke="#fff"
                            strokeWidth={1.5}
                            className="transition-opacity duration-200"
                          />
                          <text
                            x={lx}
                            textAnchor="middle"
                            fill="#fff"
                            fontSize={9.5}
                            fontWeight={700}
                            dominantBaseline="middle"
                          >
                            {step.lines.map((line, lineIndex) => (
                              <tspan
                                key={lineIndex}
                                x={lx}
                                y={firstLineY + lineIndex * lineHeight}
                              >
                                {line}
                              </tspan>
                            ))}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>
          </div>

          {/* Popup for the selected step */}
          {activeStep && (
            <>
              {/* Connector from the step to its popup, with a dot on the step */}
              {anchor && position && (
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 z-10 w-full h-full overflow-visible pointer-events-none"
                >
                  {position.line && (
                    <line
                      {...position.line}
                      stroke={activeColor}
                      strokeWidth={1.25}
                    />
                  )}
                  <circle cx={anchor.x} cy={anchor.y} r={3.5} fill={activeColor} />
                </svg>
              )}
              <div
                ref={popupRef}
                role="dialog"
                aria-label={activeStep.lines.join(" ")}
                className={`absolute z-20 shadow-lg transition-opacity duration-200 ${POPUP_CLASS}`}
                style={{
                  left: position?.left ?? 0,
                  top: position?.top ?? 0,
                  width: position?.width ?? POPUP_WIDTH,
                  opacity: position ? 1 : 0,
                }}
              >
                <PopupBody step={activeStep} />
              </div>
            </>
          )}

          {/* Hidden copies of the top / bottom popups, measured to reserve room for them */}
          <div
            ref={measureRef}
            aria-hidden="true"
            className="absolute top-0 left-0 invisible pointer-events-none"
          >
            {steps.map((step, index) =>
              slots[index].side === "top" || slots[index].side === "bottom" ? (
                <div
                  key={index}
                  data-measure={index}
                  className={`absolute top-0 left-0 ${POPUP_CLASS}`}
                  style={{ width: popupWidth(index) }}
                >
                  <PopupBody step={step} />
                </div>
              ) : null
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreePhaseProcess;
