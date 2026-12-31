import type { ReactNode } from "react";
import {
  Leaf,
  Landmark,
  TrendingUp,
  PieChart,
  Laptop,
  Calculator,
  Lightbulb,
  Megaphone,
  MessagesSquare,
  Target,
  HandHeart,
  RefreshCw,
  MoveHorizontal,
} from "lucide-react";
import usePinnedScrollReveal from "./usePinnedScrollReveal";

const PINK = "#E50068";
const MAROON = "#A8043F";
const BROWN = "#6D071A";

type Skill = { label: ReactNode; icon: ReactNode };

type SkillGroup = {
  title: string;
  headerColor: string;
  iconColor: string;
  // Generalist skills sit in two columns on wider screens
  twoColumns?: boolean;
  skills: Skill[];
};

// Placeholder icons: replace with the original SVGs later.
const groups: SkillGroup[] = [
  {
    title: "Specialist skills",
    headerColor: PINK,
    iconColor: PINK,
    skills: [
      { label: "Sustainability", icon: <Leaf /> },
      { label: <>Treasury and capital management</>, icon: <Landmark /> },
      { label: <>Planning and forecasting</>, icon: <TrendingUp /> },
    ],
  },
  {
    title: "Skills for transferability",
    headerColor: MAROON,
    iconColor: MAROON,
    skills: [
      { label: <>Data analysis and insight</>, icon: <PieChart /> },
      { label: <>Technology competence</>, icon: <Laptop /> },
      { label: <>Accountancy and finance</>, icon: <Calculator /> },
    ],
  },
  {
    title: "Generalist interpersonal skills",
    headerColor: BROWN,
    iconColor: BROWN,
    twoColumns: true,
    // Row by row: left column, then right column
    skills: [
      { label: "Curiosity", icon: <Lightbulb /> },
      { label: <>Communication and storytelling</>, icon: <Megaphone /> },
      { label: "Collaboration", icon: <MessagesSquare /> },
      { label: <>Strategy, business and entrepreneur</>, icon: <Target /> },
      { label: "Empathy", icon: <HandHeart /> },
      { label: <>Resilience and agility</>, icon: <RefreshCw /> },
    ],
  },
];

// Reveal order: group, arrow, group, arrow, group
const STEPS = groups.length * 2 - 1;

// Page scroll (as a fraction of the viewport height) spent on each step
// while the visual is pinned at the center of the screen.
const SCROLL_PER_STEP = 0.3;

const SkillsForFutureCareers = () => {
  // Pin the visual at the center of the screen, and let page scroll fade in
  // each group and arrow in turn (and fade them out again when scrolling back up).
  const { containerRef, itemRef, visibleCount, wrapperProps, stickyProps } =
    usePinnedScrollReveal(STEPS, SCROLL_PER_STEP);

  return (
    <div {...wrapperProps}>
      <div {...stickyProps}>
        <div
          ref={containerRef}
          // Stacked below lg, where three columns don't fit
          className="flex flex-col lg:flex-row items-stretch gap-2 lg:gap-1 xl:gap-2 w-full max-w-[1000px] mx-auto"
        >
          {groups.map((group, groupIndex) => {
            const step = groupIndex * 2;
            const isVisible = step < visibleCount;
            const isArrowVisible = step + 1 < visibleCount;

            return (
              <div key={group.title} className="contents">
                {/* Group panel */}
                <section
                  ref={itemRef(step)}
                  aria-label={group.title}
                  className={`flex flex-col overflow-hidden rounded-2xl bg-[#F0F0F0] shadow-sm transition-all duration-500 ease-out ${
                    group.twoColumns ? "lg:flex-[1.85]" : "lg:flex-1"
                  } ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                >
                  {/* Rounded itself, since overflow clipping isn't reliable while the panel animates */}
                  <h3
                    className="flex items-center justify-center h-12 xl:h-14 px-3 text-center text-white font-bold leading-tight text-[15px] xl:text-[17px] rounded-t-2xl"
                    style={{ backgroundColor: group.headerColor }}
                  >
                    {group.title}
                  </h3>
                  <ul
                    className={`grid flex-1 gap-x-4 gap-y-5 p-4 xl:p-5 lg:grid-rows-3 ${
                      group.twoColumns
                        ? "grid-cols-1 min-[481px]:grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                    {group.skills.map((skill, skillIndex) => (
                      <li key={skillIndex} className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex shrink-0 items-center justify-center w-9 h-9 xl:w-10 xl:h-10 rounded-md text-white [&>svg]:w-[55%] [&>svg]:h-[55%] [&>svg]:stroke-[1.75]"
                          style={{ backgroundColor: group.iconColor }}
                        >
                          {skill.icon}
                        </span>
                        <span className="font-medium leading-tight text-[14px] lg:text-[13px] xl:text-[15px] text-[#6D071A]">
                          {skill.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Arrow to the next group: level with the headers when side by side */}
                {groupIndex < groups.length - 1 && (
                  <div
                    ref={itemRef(step + 1)}
                    aria-hidden="true"
                    className={`flex shrink-0 items-center justify-center h-8 lg:h-12 xl:h-14 lg:w-7 xl:w-8 transition-all duration-500 ease-out ${
                      isArrowVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
                    }`}
                    style={{ color: MAROON }}
                  >
                    <MoveHorizontal className="w-7 h-7 rotate-90 lg:rotate-0" strokeWidth={2} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SkillsForFutureCareers;
