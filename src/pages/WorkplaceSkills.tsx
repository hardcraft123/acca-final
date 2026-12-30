import { useState, useEffect } from "react";
import backtohome from "../assets/image/backtohome.png";
import interviewbanner from "../assets/image/interviewbanner.png";
import videoicon from "../assets/image/videoicon.png";
import { useNavigate, useLocation } from "react-router-dom";
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import { X } from "lucide-react";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import sample from "../assets/image/sample.pdf";
import image1 from "../assets/image/professional-impact/series1-image1.jpg";
import image2 from "../assets/image/professional-impact/series1-image2.jpg";
import image3 from "../assets/image/professional-impact/series1-image3.jpg";
import image4 from "../assets/image/professional-impact/series1-image4.jpg";
import image5 from "../assets/image/professional-impact/series2-image1.jpg";
import image6 from "../assets/image/professional-impact/series2-image2.jpg";
import image7 from "../assets/image/professional-impact/series2-image3.jpg";
import image8 from "../assets/image/professional-impact/series2-image4.jpg";
import image9 from "../assets/image/professional-impact/series2-image5.jpg";
import image10 from "../assets/image/professional-impact/series3-image1.jpg";
import image11 from "../assets/image/professional-impact/series3-image2.jpg";
import image12 from "../assets/image/professional-impact/series3-image3.jpg";
import image13 from "../assets/image/professional-impact/series3-image4.jpg";
import image14 from "../assets/image/professional-impact/series3-image4.jpg";
import SEO from "@/components/SEO";

interface VideoItem {
  id: string;
  img: string;
  title: string;
  desc: React.ReactNode;
  alt: string;
  iconLabel: string;
  additionalInfo?: React.ReactNode;
  urls: { india: string; global: string; china: string };
}

interface ModuleItem {
  id: string;
  tabLabel: string;
  title: string;
  desc: string | React.ReactNode;
  videos: VideoItem[];
}

const WorkplaceSkills = () => {
  const navigate = useNavigate();
  const [activeModule, setActiveModule] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");
  const location = useLocation();
  const currentRoute = location.pathname;
  const [userCountry, setUserCountry] = useState<string | null>(null);

  // Determine user geolocation via IP on mount
  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.country_code) {
          setUserCountry(data.country_code);
        } else {
          setUserCountry(null);
        }
      })
      .catch((err) => {
        console.error("Geolocation fetch error:", err);
        setUserCountry(null);
      });
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const theme = e.dataTransfer.getData("theme");

    if (theme === "sustainable") navigate("/sustainable");
    else if (theme === "innovative") navigate("/innovative");
    else if (theme === "future") navigate("/future");
  };

  const module1Videos: VideoItem[] = [
    {
      id: "video1",
      img: image1,
      title:
        "'Cross-generational collaboration in the workplace' | ACCA workplace skills series ",
      desc: (
        <>
          {"How we work together shapes what we deliver. In this episode of Finance Forward, four finance professionals from different career stages share practical insights on cross-generational collaboration. Discover how to challenge everyday assumptions, balance speed with judgement, and build the trust needed to drive impactful outcomes."}
          <br />
          <br />
          {"Whether you are an early-career professional seeking guidance or a veteran adviser creating space for new ideas, understanding diverse perspectives keeps your organisation adaptable and ready for what comes next."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Man in a white shirt speaking about creating an impactful CV",
      iconLabel: "Play video on creating an impactful CV",
      additionalInfo: (
        <a
          id="download-vid1"
          href={sample}
          target="_blank"
          rel="noopener noreferrer"
          className=" underline"
          style={{ color: "#c80000" }}
        >
          Download our sample introductory letter and email template (PDF file,
          59.8 KB)
        </a>
      ),
      urls: {
        india: "https://www.youtube.com/embed/XveX3TZU-R0?si=m83rQXmL5acRB4d0",
        global: "https://www.youtube.com/embed/XveX3TZU-R0?si=m83rQXmL5acRB4d0",
        china: "",
      },
    },
    {
      id: "video2",
      img: image2,
      title:
        "How to solve workplace alignment issues | ACCA workplace skills series ",
      desc: (
        <>
          {"Most collaboration challenges happen when people look at the same problem from different angles. In this video, we introduce the A4 framework – a practical tool to help you acknowledge, ask, align, and activate your way to better workplace conversations."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Woman in a white shirt speaking about making a great first impression",
      iconLabel: "Play video on making a great first impression",
      urls: {
        india: "https://www.youtube.com/embed/2-fgWkvrHFU?si=RKBipQg2CcgBHl5T",
        global: "https://www.youtube.com/embed/2-fgWkvrHFU?si=RKBipQg2CcgBHl5T",
        china: "",
      },
    },
    {
      id: "video3",
      img: image3,
      title:
        "A4 framework in action: collaborating across different viewpoints | ACCA workplace skills series",
      desc: (
        <>
          {"Workplace conversations often get stuck when priorities clash."}
          <br />
          <br />
          {"In this demonstration, we put the A4 framework to the test, showing how two colleagues navigate a challenging discussion about a client update."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Woman and man on split screen speaking about crafting a strong LinkedIn profile",
      iconLabel: "Play video on crafting a strong LinkedIn profile",
      urls: {
        india: "https://www.youtube.com/embed/vxJMlCVLff0?si=zWGxDxKgVsxNXzGE",
        global: "https://www.youtube.com/embed/vxJMlCVLff0?si=zWGxDxKgVsxNXzGE",
        china: "",
      },
    },
    {
      id: "video4",
      img: image4,
      title: "Learning across generations | ACCA workplace skills series",
      desc: (
        <>
          {"We often assume that workplace learning flows in one direction."}
          <br />
          <br />
          {"In reality, real growth happens when we stay curious and open to each other."}
          <br />
          <br />
          {"In this video, two finance professionals reflect on what they learned from one another – from simplifying complex client reports to navigating month-end stress with a fresh mindset."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Woman in a blue top speaking about dressing for interview success",
      iconLabel: "Play video on dressing for interview success",
      urls: {
        india: "https://www.youtube.com/embed/Ton4U-92U18?si=TRgND0sg2LReBQM2",
        global: "https://www.youtube.com/embed/Ton4U-92U18?si=TRgND0sg2LReBQM2",
        china: "",
      },
    },
  ];

  // TEMP: placeholder video links (same video as Module 1). Replace with real URLs per video.
  const placeholderUrls = {
    india: "https://www.youtube.com/embed/6-liW6XjIHI",
    global: "https://www.youtube.com/embed/gSPoXh-NYso",
    china:
      "https://play.webvideocore.net/popplayer.php?it=4j7fhilmxwcg&is_link=1&auto_play=0&aspect_ratio=16:9",
  };

  // ---- Module 2 videos (replace img / title / desc / urls with real content) ----
  const module2Videos: VideoItem[] = [
    {
      id: "m2-video1",
      img: image5,
      title:
        "The ASK model: how to communicate for impact and clear decisions - Part 1 | ACCA workplace skills series",
      desc: (
        <>
          {"Explore practical ways to improve how you share updates, write emails and run meetings."}
          <br />
          <br />
          {"Learn how to identify your audience, adjust your message and choose the right medium using the ASK model."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Presenter speaking about writing clear workplace updates",
      iconLabel: "Play video on writing clear workplace updates",
      urls: {
        india: "https://www.youtube.com/embed/kBSFWc254Z0?si=x3UejU55Xr4xuItD",
        global: "https://www.youtube.com/embed/kBSFWc254Z0?si=x3UejU55Xr4xuItD",
        china: "",
      },
    },
    {
      id: "m2-video2",
      img: image6,
      title:
        "The ASK model: how to communicate for impact and clear decisions - Part 2 | ACCA workplace skills series",
      desc: (
        <>
          {"In this video, we share a simple structure (WWW framework) that you can use across updates, emails, meetings and presentations to stay clear."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Presenter speaking about writing professional emails",
      iconLabel: "Play video on writing professional emails",
      urls: {
        india: "https://www.youtube.com/embed/wazOkWx_nUE?si=45yXPUJ7RyCalOpc",
        global: "https://www.youtube.com/embed/wazOkWx_nUE?si=45yXPUJ7RyCalOpc",
        china: "",
      },
    },
    {
      id: "m2-video3",
      img: image7,
      title:
        "Team talk - stories of clear communication | ACCA workplace skills series",
      desc: (
        <>
          {"When we communicate with purpose and care, even small actions can make a meaningful impact."}
          <br />
          <br />
          {"In this video, five finance professionals from around the world share real-life moments where clear communication changed the outcome of their work."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Presenters speaking about presenting with confidence",
      iconLabel: "Play video on presenting with confidence",
      urls: {
        india: "https://www.youtube.com/embed/gBaPIQygKF8?si=U_b7WWgEKxxUphnK",
        global: "https://www.youtube.com/embed/gBaPIQygKF8?si=U_b7WWgEKxxUphnK",
        china: "",
      },
    },
    {
      id: "m2-video4",
      img: image8,
      title:
        "How to give and receive feedback effectively | ACCA workplace skills series",
      desc: (
        <>
          {"In this video, we explore practical ways to master the two-way skill of feedback."}
          <br />
          <br />
          {"You will learn how to use the AID (Action, Impact, Desired outcome) framework to deliver specific, actionable guidance that focuses on behaviour rather than judgement."}
          <br />
          <br />
          {"We also show you how to actively receive feedback using a simple 'listen, confirm and act' routine, keeping conversations useful even when they are unstructured."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Presenter speaking about giving and receiving feedback",
      iconLabel: "Play video on giving and receiving feedback",
      urls: {
        india: "https://www.youtube.com/embed/FQbkOQUjmwc?si=iWnZRrk7GpsignlW",
        global: "https://www.youtube.com/embed/FQbkOQUjmwc?si=iWnZRrk7GpsignlW",
        china: "",
      },
    },
    {
      id: "m2-video5",
      img: image9,
      title:
        "Skills to grow finance careers beyond technical abilities | ACCA workplace skills series",
      desc: (
        <>
          {"While accountants and finance professionals are trained to analyse data and trends, real growth happens when we pause to ask 'why'."}
          <br />
          <br />
          {"Discover how to challenge assumptions, actively listen and embrace diverse viewpoints to reach stronger solutions."}
          <br />
          <br />
          {"In this video, we give you the insights to master the 'ask, listen, build' approach, helping you make smarter decisions and build a healthier work culture."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Presenter speaking about giving and receiving feedback",
      iconLabel: "Play video on giving and receiving feedback",
      urls: {
        india: "https://www.youtube.com/embed/-PJ9sZ_aXKE?si=ABykRMVdbMljn6q0",
        global: "https://www.youtube.com/embed/-PJ9sZ_aXKE?si=ABykRMVdbMljn6q0",
        china: "",
      },
    },
  ];

  // ---- Module 3 videos (replace img / title / desc / urls with real content) ----
  const module3Videos: VideoItem[] = [
    {
      id: "m3-video1",
      img: image10,
      title:
        "Confidential means confidential: protecting trust in small moments | ACCA workplace skills series",
      desc: (
        <>
          {"Confidentiality does not just break in big, obvious moments."}
          <br />
          <br />
          {"Most of the time, it slips through ordinary conversations, quick replies, or when our guard is down."}
          <br />
          <br />
          {"Watch how protecting work-in-progress, internal materials, and client details safeguards trust and professional integrity."}
          <br />
          <br />
          {"Discover how to keep work details within the right boundaries and stay a trusted professional."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Presenter speaking in Module 3 video 1",
      iconLabel: "Play Module 3 video 1",
      urls: {
        india: "https://www.youtube.com/embed/oIOYWKprBV0?si=CW28rMDx86TWDh4z",
        global: "https://www.youtube.com/embed/oIOYWKprBV0?si=CW28rMDx86TWDh4z",
        china: "",
      },
    },
    {
      id: "m3-video2",
      img: image11,
      title:
        "The missed handover: protecting reputation and team trust | ACCA workplace skills series",
      desc: (
        <>
          {"Problems grow fastest in the gaps."}
          <br />
          <br />
          {"When someone goes quiet or leaves without a proper handover, the team is left guessing, pressure spreads, and reputation takes a hit."}
          <br />
          <br />
          {"Watch how professional conduct and clear communication change the outcome when timelines are tight or transitions happen."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Presenters speaking in Module 3 video 2",
      iconLabel: "Play Module 3 video 2",
      urls: {
        india: "https://www.youtube.com/embed/2NaHupVYjFk?si=baucFwH3-LGI3Snh",
        global: "https://www.youtube.com/embed/2NaHupVYjFk?si=baucFwH3-LGI3Snh",
        china: "",
      },
    },
    {
      id: "m3-video3",
      img: image12,
      title:
        "The mistake moment: course correction and keeping trust intact | ACCA workplace skills series",
      desc: (
        <>
          {"Mistakes happen, but what you do next matters the most."}
          <br />
          <br />
          {"When errors occur, naming them early, correcting them clearly and changing the habit stops confusion from spreading."}
          <br />
          <br />
          {"Watch how transparency and ownership protect your professional reputation and keep trust intact."}
          <br />
          <br />
          {/* {"Discover how to handle setbacks with confidence and stay a reliable professional."}
          <br />
          <br /> */}
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Presenter speaking in Module 3 video 3",
      iconLabel: "Play Module 3 video 3",
      urls: {
        india: "https://www.youtube.com/embed/DPz9MeVXGCc?si=8qdxG0qRS4b6WWUg",
        global: "https://www.youtube.com/embed/DPz9MeVXGCc?si=8qdxG0qRS4b6WWUg",
        china: "",
      },
    },
    {
      id: "m3-video4",
      img: image13,
      title:
        "Belonging and inclusion at work: shaping a respectful culture at work | ACCA workplace skills series",
      desc: (
        <>
          {"Belonging is an essential part of professional conduct. It shapes how people contribute, collaborate and grow."}
          <br />
          <br />
          {"Watch how everyday moments - from how team members are welcomed and heard to how credit is shared and context is given - decide whether a workplace feels fair and respectful."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Presenters speaking in Module 3 video 4",
      iconLabel: "Play Module 3 video 4",
      urls: {
        india: "https://www.youtube.com/embed/cWIqAM-p1UM?si=06X-0cXJssP7H6_E",
        global: "https://www.youtube.com/embed/cWIqAM-p1UM?si=06X-0cXJssP7H6_E",
        china: "",
      },
    },
    {
      id: "m3-video5",
      img: image14,
      title:
        "Finance forward: everyday choices at work | ACCA workplace skills series",
      desc: (
        <>
          {"The quieter moments at work are often the ones that matter most."}
          <br />
          <br />
          {"Watch this conversation on the everyday choices that shape professional trust, discretion and long-term reputation."}
          <br />
          <br />
          {"From handling sensitive information with care to maintaining commitment and building genuine connections, discover what true professionalism looks like behind the scenes."}
          <br />
          <br />
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      alt: "Presenters speaking in Module 3 video 4",
      iconLabel: "Play Module 3 video 4",
      urls: {
        india: "https://youtu.be/9lRqaQp3BRU",
        global: "https://youtu.be/9lRqaQp3BRU",
        china: "",
      },
    },
  ];

  const modules: ModuleItem[] = [
    {
      id: "module-1",
      tabLabel: "Series 1",
      title: "Cross generational collaboration in the workplace ",
      desc: (
        <>
          {"How we work together shapes what we deliver. In this episode of Finance Forward, four finance professionals share insights on cross-generational collaboration. Learn to challenge assumptions, balance speed with judgement and build trust for impactful outcomes."}
          <br/>
          <br/>
          {"Watch how understanding diverse perspectives and applying the A4 (ask, align, and activate) framework help teams navigate complex discussions, build trust, and stay adaptable for what comes next."}
          <br/>
          <br/>
          {"Build your workplace skills with ACCA. Discover more resources at "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      videos: module1Videos,
    },
    {
      id: "module-2",
      tabLabel: "Series 2",
      title: "How everyday communication shapes career ",
      desc: (
        <>
          {"Communication is not just about sounding good. It is about making decisions faster, building trust and getting work done right the first time."}
          <br/>
          <br/>
          {"In this series, we explore how everyday communication shapes your career. We give you the tools to make small shifts in how you handle updates, emails, presentations and feedback."}
          <br/>
          <br/>
          {"Build your workplace skills with ACCA "}
          <a
            href="https://skills.accaglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "#c80000" }}
          >
            skills.accaglobal.com
          </a>
        </>
      ),
      videos: module2Videos,
    },
    {
      id: "module-3",
      tabLabel: "Series 3",
      title:
        "Building trust: responsibility, inclusion and professional conduct at the workplace",
        desc: (
          <>
            {"In this series, we explore trust, responsibility, inclusion and professional conduct. Rather than treating these as abstract ideas, we focus on the everyday choices you make in meetings, messages and mistakes. We give you the insights to navigate these moments with confidence, helping you build lasting relationships and drive your career forward."}
            <br/>
            <br/>
            {"Build your workplace skills with ACCA "}
            <a
              href="https://skills.accaglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ color: "#c80000" }}
            >
              skills.accaglobal.com
            </a>
          </>
        ),
      videos: module3Videos,
    },
  ];

  const currentModule = modules[activeModule];

  const getVideoUrlForCountry = (video: VideoItem): string => {
    if (userCountry === "IN") {
      return video.urls.india;
    } else if (userCountry === "CN") {
      return video.urls.china;
    } else {
      return video.urls.global;
    }
  };

  const handlePlayVideo = (video: VideoItem) => {
    const selectedUrl = getVideoUrlForCountry(video);
    setCurrentVideoUrl(selectedUrl);
    setIsVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setIsVideoModalOpen(false);
    setCurrentVideoUrl("");
  };

  return (
    <>
      <SEO
        title="Workplace Skills Series | ACCA"
        description="Workplace Skills Series | ACCA virtual skills"
      />
      <div className="remove-scrollbar min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="relative bg-black text-white overflow-hidden min-h-[200px]">
          <div className="absolute inset-0">
            <img
              src={interviewbanner}
              alt="Interview Prep Series banner. Close-up of hands over a desk, one writing notes or providing feedback with a pen."
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0"></div>
          </div>
          <div className="margin-acca container mx-auto relative z-10 flashcard-banner">
            <div className="">
              <h1
                className=""
                style={{
                  fontSize: "70px",
                  lineHeight: "60px",
                  color: "#ffff",
                  whiteSpace: "0%",
                  fontWeight: 700,
                }}
              >
                Workplace Skills Series
                <span style={{ color: "#D20024" }}>.</span>
              </h1>
            </div>
          </div>
        </section>

        {/* Sidebar Mobile*/}
        <div className="inter-breadcrumbs">
          <div className="w-screen max-w-none col-span-2 space-y-0 sidebar-mobile display-side relative left-1/2 -translate-x-1/2 sm:static sm:w-full sm:max-w-full">
            <a href="" className="cursor-pointer block navigation">
              <a href="/">
                <span> Home /</span>
              </a>{" "}
              <a href="#">
                <span style={{ fontWeight: "600" }}>Workplace Skills Series</span>
              </a>
            </a>
          </div>
        </div>

        {/* Main Content of the page */}
        <section className="pt-10 pb-6 interview-page">
          <div className="custom-container">
            <div className="grid grid-cols-12 gap-6 max-w-7xl mx-auto mobile-flex">
              {/* Sidebar Desktop for Interview Page */}
              <div className="col-span-2 w-[11rem] sidebar-desktop border-r border-gray-300 max-md:hidden md:block">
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
                        currentRoute === "/interview-prep-series"
                          ? "mr-[-1px]"
                          : ""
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
                          className={`
                            flex items-center px-3 py-2
                            min-h-[32px]
                            w-full
                            text-[13px] leading-4 ml-2
                            ${
                              currentRoute === "/interview-prep-series"
                                ? "text-black font-semibold"
                                : "text-gray-500 font-normal hover:text-gray-700"
                            }
                          `}
                        >
                          Interview Prep Series
                        </a>
                      </div>
                    </li>

                    {/* ACCA Flashcards - Top Level */}
                    <li
                      className={`border-b border-gray-300 border-l-0 bg-white hover:bg-gray-50 ${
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
                          className={`
                            flex items-center px-3 py-2
                            min-h-[32px]
                            w-full
                            text-[13px] leading-4 ml-2
                            ${
                              currentRoute === "/acca-flashcards"
                                ? "text-black font-medium"
                                : "text-gray-500 font-normal hover:text-gray-700"
                            }
                          `}
                        >
                          ACCA Flashcards
                        </a>
                      </div>
                    </li>

                    {/* Workplace Skills Series - Top Level (Active on this page) */}
                    <li
                      className={`border-t border-b border-gray-300 border-l-0 bg-white hover:bg-gray-50 ${
                        currentRoute === "/workplace-skills-series"
                          ? "mr-[-1px]"
                          : ""
                      }`}
                    >
                      <div
                        className={
                          currentRoute === "/workplace-skills-series"
                            ? ""
                            : "border-r-4 border-r-gray-400"
                        }
                      >
                        <a
                          href="/workplace-skills-series"
                          className={`
                            flex items-center px-3 py-2
                            min-h-[32px]
                            w-full
                            text-[13px] leading-4 ml-2
                            ${
                              currentRoute === "/workplace-skills-series"
                                ? "text-black font-semibold"
                                : "text-gray-500 font-normal hover:text-gray-700"
                            }
                          `}
                        >
                          Workplace Skills Series
                        </a>
                      </div>
                    </li>
                  </ul>
                </nav>
              </div>

              {/* Workplace Skills Series */}
              <div className="col-span-10 max-[768px]:col-start-2 space-y-6 interview-prep">
                <h2 className="h2-fonts mb-2 mt-0">
                  Get ready for the workplace.
                </h2>
                <p className="mb-0 main-p" style={{ marginBottom: "35px" }}>
                  Your career is more than just a job; it is a journey of
                  continuous growth and choices that define your reputation.
                  This three-part series equips you with the essential skills to
                  navigate the modern workplace with clarity, confidence, and
                  purpose.
                </p>

                {/* Module Tabs */}
                <div
                  role="tablist"
                  aria-label="Workplace modules"
                  className="flex flex-wrap gap-x-10 gap-y-2 !mt-0 mb-8"
                >
                  {modules.map((module, i) => {
                    const isActive = activeModule === i;
                    return (
                      <button
                        key={module.id}
                        type="button"
                        role="tab"
                        id={`tab-${module.id}`}
                        aria-selected={isActive}
                        aria-controls={`panel-${module.id}`}
                        onClick={() => setActiveModule(i)}
                        className="bg-transparent border-0 p-0 cursor-pointer text-[20px] md:text-[26px] leading-[1.3]"
                        style={{
                          color: isActive ? "#000" : "#6B7280",
                          fontWeight: isActive ? 700 : 500,
                          paddingBottom: "4px",
                          borderBottom: isActive
                            ? "4px solid #d1d1d1"
                            : "4px solid transparent",
                        }}
                      >
                        {module.tabLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Active Module Content */}
                <div
                  role="tabpanel"
                  id={`panel-${currentModule.id}`}
                  aria-labelledby={`tab-${currentModule.id}`}
                  key={currentModule.id}
                >
                  <h3
                    style={{
                      fontSize: "36px",
                      lineHeight: "44px",
                      fontWeight: 700,
                      marginTop: 0,
                      marginBottom: "16px",
                    }}
                  >
                    {currentModule.title}
                  </h3>
                  <p className="mb-0 main-p" style={{ marginBottom: "35px" }}>
                    {currentModule.desc}
                  </p>

                  {/* Video Grid */}
                  {currentModule.videos.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 row-gaps">
                      {currentModule.videos.map((video) => (
                        <div key={video.id} className="flex flex-col">
                          <div className="flex items-center justify-center overflow-hidden relative">
                            <div className="relative w-full h-full cursor-pointer">
                              <img
                                src={video.img}
                                alt={video.alt}
                                className="w-full h-full object-cover"
                              />
                              <div
                                className="absolute inset-0"
                                style={{
                                  backgroundColor: "rgba(0, 0, 0, 0.45)",
                                }}
                                aria-hidden="true"
                              ></div>
                              <button
                                onClick={() => handlePlayVideo(video)}
                                aria-label={video.iconLabel}
                                className="absolute inset-0 flex items-center justify-center"
                              >
                                <div className="w-auto h-auto flex items-center justify-center hover:scale-110 transition-transform">
                                  <img
                                    src={videoicon}
                                    alt=""
                                    aria-hidden="true"
                                    className="videoicon"
                                  />
                                </div>
                              </button>
                            </div>
                          </div>
                          <h3 className="mt-4">{video.title}</h3>
                          <p className="mt-2 text-gray-600 text-sm">
                            {video.desc}
                          </p>
                          {/* <div className="mt-2 text-gray-700 text-sm addiinfo">
                            {video.additionalInfo}
                          </div> */}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600">Content coming soon.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Modal */}
        <Dialog open={isVideoModalOpen} onOpenChange={setIsVideoModalOpen}>
          <DialogContent className="max-w-none w-screen h-screen p-0 bg-color">
            <DialogClose asChild>
              <button
                className="absolute top-4 right-4 z-50 text-white hover:text-gray-300 transition-colors videocross"
                onClick={closeVideoModal}
              >
                <X size={32} />
              </button>
            </DialogClose>
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-full max-w-6xl aspect-video">
                {currentVideoUrl && (
                  <iframe
                    src={currentVideoUrl}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Interview Prep Video"
                  />
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Footer />
      </div>
    </>
  );
};

export default WorkplaceSkills;