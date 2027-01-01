import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import SEO from "@/components/SEO";
import FutureAdvanceVisual from "@/components/future-advance/FutureAdvanceVisual";
import VideoSection from "@/components/future-advance/VideoSection";
import futureskillsbanner from "../assets/image/futureskillsbanner.png";
import theme3 from "../assets/image/theme3.png";
import theme1 from "../assets/image/theme1.png";
import backtohome from "../assets/image/backtohome.png";
import FutureAdvanceTab1 from "../assets/icons/FutureAdvanceTab1.svg";
import FutureAdvanceTab2 from "../assets/icons/FutureAdvanceTab2.svg";
import FutureAdvanceTab3 from "../assets/icons/FutureAdvanceTab3.svg";
import FutureAdvanceTab4 from "../assets/icons/FutureAdvanceTab4.svg";
import FutureAdvanceTab5 from "../assets/icons/FutureAdvanceTab5.svg";

const levels = [
  { path: "/future-skills", label: "Beginner" },
  { path: "/future-skills/advance", label: "Advance" },
];

const flashcardLinks = [
  { path: "/sustainable-business", label: "Sustainable Business" },
  { path: "/innovative-tech", label: "Innovative Tech" },
  { path: "/future-skills/advance", label: "Future Skills" },
];

const careerTypes = [
  {
    label: "Strategic advisors",
    description:
      "Those who deliver strategic value through leadership and decision-making (e.g., strategy, business modelling, consulting).",
  },
  {
    label: "Ethical guardians",
    description:
      "Those who provide assurance and build trust in information (e.g., audit, internal audit, reporting and disclosure).",
  },
  {
    label: "Value creators",
    description:
      "Those who create value through the deployment of capital (e.g., CFO, finance director, CEO).",
  },
  {
    label: "Insight generators",
    description:
      "Those who turn data into insight to support decisions (e.g., business partners, planning and forecasting).",
  },
];

const careerPhases = [
  {
    label: "Before (Preparation Phase)",
    description: "Know your objective, content, and audience; find the core of your story; focus on the “why” instead of the “what”; structure and signpost the delivery."
  },
  {
    label: "During (Delivery Phase)",
    description: "Use visuals and examples; be calm, authentic, and believe in yourself; read the room and listen actively."
  },
  {
    label: "After (Reflection Phase)",
    description: "Ask for feedback and focus on continuous improvement."
  },
];

const futureSkillTypes = [
  {
    label: "Interpersonal skills",
    description: "This is the generalist foundation everything else sits on."
  },
  {
    label: "Transferable skills",
    description: "These must be optimised for flexibility and movement between roles. Future career paths prioritise this more."
  },
  {
    label: "Specialist skills",
    description: "These are deep, role-specific skills for technical expertise."
  },
];

const futureCareerPath = [
  {
    label: "Adopt a growth mindset",
    description: "Embrace learning, unlearning, and relearning.",
  },
  {
    label: "Focus on skills, not positions",
    description: "Build a portfolio of technical, data and interpersonal capabilities.",
  },
  {
    label: "Plan for uncertainty",
    description: "Develop financial resilience and scenario-based strategies.",
  },
];

// TODO: replace placeholder title/description for the remaining tabs
const tabs = [
  {
    id: "Future of AI in finance",
    icon: <img src={FutureAdvanceTab1} alt="" className="w-5 h-5 object-contain" />,
    title: "What are the drivers of future careers ?",
    description:
      "By 2035, how we work, when we work, where we work, and the nature of the work itself will all change. Technological advances, climate change, and demographic shifts are reshaping roles and careers.",
  },
  {
    id: "AI skills in demand",
    icon: <img src={FutureAdvanceTab2} alt="" className="w-5 h-5 object-contain" />,
    title: "Why do professionals need to prioritise AI skills now ?",
    description: (<>
      {"AI adoption in accountancy and finance is now well established."}
      <br />
      <br />
      {"Most professionals regularly use AI in their role, and confidence in learning AI skills is high. Upskilling opportunities translate to increased use of AI, and dampen fears about the impact of AI on roles and the pace of technological change."}
      <br />
      <br />
      {"But adoption is not even. Younger professionals use AI far more than older generations, and uptake varies sharply by sector."}
      <br />
      <br />
      {"Hence, building AI skills now means catching that wave early, instead of scrambling to catch up once the gap is harder to close."}
    </>),
  },
  {
    id: "Roles in Demand",
    icon: <img src={FutureAdvanceTab3} alt="" className="w-5 h-5 object-contain" />,
    title: "Who takes on the different types of future careers ?",
    description: (<>
      {"Future careers in accountancy and finance are moving away from rigid, linear paths and into four broad types of future careers, each shaped by a different way of creating value, not a fixed job title."}
      <br />
      <br />
      {"Types of future careers:"}
      <br />
      <br />
      <ul className="space-y-3">
        {careerTypes.map((career) => (
          <li
            key={career.label}
            className="grid grid-cols-[14px_1fr] sm:grid-cols-[14px_190px_14px_1fr]"
          >
            <span aria-hidden="true">•</span>
            <span className="max-sm:font-semibold">{career.label}</span>
            <span aria-hidden="true" className="max-sm:hidden">:</span>
            <span className="max-sm:col-start-2">{career.description}</span>
          </li>
        ))}
      </ul>
      <br />
      {"Career paths themselves are also less certain than before, but for those willing to build the right skills and stay adaptable, the opportunities to grow have never been greater."}
    </>),
  },
  {
    id: "Changing job roles",
    icon: <img src={FutureAdvanceTab4} alt="" className="w-5 h-5 object-contain" />,
    title: "Where does communications and storytelling fit into future-ready skillsets ?",
    description: (<>
      {"In the future of work, an insight alone will not be enough. How it is communicated becomes the real differentiator."}
      <br />
      <br />
      {"As automation and AI take over more routine tasks, professionals are expected to communicate insights, influence decisions, and engage stakeholders much earlier in their careers."}
      <br />
      <br />
      {"Becoming a storyteller in finance is a journey of 11 steps across three phases:"}
      <br />
      <br />
      <ul className="space-y-3">
        {careerPhases.map((career) => (
          <li
            key={career.label}
            className="grid grid-cols-[14px_1fr] sm:grid-cols-[14px_200px_14px_1fr]"
          >
            <span aria-hidden="true">•</span>
            <span className="max-sm:font-semibold">{career.label}</span>
            <span aria-hidden="true" className="max-sm:hidden">:</span>
            <span className="max-sm:col-start-2">{career.description}</span>
          </li>
        ))}
      </ul>
      <br />
      {"Career paths themselves are also less certain than before, but for those willing to build the right skills and stay adaptable, the opportunities to grow have never been greater."}
    </>),
  },
  {
    id: "AI controls",
    icon: <img src={FutureAdvanceTab5} alt="" className="w-5 h-5 object-contain" />,
    title: "How can professionals build the future skills needed to succeed in their careers ?",
    description: (<>
      {"For progression in future career paths, one needs to build future skills in the right way:"}
      <br />
      <br />
      <span className="block mb-2">1. Start with a core set of interpersonal skills.</span>
      <span>2. Then layer specialist technical skills on top as you move into more focused roles.</span>
      <br />
      <br />
      {"The following are the 3 broad types of future skills:"}
      <br />
      <br />
      <ul className="space-y-3">
        {futureSkillTypes.map((career) => (
          <li
            key={career.label}
            className="grid grid-cols-[14px_1fr] sm:grid-cols-[14px_200px_14px_1fr]"
          >
            <span aria-hidden="true">•</span>
            <span className="max-sm:font-semibold">{career.label}</span>
            <span aria-hidden="true" className="max-sm:hidden">:</span>
            <span className="max-sm:col-start-2">{career.description}</span>
          </li>
        ))}
      </ul>
      <br />
      {"Implications for future career paths"}
      <br />
      <br />
      <ul className="space-y-3">
        {futureCareerPath.map((career) => (
          <li
            key={career.label}
            className="grid grid-cols-[14px_1fr] sm:grid-cols-[14px_200px_14px_1fr]"
          >
            <span aria-hidden="true">•</span>
            <span className="max-sm:font-semibold">{career.label}</span>
            <span aria-hidden="true" className="max-sm:hidden">:</span>
            <span className="max-sm:col-start-2">{career.description}</span>
          </li>
        ))}
      </ul>
    </>),
  },
];

const themes = [
  { id: 1, title: "Sustainable Business", image: theme3, path: "/sustainable-business" },
  { id: 2, title: "Innovative Tech", image: theme1, path: "/innovative-tech" },
];

const FutureAdvance = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const [showPinkBox, setShowPinkBox] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const location = useLocation();
  const cameFromFlashcard = location.state?.fromFlashcard === true;
  const currentRoute = location.pathname;

  // Pink box transition only when arriving from the flashcard page
  useEffect(() => {
    if (cameFromFlashcard) {
      const hidePinkBox = setTimeout(() => setShowPinkBox(false), 1200);
      const revealContent = setTimeout(() => setShowContent(true), 800);
      return () => {
        clearTimeout(hidePinkBox);
        clearTimeout(revealContent);
      };
    }
    setShowPinkBox(false);
    setShowContent(true);
  }, [cameFromFlashcard]);

  const activeContent = tabs.find((tab) => tab.id === activeTab);

  return (
    // overflow: clip (not hidden) so the pinned tab visual can use position: sticky
    <div className="remove-scrollbar min-h-screen bg-background" style={{ overflow: "clip" }}>
      <style>{`
        @keyframes pinkBoxCenterExpand {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) scale(3);
            opacity: 0;
          }
        }

        .pink-box-animation {
          animation: pinkBoxCenterExpand 1.6s ease-out forwards;
        }

        .content-fade-in {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <SEO
        title="What Are the Drivers of Future Careers? | ACCA Future Skills"
        description="What Are the Drivers of Future Careers? | ACCA Future Skills"
      />
      <Header />

      {/* Pink Box Animation */}
      {showPinkBox && cameFromFlashcard && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          <div className="pink-box-animation absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#FFD1DF] opacity-90"></div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative bg-black text-white overflow-hidden min-h-[140px]">
        <div className="absolute inset-0">
          <img
            src={futureskillsbanner}
            alt="Future Skills Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="margin-acca container mx-auto relative z-10 sustainable-banner">
          <h1
            style={{
              fontSize: "70px",
              lineHeight: "60px",
              color: "#ffff",
              fontWeight: 700,
            }}
          >
            Future Skills<span style={{ color: "#D20024" }}>.</span>
          </h1>
        </div>
      </section>

      {/* Main Content of the page */}
      <section className="pt-0 sm:pt-10 pb-6">
        <div className="custom-container md:px-4 xl:px-0">
          <div
            className={`md:grid md:grid-cols-[11rem_minmax(0,1fr)] xl:grid-cols-12 gap-6 max-w-7xl mx-auto mobile-flex transition-all duration-500 ${
              showContent ? "content-fade-in opacity-100" : "opacity-0"
            }`}
          >
            {/* Sidebar Desktop */}
            <div className="xl:col-span-2 w-[11rem] sidebar-desktop border-r border-gray-300 max-md:hidden md:block">
              {/* Back to Home */}
              <a href="/" className="block">
                <div className="cursor-pointer back-to-home group">
                  <img
                    src={backtohome}
                    alt="Back arrow"
                    className="arrow inline-block align-middle mr-1 transition-transform duration-300 ease-in-out group-hover:-translate-x-2"
                    style={{ width: "22px", height: "16px" }}
                  />
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Back to
                  </span>
                  <br />
                  <span
                    className="home-align"
                    style={{ fontSize: "22px", fontWeight: "500" }}
                  >
                    Home
                  </span>
                </div>
              </a>

              {/* Navigation Items */}
              <nav aria-label="Main navigation">
                <ul className="overflow-hidden list-none p-0 m-0">
                  {/* Interview Prep Series - Top Level */}
                  <li
                    className={`border-t border-b border-gray-300 border-l-0 bg-white hover:bg-gray-50 ${
                      currentRoute === "/interview-prep-series" ? "mr-[-1px]" : ""
                    }`}
                  >
                    <div
                      className={
                        currentRoute === "/interview-prep-series"
                          ? ""
                          : "border-r-4 border-r-gray-400"
                      }
                    >
                      <a
                        href="/interview-prep-series"
                        className={`flex items-center px-3 py-2 min-h-[32px] w-full text-[13px] leading-4 ml-2 ${
                          currentRoute === "/interview-prep-series"
                            ? "text-black font-medium"
                            : "text-gray-500 font-normal hover:text-gray-700"
                        }`}
                      >
                        Interview Prep Series
                      </a>
                    </div>
                  </li>

                  {/* ACCA Flashcards - Top Level with Children */}
                  <li
                    className={`border-b border-gray-300 border-l-0 bg-white ${
                      currentRoute === "/acca-flashcards" ? "mr-[-1px]" : ""
                    }`}
                  >
                    <div
                      className={
                        currentRoute === "/acca-flashcards"
                          ? ""
                          : "border-r-4 border-r-gray-400"
                      }
                    >
                      <a
                        href="/acca-flashcards"
                        className={`flex items-center px-3 py-2 min-h-[32px] w-full text-[13px] leading-4 ml-2 ${
                          currentRoute === "/acca-flashcards"
                            ? "text-black font-medium"
                            : "text-gray-500 font-normal hover:text-gray-700"
                        }`}
                      >
                        ACCA Flashcards
                      </a>
                    </div>

                    <ul className="list-none p-0 m-0 border-t border-gray-200">
                      {flashcardLinks.map((item) => (
                        <li
                          key={item.path}
                          className={`border-b border-gray-200 last:border-b-0 bg-white hover:bg-gray-50 ${
                            currentRoute === item.path ? "mr-[-1px]" : ""
                          }`}
                        >
                          <a
                            href={item.path}
                            className={`flex items-center px-3 py-2 min-h-[32px] w-full pl-8 text-[13px] leading-4 ${
                              currentRoute === item.path
                                ? "text-black font-semibold"
                                : "text-gray-500 font-normal hover:text-gray-700"
                            }`}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Sidebar Mobile (breadcrumb) */}
            <div className="w-screen max-w-none col-span-2 space-y-0 sidebar-mobile display-side relative left-1/2 -translate-x-1/2 sm:static sm:w-full sm:max-w-full">
              <a href="" className="cursor-pointer block navigation">
                <a href="/">
                  <span> Home /</span>
                </a>{" "}
                <a href="/acca-flashcards">
                  <span>ACCA PI Flashcards /</span>
                </a>
                <a href="#">
                  <span style={{ fontWeight: "600" }}> Future Skills</span>
                </a>
              </a>
            </div>

            {/* Page Content */}
            <div className="xl:col-span-10 min-w-0 space-y-6 mobile-padding">
              {/* Level Tabs (Beginner / Advance) */}
              <div role="tablist" aria-label="Level" className="flex gap-6 mt-4">
                {levels.map((level) => {
                  const isActive = currentRoute === level.path;
                  return (
                    <a
                      key={level.path}
                      href={level.path}
                      role="tab"
                      aria-selected={isActive}
                      className={`pb-1 text-[15px] border-b-[3px] transition-colors duration-200 text-black ${
                        isActive ? "border-[#ccc]" : "border-transparent"
                      }`}
                    >
                      {level.label}
                    </a>
                  );
                })}
              </div>

              {/* Tabs Navigation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-3 xl:gap-6 mt-4 mb-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`button-style flex items-center gap-2 min-w-0 px-3 py-3 text-left leading-tight text-[16px] lg:text-[15px] xl:text-[18px] transition-colors duration-200 ${
                      activeTab === tab.id
                        ? "font-bold"
                        : "border-color text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <span className="shrink-0">{tab.icon}</span>
                    <span className="min-w-0 break-words">{tab.id}</span>
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0" />
                  </button>
                ))}
              </div>

              {/* Tab Content - Title & Description */}
              {activeContent && (
                <div className="space-y-6">
                  <h2 className="text-[30px] sm:text-[40px] font-bold leading-[36px] sm:leading-[50px] mb-0 -mt-[15px]">
                    {activeContent.title.replace(/\?$/, "")}
                    <span style={{ color: "#C80000" }}>?</span>
                  </h2>
                  <div className="text-[14px] sm:text-[18px] leading-[18px] sm:leading-[22px] mt-[20px]">{activeContent.description}</div>
                </div>
              )}

              {/* Tab Visual */}
              <FutureAdvanceVisual activeTab={activeTab} />

              {/* Links */}
              <div className="flex gap-5">
                <div className="flex items-center">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: "15px" }}
                    className="text-red-600 hover:text-red-700 font-medium text-sm transition-colors duration-200"
                  >
                    Click here to learn more
                  </a>
                  <span
                    className="inline-flex items-start ml-2"
                    style={{ color: "rgb(200, 0, 0)" }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5 12h14M13 5l7 7-7 7"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                </div>
                <div className="flex items-center">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: "15px" }}
                    className="text-red-600 hover:text-red-700 font-medium text-sm transition-colors duration-200"
                  >
                    Download Flashcard
                  </a>
                  <span
                    className="inline-flex items-start ml-2"
                    style={{ color: "rgb(200, 0, 0)" }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5 12h14M13 5l7 7-7 7"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Video */}
              {/* TODO: pass src (and optional poster) once the video is available */}
              <VideoSection title="Sustainable Business: An Overview" />

              {/* Related Themes */}
              <div className="mt-12 theme-css">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Related Themes
                </h3>
                <div className="bg-[#CF001B] h-[2px] w-[60px] mb-4"></div>

                <div className="grid grid-cols-[minmax(0,65fr)_minmax(0,35fr)] gap-6 max-w-7xl mx-auto">
                  <div className="flex gap-6 justify-start">
                    {themes.map((theme) => (
                      <div key={theme.id} className="w-1/2 overflow-hidden">
                        <a
                          href={theme.path}
                          aria-label={theme.title}
                          className="cursor-pointer block"
                        >
                          <img
                            src={theme.image}
                            alt=""
                            className="w-full h-[200px] object-cover"
                          />
                        </a>
                      </div>
                    ))}
                  </div>
                  <div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FutureAdvance;
