import type { ReactNode } from "react";
import { MoveHorizontal } from "lucide-react";
import usePinnedScrollReveal from "./usePinnedScrollReveal";
import aicontrols1 from "../../assets/icons/aicontrols1.svg";
import aicontrols2 from "../../assets/icons/aicontrols2.svg";
import aicontrols3 from "../../assets/icons/aicontrols3.svg";
import aicontrols4 from "../../assets/icons/aicontrols4.svg";
import aicontrols5 from "../../assets/icons/aicontrols5.svg";
import aicontrols6 from "../../assets/icons/aicontrols6.svg";
import aicontrols7 from "../../assets/icons/aicontrols7.svg";
import aicontrols8 from "../../assets/icons/aicontrols8.svg";
import aicontrols9 from "../../assets/icons/aicontrols9.svg";
import aicontrols10 from "../../assets/icons/aicontrols10.svg";
import aicontrols11 from "../../assets/icons/aicontrols11.svg";
import aicontrols12 from "../../assets/icons/aicontrols12.svg";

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
      { label: "Sustainability", icon: <img src={aicontrols1} alt="" /> },
      { label: <>Treasury and capital management</>, icon: <img src={aicontrols2} alt="" /> },
      { label: <>Planning and forecasting</>, icon: <img src={aicontrols3} alt="" /> },
    ],
  },
  {
    title: "Skills for transferability",
    headerColor: MAROON,
    iconColor: MAROON,
    skills: [
      { label: <>Data analysis and insight</>, icon: <img src={aicontrols4} alt="" /> },
      { label: <>Technology competence</>, icon: <img src={aicontrols5} alt="" /> },
      { label: <>Accountancy and finance</>, icon: <img src={aicontrols6} alt="" /> },
    ],
  },
  {
    title: "Generalist interpersonal skills",
    headerColor: BROWN,
    iconColor: BROWN,
    twoColumns: true,
    // Row by row: left column, then right column
    skills: [
      { label: "Curiosity", icon: <img src={aicontrols7} alt="" /> },
      { label: <>Communication and storytelling</>, icon: <img src={aicontrols10} alt="" /> },
      { label: "Collaboration", icon: <img src={aicontrols8} alt="" /> },
      { label: <>Strategy, business and entrepreneur</>, icon: <img src={aicontrols11} alt="" /> },
      { label: "Empathy", icon: <img src={aicontrols9} alt="" /> },
      { label: <>Resilience and agility</>, icon: <img src={aicontrols12} alt="" /> },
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
                          className="flex shrink-0 items-center justify-center w-9 h-9 xl:w-10 xl:h-10 rounded-md text-white [&>svg]:w-[55%] [&>svg]:h-[55%] [&>svg]:stroke-[1.75] [&>img]:w-[55%] [&>img]:h-[55%] [&>img]:object-contain"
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
