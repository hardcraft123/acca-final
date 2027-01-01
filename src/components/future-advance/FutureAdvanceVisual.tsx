import type { ComponentType } from "react";
import DriversOfFutureCareers from "./DriversOfFutureCareers";
import TypesOfFutureCareers from "./TypesOfFutureCareers";
import SkillsForFutureCareers from "./SkillsForFutureCareers";
import ThreePhaseProcess from "./ThreePhaseProcess";

// Visual for each Future Skills (Advance) tab, keyed by tab id.
// Add the remaining tabs' visuals here as they are built.
const visuals: Record<string, ComponentType> = {
  "Future of AI in finance": DriversOfFutureCareers,
  "Roles in Demand": TypesOfFutureCareers,
  "Changing job roles": ThreePhaseProcess,
  "AI controls": SkillsForFutureCareers,
};

const FutureAdvanceVisual = ({ activeTab }: { activeTab: string }) => {
  const Visual = visuals[activeTab];
  if (!Visual) return null;

  // key remounts the visual so its animation restarts when the tab changes
  return (
    <div className="py-6">
      <Visual key={activeTab} />
    </div>
  );
};

export default FutureAdvanceVisual;
