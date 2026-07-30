import { useState, useEffect, useRef } from "react";

import logoImg from "@/imports/HRLogo.png";
import heroImg from "@/imports/Hero.jfif";
import aboutImg from "@/imports/About.jfif";
import retreatImg from "@/imports/Corporate_Retreat.jfif";
import ind1Img from "@/imports/Industries.jfif";
import ind2Img from "@/imports/Industries2.jfif";
import ind3Img from "@/imports/Industries__2_.jfif";
import partnersImg from "@/imports/partners_logos.png";
import leadershipImg from "@/imports/smFvFPrQ-UdQmTolsGNamIaWjlMgRP7UgYWC-y7uVSMSs8OdstJ8wmfloyd9mMJiDoDxgTQHvR1E9XiAHF5EC0Xnt13FNNm5VKwkTEyMs8PmOK85S5NPzGFfTne51w5BvGo5Rncui3RjpczWULZouocpoFUCFvPt0Wg693tfdKFiZra0WRJUd-iouVS5R29a.jfif";

type Page =
  | "home"
  | "about"
  | "services"
  | "industries"
  | "retreats"
  | "cases"
  | "contact";

// ── Hooks ──────────────────────────────────────────────────────────────────

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, [threshold]);
  return scrolled;
}

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function useCounter(target: number, active: boolean, duration = 1600) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

// ── Icons ──────────────────────────────────────────────────────────────────

const ChartIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-6 h-6"
  >
    <path
      d="M3 3v18h18M7 16l4-4 4 4 4-4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const PeopleIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-6 h-6"
  >
    <path
      d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const TargetIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-6 h-6"
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);
const StarIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-6 h-6"
  >
    <polygon
      points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      strokeLinejoin="round"
    />
  </svg>
);
const BuildingIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-6 h-6"
  >
    <path
      d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
      strokeLinejoin="round"
    />
    <path d="M9 22V12h6v10" strokeLinejoin="round" />
  </svg>
);
const HandshakeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-6 h-6"
  >
    <path
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      strokeLinejoin="round"
    />
  </svg>
);
const BriefcaseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-6 h-6"
  >
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" strokeLinejoin="round" />
    <path d="M12 12v.01" strokeLinecap="round" />
  </svg>
);
const CompassIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-6 h-6"
  >
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);
const EmailIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-5 h-5"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const PhoneIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-5 h-5"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.81a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const ArrowRightIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="w-4 h-4"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);
const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    className="w-4 h-4"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ICON_MAP: Record<string, () => JSX.Element> = {
  chart: ChartIcon,
  people: PeopleIcon,
  target: TargetIcon,
  star: StarIcon,
  building: BuildingIcon,
  handshake: HandshakeIcon,
  briefcase: BriefcaseIcon,
  compass: CompassIcon,
};

// ── Data ───────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    title: "HR Strategy & Consulting",
    desc: "Design and implement people strategies fully aligned to your business objectives — from workforce planning and HR policy to organisational design.",
    icon: "briefcase",
    category: "Strategic HR",
  },
  {
    title: "Talent Acquisition & Management",
    desc: "Build robust pipelines, structured assessment frameworks, and onboarding programmes that attract and retain high-calibre talent.",
    icon: "people",
    category: "Strategic HR",
  },
  {
    title: "HR Audit & Compliance",
    desc: "Rigorous independent reviews of HR systems, processes, and labour-law compliance with actionable improvement roadmaps.",
    icon: "chart",
    category: "Strategic HR",
  },
  {
    title: "Leadership Development",
    desc: "Bespoke programmes that build the mindset, capabilities, and executive presence your organisation needs to lead at scale.",
    icon: "star",
    category: "Leadership & Talent",
  },
  {
    title: "Executive Coaching",
    desc: "One-on-one coaching engagements for C-suite leaders and high-potential managers navigating complex business challenges.",
    icon: "target",
    category: "Leadership & Talent",
  },
  {
    title: "Succession Planning",
    desc: "Identify, develop, and retain next-generation leaders through structured talent reviews and accelerated development tracks.",
    icon: "compass",
    category: "Leadership & Talent",
  },
  {
    title: "Organisational Development",
    desc: "Redesign structures, cultures, and processes to drive agility, performance, and sustainable growth across the enterprise.",
    icon: "building",
    category: "Organisational Excellence",
  },
  {
    title: "Business Advisory",
    desc: "Strategic counsel for founders, MDs, and boards on people-centric business decisions, mergers, and transformation agendas.",
    icon: "handshake",
    category: "Business Advisory",
  },
];

const INDUSTRIES = [
  {
    name: "FMCG",
    img: ind2Img,
    desc: "Fast-moving consumer goods businesses scaling operations and developing robust field-force capability.",
  },
  {
    name: "Logistics & Supply Chain",
    img: ind1Img,
    desc: "Logistics operators building high-performance driver, warehouse, and operations leadership teams.",
  },
  {
    name: "Real Estate & Construction",
    img: ind3Img,
    desc: "Developers and property firms embedding professional HR practices and project-leadership capability.",
  },
  {
    name: "Agriculture & Agribusiness",
    img: null,
    desc: "Agribusinesses structuring people systems that support seasonal complexity and rural workforce management.",
  },
  {
    name: "Renewable Energy",
    img: null,
    desc: "Energy firms attracting technical talent and building organisational capability for a net-zero future.",
  },
  {
    name: "Media & Entertainment",
    img: null,
    desc: "Creative organisations developing leadership and culture frameworks that unlock creative high performance.",
  },
  {
    name: "Cold Chain",
    img: null,
    desc: "Temperature-controlled logistics companies building specialist workforce capability and operational discipline.",
  },
  {
    name: "Waste Management",
    img: null,
    desc: "Environmental services firms professionalising their people practices to deliver sustainable business outcomes.",
  },
];

const WHY_CARDS = [
  {
    title: "Business-first approach",
    desc: "Every people solution is engineered to deliver measurable commercial outcomes — not just HR best practice for its own sake.",
    icon: "briefcase",
  },
  {
    title: "Experienced professionals",
    desc: "Our consultants bring deep operational experience across Nigerian and pan-African business environments.",
    icon: "star",
  },
  {
    title: "Tailored solutions",
    desc: "We reject generic templates. Every engagement begins with a rigorous diagnosis of your organisation's unique context.",
    icon: "target",
  },
  {
    title: "Practical execution",
    desc: "We work alongside you through implementation — transferring capability and ensuring solutions stick beyond the engagement.",
    icon: "chart",
  },
  {
    title: "Measurable outcomes",
    desc: "We establish clear metrics at outset and track impact so you can demonstrate the ROI of people investments to your board.",
    icon: "building",
  },
  {
    title: "Long-term partnerships",
    desc: "Our deepest client relationships span years, not weeks — because sustainable transformation requires sustained commitment.",
    icon: "handshake",
  },
];

const CASE_STUDIES = [
  {
    industry: "FMCG",
    company: "Leading FMCG Manufacturer",
    challenge:
      "A mid-sized FMCG company was experiencing 42% annual employee turnover and had no structured succession plan for senior commercial roles.",
    solution:
      "We designed a comprehensive talent management framework including competency profiles, structured performance management, and a 12-month high-potential development track.",
    outcome:
      "40% reduction in turnover within 18 months; three high-potential staff successfully promoted to senior leadership roles.",
    color: "#7B4F9E",
  },
  {
    industry: "Logistics",
    company: "National Logistics Group",
    challenge:
      "Rapid fleet and headcount expansion had outpaced management capability, resulting in poor driver performance, safety incidents, and customer complaints.",
    solution:
      "Delivered a bespoke Operations Leadership Programme for 28 middle managers, redesigned the performance management system, and embedded weekly leadership rhythms.",
    outcome:
      "Customer satisfaction scores improved by 31%; reportable safety incidents fell by 57% over 12 months.",
    color: "#73C6DD",
  },
  {
    industry: "Real Estate",
    company: "Premium Real Estate Developer",
    challenge:
      "A rapidly growing property developer lacked a formal HR function, resulting in inconsistent hiring, pay-equity issues, and rising attrition among project managers.",
    solution:
      "Conducted a full HR audit, established an HR department, implemented job evaluation and salary banding, and delivered a structured onboarding programme.",
    outcome:
      "Project-manager attrition reduced from 38% to 11%; staff satisfaction survey score increased from 52% to 79%.",
    color: "#0F172A",
  },
  {
    industry: "SME",
    company: "Growth-stage Technology SME",
    challenge:
      "A 60-person fintech startup was scaling aggressively but lacked the culture, structure, and leadership depth to sustain growth without founder dependency.",
    solution:
      "Facilitated a culture diagnostic and redesign, introduced an OKR-based performance system, and ran a six-month leadership development programme for the senior team.",
    outcome:
      "Revenue per employee increased by 22%; the business successfully raised a Series A with investor confidence in leadership depth cited as a key factor.",
    color: "#7B4F9E",
  },
];

const RETREAT_OFFERINGS = [
  {
    title: "Executive Strategy Retreats",
    desc: "Immersive offsite sessions that align leadership teams around strategic priorities and drive executive decision-making.",
  },
  {
    title: "Leadership Development Retreats",
    desc: "Structured residential programmes combining facilitated workshops, coaching, and outdoor leadership challenges.",
  },
  {
    title: "Team Bonding Experiences",
    desc: "Curated activities that build trust, deepen collaboration, and reignite shared purpose across teams.",
  },
  {
    title: "Culture Transformation Retreats",
    desc: "Facilitated sessions that crystallise cultural values, address dysfunction, and chart a path to the desired culture.",
  },
  {
    title: "Employee Engagement Retreats",
    desc: "Celebratory and developmental experiences that recognise achievement and reinvest in workforce motivation.",
  },
  {
    title: "Strategic Planning Workshops",
    desc: "Structured offsite workshops to build annual and three-year strategic plans with full leadership alignment.",
  },
];

const VALUES = [
  {
    title: "Excellence",
    desc: "We set uncompromising standards in every engagement and hold ourselves accountable to delivering world-class outcomes.",
  },
  {
    title: "Integrity",
    desc: "We operate with honesty and ethical rigour — even when it means telling clients what they need to hear, not what they want to.",
  },
  {
    title: "Impact",
    desc: "We measure our success by the measurable, lasting improvements we create in the organisations we partner with.",
  },
  {
    title: "Partnership",
    desc: "We invest in genuine, long-term relationships — treating client challenges as our own and celebrating client wins as ours.",
  },
  {
    title: "Innovation",
    desc: "We combine proven methodologies with fresh thinking to design solutions that are both evidence-based and context-relevant.",
  },
  {
    title: "People-first",
    desc: "We believe organisations thrive when their people thrive — and every solution we design reflects that conviction.",
  },
];

// ── Shared UI ──────────────────────────────────────────────────────────────

function FadeUp({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EFF8] text-[#7B4F9E] text-xs font-semibold tracking-wide uppercase">
      <span className="w-1.5 h-1.5 rounded-full bg-[#7B4F9E]" />
      {label}
    </span>
  );
}

function PrimaryBtn({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 bg-[#7B4F9E] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#6B3F90] transition-all duration-200 shadow-lg shadow-[#7B4F9E]/20 hover:shadow-[#7B4F9E]/30 hover:-translate-y-0.5 ${className}`}
    >
      {children}
    </button>
  );
}

function OutlineBtn({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 border border-[#7B4F9E] text-[#7B4F9E] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#F4EFF8] transition-all duration-200 hover:-translate-y-0.5 ${className}`}
    >
      {children}
    </button>
  );
}

function ServiceCard({
  service,
  setPage,
}: {
  service: (typeof SERVICES)[0];
  setPage: (p: Page) => void;
}) {
  const Icon = ICON_MAP[service.icon] ?? BriefcaseIcon;
  return (
    <div className="group bg-white border border-[#E2E8F0] rounded-2xl p-6 hover:shadow-xl hover:shadow-[#7B4F9E]/8 hover:-translate-y-1 transition-all duration-300">
      <div className="w-11 h-11 bg-[#F4EFF8] rounded-xl flex items-center justify-center text-[#7B4F9E] mb-4 group-hover:bg-[#7B4F9E] group-hover:text-white transition-all duration-300">
        <Icon />
      </div>
      <h3 className="font-bold text-[#0F172A] text-lg mb-2 leading-snug">
        {service.title}
      </h3>
      <p className="text-[#475569] text-sm leading-relaxed mb-5">
        {service.desc}
      </p>
      <button
        onClick={() => {
          setPage("services");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="text-[#7B4F9E] text-sm font-semibold flex items-center gap-1.5 hover:gap-2.5 transition-all duration-200"
      >
        Learn More <ArrowRightIcon />
      </button>
    </div>
  );
}

function CTASection({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-[#7B4F9E] via-[#8B5FBE] to-[#5A3A7A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeUp>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
            Ready to Transform Your Organisation?
          </h2>
          <p className="text-white/75 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's work together to build stronger leaders, better teams, and
            high-performing organisations that deliver lasting results.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                setPage("contact");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 bg-white text-[#7B4F9E] px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#F4EFF8] transition-all duration-200 shadow-xl hover:-translate-y-0.5"
            >
              Book a Consultation <ArrowRightIcon />
            </button>
            <button
              onClick={() => {
                setPage("contact");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 border border-white/40 text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5"
            >
              Contact Our Team
            </button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ── Navigation ─────────────────────────────────────────────────────────────

function Nav({
  currentPage,
  setPage,
}: {
  currentPage: Page;
  setPage: (p: Page) => void;
}) {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = currentPage === "home";

  const links: { label: string; page: Page }[] = [
    { label: "About", page: "about" },
    { label: "Services", page: "services" },
    { label: "Industries", page: "industries" },
    { label: "Retreats", page: "retreats" },
    { label: "Case Studies", page: "cases" },
  ];

  const navigate = (page: Page) => {
    setPage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const textColor = scrolled || !isHome ? "text-[#0F172A]" : "text-white";
  const logoFilter = scrolled || !isHome ? "" : "brightness-0 invert";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || !isHome ? "bg-white/96 backdrop-blur-md shadow-sm border-b border-[#E2E8F0]" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button onClick={() => navigate("home")} className="shrink-0">
            <img
              src={logoImg}
              alt="HResources Limited"
              className={`h-15 md:h-19 w-auto object-contain transition-all duration-300 ${logoFilter}`}
            />
          </button>

          <div className="hidden lg:flex items-center gap-0.5">
            {links.map((link) => (
              <button
                key={link.page}
                onClick={() => navigate(link.page)}
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  currentPage === link.page
                    ? "text-[#7B4F9E] bg-[#F4EFF8]"
                    : scrolled || !isHome
                      ? "text-[#475569] hover:text-[#7B4F9E] hover:bg-[#F4EFF8]"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("contact")}
              className="hidden md:inline-flex items-center gap-2 bg-[#7B4F9E] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#6B3F90] transition-all duration-200 shadow-md shadow-[#7B4F9E]/20 hover:-translate-y-0.5"
            >
              Schedule Consultation
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${textColor}`}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E2E8F0] py-3 px-1 pb-4">
            {[
              { label: "Home", page: "home" as Page },
              ...links,
              { label: "Contact", page: "contact" as Page },
            ].map((link) => (
              <button
                key={link.page}
                onClick={() => navigate(link.page)}
                className={`w-full text-left px-4 py-3 text-sm font-medium rounded-xl mb-0.5 transition-all ${
                  currentPage === link.page
                    ? "text-[#7B4F9E] bg-[#F4EFF8]"
                    : "text-[#475569] hover:text-[#7B4F9E] hover:bg-[#F4EFF8]"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="px-3 pt-2">
              <button
                onClick={() => navigate("contact")}
                className="w-full bg-[#7B4F9E] text-white px-4 py-3 rounded-xl text-sm font-semibold hover:bg-[#6B3F90] transition-all"
              >
                Schedule a Consultation
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────

function Footer({ setPage }: { setPage: (p: Page) => void }) {
  const navigate = (page: Page) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const footerLinks: { label: string; page: Page }[] = [
    { label: "Services", page: "services" },
    { label: "Industries", page: "industries" },
    { label: "About", page: "about" },
    { label: "Corporate Retreats", page: "retreats" },
    { label: "Case Studies", page: "cases" },
    { label: "Contact", page: "contact" },
  ];
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="sm:col-span-2">
            <img
              src={logoImg}
              alt="HResources Limited"
              className="h-10 w-auto object-contain brightness-0 invert mb-5"
            />
            <p className="text-white/55 text-sm leading-relaxed max-w-xs">
              Building High-Performing Organizations Through People, Performance
              & Growth.
            </p>
            <div className="mt-6">
              <a
                href="https://www.linkedin.com/in/muokapelatiah"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-10 h-10 bg-white/10 hover:bg-[#7B4F9E] rounded-full items-center justify-center transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm tracking-wide mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((l) => (
                <li key={l.page}>
                  <button
                    onClick={() => navigate(l.page)}
                    className="text-white/55 hover:text-[#73C6DD] text-sm transition-colors duration-200"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm tracking-wide mb-5">
              Contact
            </h4>
            <ul className="space-y-4 text-sm text-white/55">
              <li className="flex items-start gap-2.5">
                <span className="text-[#73C6DD] mt-0.5 shrink-0">
                  <EmailIcon />
                </span>
                <span className="break-all">info.hresourcesltd@gmail.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#73C6DD] mt-0.5 shrink-0">
                  <PhoneIcon />
                </span>
                <span>
                  +234 904 545 2813
                  <br />
                  +234 706 654 1103
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-xs">
            © 2024 HResources Limited. All rights reserved.
          </p>
          <p className="text-white/35 text-xs">Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}

// ── Home Page ──────────────────────────────────────────────────────────────

function StatCounter({
  target,
  suffix = "",
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const { ref, visible } = useInView();
  const count = useCounter(target, visible);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-extrabold text-white mb-1">
        {count}
        {suffix}
      </div>
      <div className="text-white/60 text-sm font-medium">{label}</div>
    </div>
  );
}

function HomePage({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center">
        <img
          src={heroImg}
          alt="Executive strategy meeting"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/70 to-[#0F172A]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#73C6DD] animate-pulse" />
              <span className="text-white/90 text-xs font-semibold tracking-widest uppercase">
                Nigeria's Premier HR Consultancy
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] mb-7">
              Building High-Performing Organisations Through{" "}
              <span className="text-[#73C6DD]">
                People, Performance & Growth
              </span>
            </h1>
            <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
              We help startups, SMEs, and established organisations unlock
              sustainable growth through leadership development, organisational
              transformation, strategic HR consulting, and business advisory.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <PrimaryBtn
                onClick={() => {
                  setPage("contact");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-base px-8 py-4"
              >
                Schedule a Consultation <ArrowRightIcon />
              </PrimaryBtn>
              <button
                onClick={() => {
                  setPage("services");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 border border-white/35 text-white px-8 py-4 rounded-full font-semibold text-base hover:bg-white/10 transition-all duration-200"
              >
                Explore Our Services
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/50 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <svg
            className="w-5 h-5 text-white/50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              d="M19 9l-7 7-7-7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-gradient-to-r from-[#7B4F9E] to-[#6B3F90] py-12 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            <StatCounter target={50} suffix="+" label="Organisations Served" />
            <StatCounter target={8} suffix="+" label="Industries Covered" />
            <StatCounter target={200} suffix="+" label="Leaders Developed" />
            <StatCounter target={95} suffix="%" label="Client Satisfaction" />
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-16 md:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-10">
            <p className="text-[#475569] text-sm font-semibold tracking-widest uppercase">
              Trusted by forward-thinking organisations across multiple
              industries
            </p>
          </FadeUp>
          <FadeUp delay={100}>
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white p-6 md:p-8">
              <img
                src={partnersImg}
                alt="Partner and client logos"
                className="w-full h-auto object-contain max-h-32 md:max-h-44"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeUp>
              <div className="relative">
                <img
                  src={aboutImg}
                  alt="Consultant facilitating a leadership session"
                  className="w-full h-72 sm:h-96 lg:h-[480px] object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-[#7B4F9E] text-white rounded-2xl p-6 shadow-xl hidden md:block">
                  <div className="text-3xl font-extrabold">10+</div>
                  <div className="text-white/75 text-sm mt-1">
                    Years of Excellence
                  </div>
                </div>
                <div className="absolute top-6 -left-6 bg-white rounded-xl p-4 shadow-lg border border-[#E2E8F0] hidden md:flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#EEF9FC] rounded-full flex items-center justify-center text-[#73C6DD]">
                    <CheckIcon />
                  </div>
                  <div>
                    <div className="font-bold text-[#0F172A] text-sm">
                      Certified Consultants
                    </div>
                    <div className="text-[#475569] text-xs">
                      CIPM Accredited
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={150}>
              <Badge label="About HResources" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0F172A] mt-5 mb-6 leading-tight">
                Helping Organisations Build Better Leaders, Stronger Teams, and
                Sustainable Growth.
              </h2>
              <p className="text-[#475569] text-lg leading-relaxed mb-6">
                At HResources Limited, we partner with organisations to design
                people-first strategies, strengthen leadership capability,
                optimise organisational structures, and build high-performing
                workplaces that deliver measurable business results.
              </p>
              <p className="text-[#475569] leading-relaxed mb-8">
                We work across the full people-and-performance spectrum — from
                HR strategy and executive coaching to leadership development and
                corporate retreats — combining rigorous methodology with deep
                local knowledge to deliver real, lasting change.
              </p>
              <PrimaryBtn
                onClick={() => {
                  setPage("about");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Learn More About Us <ArrowRightIcon />
              </PrimaryBtn>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-14">
            <Badge label="Our Services" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0F172A] mt-5 mb-5 leading-tight">
              Strategic Solutions Designed for Business Growth
            </h2>
            <p className="text-[#475569] text-lg leading-relaxed">
              From HR strategy to executive coaching and organisational
              transformation, our services are tailored to help organisations
              achieve lasting success.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service, i) => (
              <FadeUp key={service.title} delay={i * 60}>
                <ServiceCard service={service} setPage={setPage} />
              </FadeUp>
            ))}
          </div>

          <FadeUp className="text-center mt-12">
            <PrimaryBtn
              onClick={() => {
                setPage("services");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              View All Services <ArrowRightIcon />
            </PrimaryBtn>
          </FadeUp>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-xl mx-auto mb-14">
            <Badge label="Industries" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-5 mb-5 leading-tight">
              Industries We Serve
            </h2>
            <p className="text-[#475569] leading-relaxed">
              Delivering measurable impact across diverse sectors through
              strategic people and business solutions.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.slice(0, 3).map((ind, i) => (
              <FadeUp key={ind.name} delay={i * 80}>
                <div className="group relative overflow-hidden rounded-2xl h-64 bg-[#0F172A]">
                  {ind.img && (
                    <img
                      src={ind.img}
                      alt={ind.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/30 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <h3 className="text-white font-bold text-xl mb-1">
                      {ind.name}
                    </h3>
                    <p className="text-white/65 text-sm leading-relaxed">
                      {ind.desc}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
            {INDUSTRIES.slice(3).map((ind, i) => (
              <FadeUp key={ind.name} delay={i * 50}>
                <div className="bg-[#F4EFF8] rounded-xl p-5 hover:bg-[#7B4F9E] group transition-all duration-300 cursor-default">
                  <h3 className="font-bold text-[#7B4F9E] group-hover:text-white text-sm transition-colors">
                    {ind.name}
                  </h3>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="text-center mt-12">
            <OutlineBtn
              onClick={() => {
                setPage("industries");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              All Industries <ArrowRightIcon />
            </OutlineBtn>
          </FadeUp>
        </div>
      </section>

      {/* Why HResources */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-xl mx-auto mb-14">
            <Badge label="Why Choose Us" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-5 leading-tight">
              Why Organisations Choose HResources
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CARDS.map((card, i) => {
              const Icon = ICON_MAP[card.icon] ?? BriefcaseIcon;
              return (
                <FadeUp key={card.title} delay={i * 60}>
                  <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
                    <div className="w-10 h-10 bg-[#EEF9FC] rounded-xl flex items-center justify-center text-[#73C6DD] mb-4">
                      <Icon />
                    </div>
                    <h3 className="font-bold text-[#0F172A] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-[#475569] text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <Badge label="Case Studies" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-5 leading-tight">
                Delivering Real Business Impact
              </h2>
            </div>
            <OutlineBtn
              onClick={() => {
                setPage("cases");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              View All Engagements <ArrowRightIcon />
            </OutlineBtn>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.slice(0, 2).map((cs, i) => (
              <FadeUp key={cs.company} delay={i * 100}>
                <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div
                    className="h-2"
                    style={{
                      background:
                        cs.color === "#73C6DD" ? "#73C6DD" : "#7B4F9E",
                    }}
                  />
                  <div className="p-7">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 bg-[#F4EFF8] text-[#7B4F9E] text-xs font-bold rounded-full uppercase tracking-wide">
                        {cs.industry}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#0F172A] text-lg mb-4">
                      {cs.company}
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="font-semibold text-[#0F172A]">
                          Challenge:{" "}
                        </span>
                        <span className="text-[#475569]">{cs.challenge}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#0F172A]">
                          Outcome:{" "}
                        </span>
                        <span className="text-[#7B4F9E] font-medium">
                          {cs.outcome}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Development */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeUp delay={100}>
              <Badge label="Leadership Development" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0F172A] mt-5 mb-6 leading-tight">
                Investing in Leaders Who Drive Business Results
              </h2>
              <p className="text-[#475569] text-lg leading-relaxed mb-6">
                Our leadership development programmes go far beyond classroom
                training. We build leaders who think strategically, lead with
                empathy, and deliver consistent results in complex, ambiguous
                environments.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Executive leadership programmes",
                  "Management acceleration tracks",
                  "Women-in-leadership initiatives",
                  "First-time manager bootcamps",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[#475569]"
                  >
                    <span className="w-5 h-5 bg-[#F4EFF8] rounded-full flex items-center justify-center text-[#7B4F9E] shrink-0">
                      <CheckIcon />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <PrimaryBtn
                onClick={() => {
                  setPage("services");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Explore Leadership Services <ArrowRightIcon />
              </PrimaryBtn>
            </FadeUp>

            <FadeUp>
              <img
                src={leadershipImg}
                alt="Corporate leadership training session"
                className="w-full h-72 sm:h-96 lg:h-[480px] object-cover rounded-2xl shadow-2xl"
              />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Corporate Retreats */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <img
          src={retreatImg}
          alt="Outdoor executive corporate retreat"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/88 via-[#0F172A]/70 to-[#7B4F9E]/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <FadeUp>
              <Badge label="Corporate Retreats" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mt-5 mb-6 leading-tight">
                Retreats That Build Stronger Teams
              </h2>
              <p className="text-white/75 text-lg leading-relaxed mb-8">
                Our corporate retreats combine strategy, collaboration,
                leadership development, and team-building experiences that
                strengthen organisational culture and improve performance.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-10">
                {[
                  "Leadership Retreats",
                  "Team Bonding",
                  "Strategy Workshops",
                  "Culture Transformation",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-white/80 text-sm"
                  >
                    <span className="w-5 h-5 bg-white/15 rounded-full flex items-center justify-center shrink-0">
                      <CheckIcon />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  setPage("retreats");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 bg-white text-[#7B4F9E] px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#F4EFF8] transition-all duration-200 shadow-xl hover:-translate-y-0.5"
              >
                Plan Your Retreat <ArrowRightIcon />
              </button>
            </FadeUp>
          </div>
        </div>
      </section>

      <CTASection setPage={setPage} />
    </>
  );
}

// ── About Page ─────────────────────────────────────────────────────────────

function AboutPage({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 md:pt-40 pb-20 bg-[#0F172A] overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, #7B4F9E 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge label="About Us" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-5 mb-6 leading-tight">
              Partnering With Organisations to Unlock Human Potential
            </h1>
            <p className="text-white/65 text-xl leading-relaxed">
              HResources Limited is Nigeria's trusted people and performance
              consultancy — combining strategic HR expertise with deep
              organisational development capability to drive transformational,
              measurable outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeUp>
              <img
                src={aboutImg}
                alt="Consultant facilitating a session"
                className="w-full h-72 sm:h-96 lg:h-[480px] object-cover rounded-2xl shadow-2xl"
              />
            </FadeUp>
            <FadeUp delay={120}>
              <Badge label="Our Story" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-5 mb-5 leading-tight">
                Built on the Conviction That People Are the Ultimate Competitive
                Advantage
              </h2>
              <p className="text-[#475569] leading-relaxed mb-4">
                HResources Limited was founded with a singular conviction:
                organisations that invest strategically in their people
                consistently outperform those that don't. From that insight, we
                built a firm dedicated to helping Nigerian and pan-African
                organisations unlock the full potential of their human capital.
              </p>
              <p className="text-[#475569] leading-relaxed mb-6">
                Today, we work with startups scaling their first teams, SMEs
                professionalising their HR functions, and established
                corporations undergoing transformation — bringing the same
                rigour, care, and commitment to every engagement.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { n: "50+", l: "Organisations" },
                  { n: "200+", l: "Leaders Developed" },
                  { n: "8+", l: "Industries Served" },
                  { n: "10+", l: "Years of Expertise" },
                ].map((s) => (
                  <div key={s.l} className="bg-[#F4EFF8] rounded-xl p-4">
                    <div className="text-2xl font-extrabold text-[#7B4F9E]">
                      {s.n}
                    </div>
                    <div className="text-[#475569] text-sm mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeUp>
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 h-full">
                <div className="w-12 h-12 bg-[#F4EFF8] rounded-xl flex items-center justify-center text-[#7B4F9E] mb-5">
                  <TargetIcon />
                </div>
                <h3 className="text-2xl font-extrabold text-[#0F172A] mb-4">
                  Our Mission
                </h3>
                <p className="text-[#475569] leading-relaxed">
                  To partner with organisations across Africa to design and
                  deliver people-centred strategies that build leadership
                  capability, strengthen organisational culture, and drive
                  sustainable business performance.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={100}>
              <div className="bg-gradient-to-br from-[#7B4F9E] to-[#6B3F90] rounded-2xl p-8 h-full">
                <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center text-white mb-5">
                  <StarIcon />
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-4">
                  Our Vision
                </h3>
                <p className="text-white/80 leading-relaxed">
                  To be the foremost people and performance consultancy in
                  Africa — renowned for the quality of our thinking, the depth
                  of our partnerships, and the transformative impact of our work
                  on organisations and the communities they serve.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-xl mx-auto mb-14">
            <Badge label="Core Values" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-5 leading-tight">
              The Principles We Live By
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUES.map((v, i) => (
              <FadeUp key={v.title} delay={i * 60}>
                <div className="border border-[#E2E8F0] rounded-2xl p-6 hover:border-[#7B4F9E]/30 hover:shadow-lg transition-all duration-300">
                  <div className="text-3xl font-extrabold text-[#E2E8F0] mb-3">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-bold text-[#0F172A] text-lg mb-2">
                    {v.title}
                  </h3>
                  <p className="text-[#475569] text-sm leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-20 md:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-xl mx-auto mb-14">
            <Badge label="Why HResources" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-5 leading-tight">
              Why Organisations Choose Us
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CARDS.map((card, i) => {
              const Icon = ICON_MAP[card.icon] ?? BriefcaseIcon;
              return (
                <FadeUp key={card.title} delay={i * 60}>
                  <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="w-10 h-10 bg-[#EEF9FC] rounded-xl flex items-center justify-center text-[#73C6DD] mb-4">
                      <Icon />
                    </div>
                    <h3 className="font-bold text-[#0F172A] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-[#475569] text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection setPage={setPage} />
    </>
  );
}

// ── Services Page ──────────────────────────────────────────────────────────

function ServicesPage({ setPage }: { setPage: (p: Page) => void }) {
  const categories = [...new Set(SERVICES.map((s) => s.category))];

  return (
    <>
      <section className="relative pt-32 md:pt-40 pb-20 bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, #73C6DD 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge label="Our Services" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-5 mb-6 leading-tight">
              Strategic Solutions Designed for Business Growth
            </h1>
            <p className="text-white/65 text-xl leading-relaxed">
              From HR strategy to executive coaching and organisational
              transformation, our services are tailored to help organisations
              achieve lasting success.
            </p>
          </div>
        </div>
      </section>

      {categories.map((cat, ci) => (
        <section
          key={cat}
          className={`py-16 md:py-20 ${ci % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeUp className="mb-10">
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#7B4F9E] pl-4">
                {cat}
              </h2>
            </FadeUp>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.filter((s) => s.category === cat).map((service, i) => (
                <FadeUp key={service.title} delay={i * 80}>
                  <ServiceCard service={service} setPage={setPage} />
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CTASection setPage={setPage} />
    </>
  );
}

// ── Industries Page ────────────────────────────────────────────────────────

function IndustriesPage({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <>
      <section className="relative pt-32 md:pt-40 pb-20 bg-[#0F172A] overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, #7B4F9E 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge label="Industries" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-5 mb-6 leading-tight">
              Industries We Serve
            </h1>
            <p className="text-white/65 text-xl leading-relaxed">
              Delivering measurable impact across diverse sectors through
              strategic people and business solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind, i) => (
              <FadeUp key={ind.name} delay={i * 60}>
                <div className="group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {ind.img ? (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={ind.img}
                        alt={ind.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-gradient-to-br from-[#F4EFF8] to-[#EEF9FC] flex items-center justify-center">
                      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#7B4F9E] shadow-md">
                        <BuildingIcon />
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-bold text-[#0F172A] text-lg mb-2">
                      {ind.name}
                    </h3>
                    <p className="text-[#475569] text-sm leading-relaxed">
                      {ind.desc}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <CTASection setPage={setPage} />
    </>
  );
}

// ── Retreats Page ──────────────────────────────────────────────────────────

function RetreatsPage({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end pb-20">
        <img
          src={retreatImg}
          alt="Outdoor executive retreat"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/50 to-[#0F172A]/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36">
          <div className="max-w-3xl">
            <Badge label="Corporate Retreats" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-5 mb-6 leading-tight">
              Retreats That Build Stronger Teams
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              Our corporate retreats combine strategy, collaboration, leadership
              development, and team-building experiences that strengthen
              organisational culture and improve performance.
            </p>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-xl mx-auto mb-14">
            <Badge label="Retreat Types" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-5 leading-tight">
              Curated Experiences for Every Organisational Need
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RETREAT_OFFERINGS.map((r, i) => (
              <FadeUp key={r.title} delay={i * 70}>
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 hover:border-[#7B4F9E]/40 hover:shadow-lg transition-all duration-300">
                  <div className="w-10 h-10 bg-[#F4EFF8] rounded-xl flex items-center justify-center text-[#7B4F9E] mb-4">
                    <CompassIcon />
                  </div>
                  <h3 className="font-bold text-[#0F172A] text-lg mb-2">
                    {r.title}
                  </h3>
                  <p className="text-[#475569] text-sm leading-relaxed">
                    {r.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Why retreats */}
      <section className="py-20 md:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeUp delay={100}>
              <Badge label="Why It Works" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-5 mb-6 leading-tight">
                Creating Space for Real Connection and Strategic Clarity
              </h2>
              <p className="text-[#475569] leading-relaxed mb-6">
                The best thinking happens away from the inbox. Our retreats
                remove your team from operational pressure and create
                intentional space for strategic reflection, deep collaboration,
                and meaningful connection.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Custom-designed programmes for each client",
                  "Experienced facilitators and coaches",
                  "Venue selection and logistics support",
                  "Pre and post-retreat follow-through plans",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[#475569]"
                  >
                    <span className="w-5 h-5 bg-[#F4EFF8] rounded-full flex items-center justify-center text-[#7B4F9E] shrink-0">
                      <CheckIcon />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <PrimaryBtn
                onClick={() => {
                  setPage("contact");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Plan Your Retreat <ArrowRightIcon />
              </PrimaryBtn>
            </FadeUp>

            <FadeUp>
              <img
                src={retreatImg}
                alt="Corporate retreat experience"
                className="w-full h-72 sm:h-96 object-cover rounded-2xl shadow-2xl"
              />
            </FadeUp>
          </div>
        </div>
      </section>

      <CTASection setPage={setPage} />
    </>
  );
}

// ── Case Studies Page ──────────────────────────────────────────────────────

function CasesPage({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <>
      <section className="relative pt-32 md:pt-40 pb-20 bg-[#0F172A] overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, #73C6DD 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge label="Case Studies" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-5 mb-6 leading-tight">
              Delivering Real Business Impact
            </h1>
            <p className="text-white/65 text-xl leading-relaxed">
              Selected engagements demonstrating the breadth and depth of our
              capabilities across industries and challenge types.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CASE_STUDIES.map((cs, i) => (
              <FadeUp key={cs.company} delay={i * 80}>
                <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                  <div className="h-1.5 bg-gradient-to-r from-[#7B4F9E] to-[#73C6DD]" />
                  <div className="p-7 md:p-8 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-5">
                      <span className="px-3 py-1 bg-[#F4EFF8] text-[#7B4F9E] text-xs font-bold rounded-full uppercase tracking-wide">
                        {cs.industry}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-[#0F172A] text-xl mb-6">
                      {cs.company}
                    </h3>
                    <div className="space-y-5 flex-1">
                      <div className="bg-[#F8FAFC] rounded-xl p-4">
                        <div className="text-xs font-bold text-[#475569] uppercase tracking-wide mb-2">
                          Challenge
                        </div>
                        <p className="text-[#0F172A] text-sm leading-relaxed">
                          {cs.challenge}
                        </p>
                      </div>
                      <div className="bg-[#F8FAFC] rounded-xl p-4">
                        <div className="text-xs font-bold text-[#475569] uppercase tracking-wide mb-2">
                          Solution
                        </div>
                        <p className="text-[#0F172A] text-sm leading-relaxed">
                          {cs.solution}
                        </p>
                      </div>
                      <div className="bg-[#F4EFF8] rounded-xl p-4">
                        <div className="text-xs font-bold text-[#7B4F9E] uppercase tracking-wide mb-2">
                          Outcome
                        </div>
                        <p className="text-[#7B4F9E] font-semibold text-sm leading-relaxed">
                          {cs.outcome}
                        </p>
                      </div>
                    </div>
                    <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                      <button
                        onClick={() => {
                          setPage("contact");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="text-[#7B4F9E] text-sm font-semibold flex items-center gap-1.5 hover:gap-2.5 transition-all duration-200"
                      >
                        Start a Similar Engagement <ArrowRightIcon />
                      </button>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <CTASection setPage={setPage} />
    </>
  );
}

// ── Contact Page ───────────────────────────────────────────────────────────

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-white border border-[#E2E8F0] rounded-xl px-4 py-3 text-[#0F172A] text-sm placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#7B4F9E]/30 focus:border-[#7B4F9E] transition-all duration-200";

  return (
    <>
      <section className="relative pt-32 md:pt-40 pb-20 bg-[#0F172A] overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, #7B4F9E 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge label="Contact" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-5 mb-6 leading-tight">
              Let's Build High-Performing Organisations Together
            </h1>
            <p className="text-white/65 text-xl leading-relaxed">
              Ready to invest in your people and transform your organisation?
              We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
            {/* Form */}
            <div className="lg:col-span-3">
              <FadeUp>
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-7 md:p-10 shadow-sm">
                  {submitted ? (
                    <div className="text-center py-10">
                      <div className="w-16 h-16 bg-[#F4EFF8] rounded-full flex items-center justify-center text-[#7B4F9E] mx-auto mb-5">
                        <CheckIcon />
                      </div>
                      <h3 className="text-2xl font-extrabold text-[#0F172A] mb-3">
                        Thank You!
                      </h3>
                      <p className="text-[#475569] leading-relaxed">
                        Your message has been received. A member of our team
                        will be in touch within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                            Full Name *
                          </label>
                          <input
                            required
                            className={inputClass}
                            placeholder="John Doe"
                            value={form.name}
                            onChange={(e) =>
                              setForm({ ...form, name: e.target.value })
                            }
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                            Company
                          </label>
                          <input
                            className={inputClass}
                            placeholder="Your Organisation"
                            value={form.company}
                            onChange={(e) =>
                              setForm({ ...form, company: e.target.value })
                            }
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                            Email *
                          </label>
                          <input
                            required
                            type="email"
                            className={inputClass}
                            placeholder="john@company.com"
                            value={form.email}
                            onChange={(e) =>
                              setForm({ ...form, email: e.target.value })
                            }
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            className={inputClass}
                            placeholder="+234 XXX XXX XXXX"
                            value={form.phone}
                            onChange={(e) =>
                              setForm({ ...form, phone: e.target.value })
                            }
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                          Service Interested In
                        </label>
                        <select
                          className={inputClass}
                          value={form.service}
                          onChange={(e) =>
                            setForm({ ...form, service: e.target.value })
                          }
                        >
                          <option value="">Select a service...</option>
                          {SERVICES.map((s) => (
                            <option key={s.title} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="Corporate Retreats">
                            Corporate Retreats
                          </option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                          Message *
                        </label>
                        <textarea
                          required
                          rows={5}
                          className={inputClass + " resize-none"}
                          placeholder="Tell us about your organisation and what you're looking to achieve..."
                          value={form.message}
                          onChange={(e) =>
                            setForm({ ...form, message: e.target.value })
                          }
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-[#7B4F9E] text-white py-3.5 rounded-xl font-bold text-sm hover:bg-[#6B3F90] transition-all duration-200 shadow-lg shadow-[#7B4F9E]/20 hover:-translate-y-0.5"
                      >
                        Send Message
                      </button>
                    </form>
                  )}
                </div>
              </FadeUp>
            </div>

            {/* Contact info */}
            <div className="lg:col-span-2 space-y-5">
              <FadeUp>
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
                  <div className="w-10 h-10 bg-[#F4EFF8] rounded-xl flex items-center justify-center text-[#7B4F9E] mb-4">
                    <EmailIcon />
                  </div>
                  <h3 className="font-bold text-[#0F172A] mb-1">Email Us</h3>
                  <a
                    href="mailto:info.hresourcesltd@gmail.com"
                    className="text-[#7B4F9E] text-sm hover:underline break-all"
                  >
                    info.hresourcesltd@gmail.com
                  </a>
                </div>
              </FadeUp>
              <FadeUp delay={80}>
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
                  <div className="w-10 h-10 bg-[#F4EFF8] rounded-xl flex items-center justify-center text-[#7B4F9E] mb-4">
                    <PhoneIcon />
                  </div>
                  <h3 className="font-bold text-[#0F172A] mb-2">Call Us</h3>
                  <a
                    href="tel:+2349045452813"
                    className="block text-[#475569] text-sm hover:text-[#7B4F9E] transition-colors"
                  >
                    +234 904 545 2813
                  </a>
                  <a
                    href="tel:+2347066541103"
                    className="block text-[#475569] text-sm hover:text-[#7B4F9E] transition-colors mt-1"
                  >
                    +234 706 654 1103
                  </a>
                </div>
              </FadeUp>
              <FadeUp delay={160}>
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
                  <div className="w-10 h-10 bg-[#F4EFF8] rounded-xl flex items-center justify-center text-[#7B4F9E] mb-4">
                    <LinkedinIcon />
                  </div>
                  <h3 className="font-bold text-[#0F172A] mb-1">
                    Connect on LinkedIn
                  </h3>
                  <a
                    href="https://www.linkedin.com/in/muokapelatiah"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#7B4F9E] text-sm hover:underline"
                  >
                    linkedin.com/in/muokapelatiah
                  </a>
                </div>
              </FadeUp>
              <FadeUp delay={240}>
                <div className="bg-gradient-to-br from-[#7B4F9E] to-[#6B3F90] rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Office Hours</h3>
                  <p className="text-white/75 text-sm leading-relaxed">
                    Monday – Friday: 8:00am – 6:00pm
                    <br />
                    Saturday: By appointment
                    <br />
                    Nigeria (WAT, UTC+1)
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ── App ────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("home");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <div className="min-h-screen bg-white">
      <Nav currentPage={page} setPage={setPage} />
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "about" && <AboutPage setPage={setPage} />}
      {page === "services" && <ServicesPage setPage={setPage} />}
      {page === "industries" && <IndustriesPage setPage={setPage} />}
      {page === "retreats" && <RetreatsPage setPage={setPage} />}
      {page === "cases" && <CasesPage setPage={setPage} />}
      {page === "contact" && <ContactPage />}
      <Footer setPage={setPage} />
    </div>
  );
}
