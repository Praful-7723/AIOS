import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  Menu, 
  X, 
  Sparkles, 
  Layers, 
  Cpu, 
  FileSpreadsheet, 
  Mail, 
  Phone, 
  Check, 
  Zap, 
  FileText, 
  TrendingUp, 
  Brain, 
  ChevronRight, 
  GraduationCap, 
  UserRound, 
  ShieldCheck, 
  Play,
  ArrowUpRight,
  Users
} from "lucide-react";
import { Shader, Swirl, ChromaFlow, FlutedGlass, FilmGrain } from "shaders/react";

// Context & Portals
import { DatabaseProvider } from "./context/DatabaseContext";
import StudentPortal from "./components/portal/StudentPortal";
import TeacherPortal from "./components/portal/TeacherPortal";
import PrincipalPortal from "./components/portal/PrincipalPortal";
import ManagementPortal from "./components/portal/ManagementPortal";

// Custom Sub-components
import FloatingHero from "./components/FloatingHero";
import WorkflowVisual from "./components/WorkflowVisual";
import AnalyticsShowcase from "./components/AnalyticsShowcase";
import ReportPDFPreview from "./components/ReportPDFPreview";
import AIQuestionGen from "./components/AIQuestionGen";

function MainApp() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeIntroTab, setActiveIntroTab] = useState(0);
  const [activeDemoJourney, setActiveDemoJourney] = useState<"teacher" | "student" | "principal">("teacher");
  const [demoNewsletterEmail, setDemoNewsletterEmail] = useState("");
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [demoSuccess, setDemoSuccess] = useState(false);

  // Unified Routing and Auth State
  const [viewMode, setViewMode] = useState<"landing" | "login" | "dashboard">("landing");
  const [userRole, setUserRole] = useState<"student" | "teacher" | "principal" | "management">("student");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loginState, setLoginState] = useState<"form" | "authenticating">("form");
  const [authProgress, setAuthProgress] = useState(0);
  const [authText, setAuthText] = useState("");

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoSuccess(true);
    setTimeout(() => {
      setDemoSuccess(false);
      setShowDemoModal(false);
      setDemoNewsletterEmail("");
    }, 2500);
  };

  const simulateLoginProgress = (_detectedRole: any) => {
    setAuthProgress(0);
    setAuthText("Resolving credential encryption keys...");
    
    setTimeout(() => {
      setAuthProgress(40);
      setAuthText("Accessing regional AIOS nodes...");
    }, 500);

    setTimeout(() => {
      setAuthProgress(75);
      setAuthText("Syncing dynamic curriculum databases...");
    }, 1000);

    setTimeout(() => {
      setAuthProgress(100);
      setViewMode("dashboard");
      setLoginState("form"); // reset for next sign in
      setLoginEmail("");
      setLoginPassword("");
    }, 1500);
  };

  const handleEmailPasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    
    const email = loginEmail.trim().toLowerCase();
    
    if (email === "student@aios.edu") {
      setUserRole("student");
      setLoginState("authenticating");
      simulateLoginProgress("student");
    } else if (email === "teacher@aios.edu") {
      setUserRole("teacher");
      setLoginState("authenticating");
      simulateLoginProgress("teacher");
    } else if (email === "principal@aios.edu") {
      setUserRole("principal");
      setLoginState("authenticating");
      simulateLoginProgress("principal");
    } else if (email === "management@aios.edu") {
      setUserRole("management");
      setLoginState("authenticating");
      simulateLoginProgress("management");
    } else {
      setAuthError("Invalid credentials. Try student@aios.edu, teacher@aios.edu, etc.");
    }
  };

  const handleOneClickDemoLogin = (role: "student" | "teacher" | "principal" | "management") => {
    setLoginEmail(`${role}@aios.edu`);
    setLoginPassword("password");
    setUserRole(role);
    setLoginState("authenticating");
    simulateLoginProgress(role);
  };

  // Section Reveal Animation Settings
  const revealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as any } }
  };

  // Introduction Features asked by user
  const introFeatures = [
    {
      title: "Topic-Level Intelligence",
      desc: "Goes beyond aggregate averages. Instantly trace syllabus gaps down to atomic topics like quadratic equations, sound mechanics, and cell mitosis.",
      visualCard: {
        title: "Curriculum Skill Mapping",
        desc: "Automated standard alignments complete",
        metric: "98% Accuracy",
        pill: "AI Audit Active"
      }
    },
    {
      title: "Assessment Automation",
      desc: "Instantly draft tests and worksheets using intelligent curriculum objective tags, ensuring absolute diagnostic validity for teachers.",
      visualCard: {
        title: "Test Compiler Output",
        desc: "Grade 8 Algebra Midterm Blueprint",
        metric: "15 Questions",
        pill: "Autogen Blueprint"
      }
    },
    {
      title: "Learning Gap Detection",
      desc: "Run instant diagnostics. Know exactly which subtopics require remediation before academic terms close.",
      visualCard: {
        title: "Diagnostic Alarm",
        desc: "Factoring Polynomials requires class recovery",
        metric: "Alert: 42% accuracy",
        pill: "Remedial Needed"
      }
    },
    {
      title: "AI Practice Generation",
      desc: "AI compiles tailored question lists targeting student-specific gaps, ensuring targeted remediation for every child.",
      visualCard: {
        title: "Practice Generator Sheet",
        desc: "Aarav Sharma - Custom worksheet",
        metric: "6 Skill Builders",
        pill: "Remedy active"
      }
    },
    {
      title: "Performance Analytics",
      desc: "Visualize multi-level student progress across subjects, divisions, and school clusters in beautiful interactive dashboards.",
      visualCard: {
        title: "Institution Statistics",
        desc: "Overall district performance analytics",
        metric: "+12.4% aggregate",
        pill: "School Growth"
      }
    }
  ];

  // Core Modules asked by user
  const modules = [
    {
      icon: ShieldCheck,
      title: "School & User Management",
      desc: "Configure multi-school structures, roles, sections, student lists, and SSO access in seconds."
    },
    {
      icon: Layers,
      title: "Curriculum Intelligence Engine",
      desc: "Align assessments with state boards, specific text books, and custom internal competency indexes."
    },
    {
      icon: Cpu,
      title: "Intelligent Question Bank",
      desc: "Leverage standard database objectives or upload custom questions, all automatically tagged by AI."
    },
    {
      icon: Sparkles,
      title: "Smart Assessment Generator",
      desc: "Input syllabus modules and generate perfectly balanced exam blueprints, marking schemes, and sheets."
    },
    {
      icon: Laptop,
      title: "Online Assessment System",
      desc: "Deploy secure digital test consoles complete with responsive styling, locked tabs, and automated grading."
    },
    {
      icon: FileSpreadsheet,
      title: "Offline Marks Processing",
      desc: "Process paper examinations instantly. Upload spreadsheet marks lists and let AI parse conceptual performance."
    },
    {
      icon: TrendingUp,
      title: "Academic Analytics Engine",
      desc: "Generate aggregate averages, class division scores, and specific student capability profiles in real-time."
    },
    {
      icon: FileText,
      title: "Reporting System",
      desc: "Automate delivery of diagnostic report cards to parents, strategic briefs to principals, and action grids to teachers."
    },
    {
      icon: Brain,
      title: "AI Practice Generator",
      desc: "Dispatch custom remedial practice worksheets targeted to student-specific capability gaps dynamically."
    }
  ];

  // Lucide helper fallback for modules
  function Laptop(props: any) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <rect x="3" y="4" width="18" height="12" rx="2" ry="2" />
        <line x1="2" y1="20" x2="22" y2="20" />
        <line x1="12" y1="20" x2="12" y2="16" />
      </svg>
    );
  }

  // Role based experiences asked by user
  const roles = [
    {
      badge: "Teacher Persona",
      role: "Teacher",
      icon: Users,
      benefits: [
        "Create assessments with automatic standard alignments",
        "Track class division scores and conceptual learning gaps",
        "Generate student practice worksheets with one click"
      ],
      insight: "Saves up to 10 hours a week on assessment creation and grading spreadsheets."
    },
    {
      badge: "Student Persona",
      role: "Student",
      icon: UserRound,
      benefits: [
        "Take digital assessments in a clean, minimal workspace",
        "View detailed, visual report cards detailing strengths",
        "Solve AI-tailored practice objectives to boost marks"
      ],
      insight: "Receives immediate recovery support exactly where they struggle."
    },
    {
      badge: "Principal Persona",
      role: "Principal",
      icon: GraduationCap,
      benefits: [
        "Monitor aggregate academic performance school-wide",
        "Compare term-averages across class divisions",
        "Track curriculum progress and district standings"
      ],
      insight: "Empowers data-driven board updates and teacher intervention strategies."
    },
    {
      badge: "Management Persona",
      role: "Management",
      icon: ShieldCheck,
      benefits: [
        "Oversee overall institutional and cluster-level growth metrics",
        "Track department ratings, academic trends, and term comparisons",
        "Leverage AI strategic recommendations to allocate resources effectively"
      ],
      insight: "Maximizes capital returns, curriculum standards, and campus excellence."
    }
  ];

  // Stepper journeys asked by user
  const journeys = {
    teacher: {
      badge: "Educator Journey",
      title: "Teacher Assessment Blueprint",
      steps: [
        { label: "Create Questions", desc: "Select Grade 8 Algebra syllabus, input difficulty preferences, and let AI tag objectives." },
        { label: "Generate Test", desc: "Assemble questions into a clean exam blueprint. Print as paper sheets or publish online." },
        { label: "View Analytics", desc: "Instantly parse marks lists, evaluate class gaps, and identify students needing review." }
      ]
    },
    student: {
      badge: "Learner Journey",
      title: "Student Remediation Loop",
      steps: [
        { label: "Take Test", desc: "Complete paper exams or solve digital quizzes inside the clean student assessment console." },
        { label: "View Insights", desc: "Receive report cards showing topic mastery heatmaps instead of simple aggregate grades." },
        { label: "Practice Weak Areas", desc: "Take dynamically generated AI worksheets to master difficult subtopics rapidly." }
      ]
    },
    principal: {
      badge: "Strategic Journey",
      title: "Principal Intelligence Review",
      steps: [
        { label: "School Dashboard", desc: "Inspect institution aggregate ratings and trace overall growth progress metrics." },
        { label: "Compare Classes", desc: "Analyze performance averages across divisions, highlighting units needing support." },
        { label: "Download Reports", desc: "Export high-fidelity diagnostic briefs ready to share during district board reviews." }
      ]
    }
  };

  if (viewMode === "dashboard") {
    if (userRole === "student") return <StudentPortal onLogout={() => setViewMode("landing")} />;
    if (userRole === "teacher") return <TeacherPortal onLogout={() => setViewMode("landing")} />;
    if (userRole === "principal") return <PrincipalPortal onLogout={() => setViewMode("landing")} />;
    if (userRole === "management") return <ManagementPortal onLogout={() => setViewMode("landing")} />;
  }

  if (viewMode === "login") {
    return (
      <div className="w-full min-h-screen bg-[#F7F7F7] flex items-center justify-center relative overflow-hidden font-sans text-left">
        
        {/* Dynamic Swirl background */}
        <div className="absolute inset-0 z-0 pointer-events-none w-full h-full opacity-35">
          <Shader className="w-full h-full">
            <Swirl colorA="#FFFFFF" colorB="#FFFFFF" detail={1.5} />
            <ChromaFlow baseColor="#FFFFFF" downColor="#0052FF" leftColor="#0052FF" rightColor="#0052FF" upColor="#0052FF" momentum={8} radius={3} />
            <FilmGrain strength={0.02} />
          </Shader>
        </div>

        {loginState === "authenticating" ? (
          <div className="z-10 relative bg-white border border-gray-150 rounded-3xl p-8 shadow-2xl text-center w-full max-w-sm flex flex-col items-center gap-4 animate-pulse">
            <div className="w-10 h-10 rounded-full border-4 border-gray-100 border-t-[#0052FF] animate-spin mb-2" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#0052FF] font-black">{authText}</span>
            <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
              <motion.div className="h-full bg-[#0052FF]" initial={{ width: 0 }} animate={{ width: `${authProgress}%` }} transition={{ duration: 0.3 }} />
            </div>
          </div>
        ) : (
          <div className="z-10 relative w-full max-w-md bg-white border border-gray-150 rounded-3xl p-8 shadow-2xl flex flex-col gap-6">
            
            {/* Logo */}
            <div className="flex items-center gap-2 mb-2 cursor-pointer" onClick={() => setViewMode("landing")}>
              <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-white animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-gray-900 leading-none">AIOS</span>
                <span className="text-[7px] text-gray-400 font-extrabold tracking-widest uppercase mt-0.5">Academic Intelligence OS</span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-black text-gray-900 uppercase">Single Sign In Portal</h3>
              <p className="text-[11px] leading-relaxed text-gray-500 font-semibold mt-1">
                Enter your administrative or student credentials to access your academic workspace.
              </p>
            </div>

            {authError && (
              <div className="bg-red-50 border border-red-200 text-red-800 p-3.5 rounded-xl text-xs font-semibold">
                {authError}
              </div>
            )}

            <form onSubmit={handleEmailPasswordLogin} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-500">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="e.g. teacher@aios.edu" 
                  className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-500">Password</label>
                <input 
                  type="password" 
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#0052FF] hover:bg-[#0040D0] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 mt-2 transition-colors text-xs uppercase tracking-wider shadow-sm cursor-pointer"
              >
                <span>Access Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick credentials builder */}
            <div className="border-t border-gray-100 pt-5 mt-2 text-left">
              <span className="text-[8px] uppercase tracking-widest font-black text-gray-400 block mb-3">One-Click Demonstration Logins</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { role: "student", label: "Student Portal" },
                  { role: "teacher", label: "Teacher Console" },
                  { role: "principal", label: "Principal Hub" },
                  { role: "management", label: "Management Board" }
                ].map((demo) => (
                  <button
                    key={demo.role}
                    type="button"
                    onClick={() => handleOneClickDemoLogin(demo.role as any)}
                    className="p-2 border border-gray-200 hover:border-[#0052FF]/30 hover:bg-[#0052FF]/5 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <span className="text-[9px] font-black text-gray-900 uppercase">{demo.label}</span>
                    <span className="text-[7.5px] text-gray-400 block mt-0.5">{demo.role}@aios.edu</span>
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={() => setViewMode("landing")}
              className="text-[10px] text-gray-400 hover:text-gray-900 font-bold self-center cursor-pointer mt-2"
            >
              Return to landing page
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#FFFFFF] selection:bg-[#0052FF] selection:text-white relative font-sans overflow-x-hidden">
      
      {/* ────────────────────────────────────────────────────────
          Sticky Premium Glassmorphic Header Navigation
          ──────────────────────────────────────────────────────── */}
      <header className="fixed top-0 inset-x-0 z-50 max-w-[1440px] mx-auto p-4 px-6 md:px-12 pointer-events-none">
        <div className="w-full bg-white/70 backdrop-blur-md border border-white/60 rounded-full px-4 py-2 flex items-center justify-between shadow-sm pointer-events-auto">
          
          {/* Left: AIOS Logo */}
          <div className="flex items-center gap-2 pl-2 cursor-pointer" onClick={() => scrollToSection("hero")}>
            <div className="w-9 h-9 bg-gray-900 rounded-full flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold tracking-tight text-gray-900 leading-none">AIOS</span>
              <span className="text-[8px] text-gray-500 font-extrabold tracking-widest uppercase">Academic Intelligence OS</span>
            </div>
          </div>

          {/* Center: SaaS links */}
          <nav className="hidden md:flex items-center gap-8 font-semibold text-xs text-gray-600">
            {[
              { label: "Features", target: "problem" },
              { label: "Modules", target: "modules" },
              { label: "Analytics", target: "analytics" },
              { label: "Schools", target: "schools" },
              { label: "Contact", target: "contact" }
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.target)}
                className="hover:text-gray-900 hover:scale-102 transition-all cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right: Badge & CTA */}
          <div className="hidden lg:flex items-center gap-4 pr-1">
            <span className="text-[10px] font-bold text-gray-500 border border-gray-200 rounded-full px-3 py-1 bg-gray-50/50 uppercase tracking-wider">
              Academic Intelligence Platform
            </span>

            <button 
              onClick={() => setViewMode("login")}
              className="text-xs font-bold text-gray-600 hover:text-gray-900 px-4 py-2 hover:bg-gray-50 rounded-full transition-all duration-300 cursor-pointer"
            >
              Sign In
            </button>
            
            <button 
              onClick={() => setShowDemoModal(true)}
              className="group flex items-center gap-2 bg-[#0052FF] hover:bg-[#0040D0] text-white rounded-full pl-5 pr-1.5 py-1.5 transition-all duration-300 shadow-sm hover:scale-102"
            >
              <div className="text-roll h-[18px] text-xs font-bold leading-[18px]">
                <div className="text-roll-inner">
                  <span className="h-[18px] block">Book a Demo</span>
                  <span className="h-[18px] block">Book a Demo</span>
                </div>
              </div>
              <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-[#0052FF] shrink-0 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-3 h-3 stroke-[3]" />
              </div>
            </button>
          </div>

          {/* Mobile Menu toggle */}
          <div className="md:hidden pr-1">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="w-9 h-9 bg-gray-900 rounded-full flex items-center justify-center text-white focus:outline-none"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Sheet */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-[320px] bg-white h-full p-6 flex flex-col justify-between shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-[#0052FF]" />
                    <span className="text-sm font-bold text-gray-900">AIOS Portal</span>
                  </div>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-8 h-8 rounded-full bg-gray-150 flex items-center justify-center text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="flex flex-col gap-5 text-sm font-bold text-gray-800">
                  {[
                    { label: "Features", target: "problem" },
                    { label: "Modules", target: "modules" },
                    { label: "Analytics", target: "analytics" },
                    { label: "Schools", target: "schools" },
                    { label: "Contact", target: "contact" }
                  ].map((link) => (
                    <button
                      key={link.label}
                      onClick={() => scrollToSection(link.target)}
                      className="text-left py-2 border-b border-gray-100 hover:text-[#0052FF] transition-colors"
                    >
                      {link.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setViewMode("login");
                  }}
                  className="w-full bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 py-3 rounded-xl font-bold transition-colors text-xs text-center cursor-pointer"
                >
                  Sign In to Portal
                </button>
                
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setShowDemoModal(true);
                  }}
                  className="w-full bg-[#0052FF] hover:bg-[#0040D0] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-sm text-xs cursor-pointer"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ────────────────────────────────────────────────────────
          SECTION 1: HERO
          ──────────────────────────────────────────────────────── */}
      <section 
        id="hero"
        className="relative w-full min-h-screen pt-28 pb-16 flex flex-col justify-between overflow-hidden bg-[#FFFFFF]"
      >
        
        {/* Active interactive webGL-like canvas background */}
        <div className="absolute inset-0 z-0 pointer-events-none w-full h-full">
          <Shader className="w-full h-full opacity-65">
            <Swirl colorA="#FFFFFF" colorB="#FFFFFF" detail={1.8} />
            <ChromaFlow
              baseColor="#FFFFFF"
              downColor="#0052FF"
              leftColor="#0052FF"
              rightColor="#0052FF"
              upColor="#0052FF"
              momentum={12}
              radius={3.8}
            />
            <FlutedGlass
              aberration={0.5}
              angle={30}
              frequency={10}
              highlight={0.12}
              highlightSoftness={0}
              lightAngle={-90}
              refraction={3.8}
              shape="rounded"
              softness={1}
              speed={0.15}
            />
            <FilmGrain strength={0.03} />
          </Shader>
        </div>

        {/* Hero Content layout */}
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] items-center gap-12 relative z-10 flex-1 my-auto">
          
          {/* Left Text Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start text-left"
          >
            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-[#0052FF] mb-4 bg-[#0052FF]/10 px-3 py-1 rounded-full border border-[#0052FF]/20 shadow-sm animate-pulse">
              Academic Intelligence OS
            </span>

            <h1 className="hero-headline text-gray-900 mb-6">
              Transform Academic Data<br className="hidden sm:block" />
              Into Measurable<br className="hidden sm:block" />
              Student Growth.
            </h1>

            <p className="text-sm sm:text-base text-gray-500 max-w-[500px] leading-relaxed mb-8 font-medium">
              AIOS helps schools create assessments, analyze performance, identify learning gaps, and generate personalized improvement plans using AI.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              
              {/* Primary CTA with text-roll */}
              <button 
                onClick={() => setShowDemoModal(true)}
                className="group flex items-center justify-between sm:justify-start gap-3 bg-[#0052FF] hover:bg-[#0040D0] text-white rounded-full pl-6 pr-2 py-2 transition-all duration-500 shadow-sm hover:scale-102 hover:shadow-lg cursor-pointer"
              >
                <div className="text-roll h-[20px] text-xs sm:text-sm font-bold leading-[20px]">
                  <div className="text-roll-inner">
                    <span className="h-[20px] block whitespace-nowrap">Book a Demo</span>
                    <span className="h-[20px] block whitespace-nowrap">Book a Demo</span>
                  </div>
                </div>
                <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-[#0052FF] shrink-0 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Secondary CTA */}
              <button 
                onClick={() => scrollToSection("analytics")}
                className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 rounded-full px-6 py-3 text-xs sm:text-sm font-bold transition-all duration-300 hover:shadow-sm"
              >
                <Play className="w-3.5 h-3.5 text-[#0052FF] fill-current" />
                <span>Watch Platform Tour</span>
              </button>

            </div>

          </motion.div>

          {/* Right 3D Dashboard Mockups */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="w-full"
          >
            <FloatingHero />
          </motion.div>

        </div>

        {/* Bottom Metrics Bar */}
        <div className="w-full z-10 relative mt-8 border-t border-gray-200/50 bg-white/20 backdrop-blur-sm py-8 sm:py-10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-4 items-center">
            {[
              { val: "95%", label: "Assessment Automation" },
              { val: "50+", label: "School Workflows Automated" },
              { val: "80%", label: "Reduction in Manual Analysis" },
              { val: "24/7", label: "Academic Intelligence" }
            ].map((metric, idx) => (
              <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left">
                <span className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight block mb-1">
                  {metric.val}
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wide">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </section>


      {/* ────────────────────────────────────────────────────────
          SECTION 2: THE PROBLEM
          ──────────────────────────────────────────────────────── */}
      <section 
        id="problem" 
        className="w-full bg-white pt-24 pb-20 border-t border-gray-200/60"
      >
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20"
        >
          
          {/* Section Header */}
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
            <div className="section-badge mb-4">
              <span>01</span> &bull; <span>Why Schools Struggle Today</span>
            </div>
            <h2 className="section-heading mb-4">
              Schools Collect Marks.<br />
              But They Don't Extract Intelligence.
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
              Modern institutions gather millions of exam coordinates. Yet, teachers lack actionable diagnoses to target individual student weak areas effectively.
            </p>
          </div>

          {/* Three Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                title: "Assessment Creation",
                desc: "Teachers spend hours creating question papers manually.",
                sub: "Drafting, blueprints, topic tagging, and standard boards alignment remains an error-prone administrative bottleneck."
              },
              {
                title: "Performance Analysis",
                desc: "Academic data remains underutilized.",
                sub: "Raw statistics gather dust in spreadsheets. Real conceptual student learning gaps remain undetected."
              },
              {
                title: "Personalized Improvement",
                desc: "Students rarely receive targeted remediation.",
                sub: "Without topic-level analytics, students study broad chapters instead of targeting the specific formulas they actually failed."
              }
            ].map((card, idx) => (
              <div 
                key={idx}
                className="bg-[#FFFFFF]/50 border border-gray-100 hover:border-gray-200/80 p-6 rounded-2xl text-left transition-all duration-300 hover:scale-102 hover:shadow-sm"
              >
                <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-black mb-4">
                  0{idx + 1}
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-2">{card.title}</h4>
                <p className="text-[12px] font-extrabold text-[#0052FF] mb-3 leading-snug">{card.desc}</p>
                <p className="text-[11.5px] leading-relaxed text-gray-500 font-medium">{card.sub}</p>
              </div>
            ))}
          </div>

          {/* Illustrated SVG workflow diagram */}
          <div className="border-t border-gray-100 pt-12">
            <h4 className="text-xs font-extrabold uppercase text-gray-400 tracking-wider mb-8 text-center">
              The AIOS Remedial Solution Workflow
            </h4>
            <WorkflowVisual type="problem" />
          </div>

        </motion.div>
      </section>


      {/* ────────────────────────────────────────────────────────
          SECTION 3: INTRODUCING AIOS
          ──────────────────────────────────────────────────────── */}
      <section 
        id="introducing" 
        className="w-full bg-[#FFFFFF] pt-24 pb-20 border-t border-b border-gray-200/50"
      >
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20"
        >
          
          {/* Header layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 mb-16 items-end">
            <div className="text-left">
              <div className="section-badge mb-4">
                <span>02</span> &bull; <span>Introducing AIOS</span>
              </div>
              <h2 className="section-heading mb-4">
                An Operating System<br />
                For Academic Excellence.
              </h2>
              <p className="text-sm text-gray-500 max-w-2xl font-semibold leading-relaxed">
                AIOS transforms assessments, results and student performance data into actionable intelligence that helps teachers, principals and students make better decisions.
              </p>
            </div>
            
            <div className="bg-[#0052FF]/5 border border-[#0052FF]/15 p-4 rounded-xl text-left hidden lg:block">
              <span className="text-[10px] uppercase font-bold text-[#0052FF] block mb-1">Concept Integrity</span>
              <p className="text-[10.5px] text-gray-500 leading-relaxed font-semibold">
                By bridging curriculum Objectives with evaluation diagnostics, we provide continuous quality checkups for schools.
              </p>
            </div>
          </div>

          {/* Interactive Platform Mockup Selector grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-10 items-stretch">
            
            {/* List selector */}
            <div className="flex flex-col gap-3 justify-center">
              {introFeatures.map((item, idx) => {
                const isActive = activeIntroTab === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveIntroTab(idx)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                      isActive 
                        ? "bg-white border-[#0052FF]/40 shadow-sm" 
                        : "bg-white/30 border-transparent hover:border-gray-200"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className={`text-xs font-bold ${isActive ? "text-gray-900" : "text-gray-600"}`}>
                        {item.title}
                      </h4>
                      <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        isActive ? "text-[#0052FF] translate-x-0.5" : "text-gray-300"
                      }`} />
                    </div>
                    {isActive && (
                      <motion.p 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-[10.5px] leading-relaxed text-gray-500 mt-1 font-semibold"
                      >
                        {item.desc}
                      </motion.p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Display Canvas card visual */}
            <div className="bg-[#121214] text-white rounded-3xl p-8 border border-white/5 flex flex-col justify-between shadow-2xl relative overflow-hidden min-h-[380px] text-left">
              
              {/* Radial gradient background */}
              <div className="absolute right-0 top-0 w-80 h-80 bg-gradient-to-br from-[#0052FF]/15 to-transparent blur-3xl" />

              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#0052FF] animate-ping" />
                  <span className="text-[10px] tracking-widest uppercase font-bold text-gray-400">AIOS Visual Terminal</span>
                </div>
                <span className="text-[8px] bg-white/15 px-2 py-0.5 rounded uppercase tracking-wider font-extrabold text-white">Interactive Screen</span>
              </div>

              <div className="my-auto py-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIntroTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-4 max-w-lg"
                  >
                    <span className="text-[9px] uppercase font-bold text-[#0052FF] tracking-widest block">FEATURE SHIFT</span>
                    <h3 className="text-xl font-bold tracking-tight text-white leading-tight">
                      {introFeatures[activeIntroTab].title}
                    </h3>
                    <p className="text-[11.5px] leading-relaxed text-gray-300 font-semibold">
                      {introFeatures[activeIntroTab].desc}
                    </p>

                    {/* Styled diagnostic card inside console */}
                    <div className="bg-white/5 border border-white/10 p-3 rounded-xl mt-2 flex items-center justify-between">
                      <div>
                        <strong className="text-[11px] text-white block">{introFeatures[activeIntroTab].visualCard.title}</strong>
                        <span className="text-[8px] text-gray-400 block mt-0.5">{introFeatures[activeIntroTab].visualCard.desc}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[10.5px] font-black text-[#0052FF] block">{introFeatures[activeIntroTab].visualCard.metric}</span>
                        <span className="text-[7.5px] uppercase font-black text-gray-400 block bg-white/10 px-1.5 py-0.5 rounded mt-0.5">{introFeatures[activeIntroTab].visualCard.pill}</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="border-t border-white/10 pt-4 flex items-center justify-between text-[9px] text-gray-500 uppercase tracking-widest font-extrabold">
                <span>Active Module: {activeIntroTab + 1} of 5</span>
                <span>AIOS-Engine v4</span>
              </div>

            </div>

          </div>

        </motion.div>
      </section>


      {/* ────────────────────────────────────────────────────────
          SECTION 4: CORE MODULES
          ──────────────────────────────────────────────────────── */}
      <section 
        id="modules" 
        className="w-full bg-white pt-24 pb-20"
      >
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20"
        >
          
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
            <div className="section-badge mb-4">
              <span>03</span> &bull; <span>Platform Modules</span>
            </div>
            <h2 className="section-heading mb-4">
              Everything Needed To Run<br />
              Academic Intelligence.
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
              Integrated features designed to handle diagnostic testing pipelines, student data arrays, analytics compilation, and targeted remediation.
            </p>
          </div>

          {/* 9 Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((mod, idx) => {
              const Icon = mod.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-[#FFFFFF]/40 border border-gray-100/70 p-6 rounded-2xl text-left transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:bg-white hover:border-[#0052FF]/30"
                >
                  {/* Subtle top border color on hover */}
                  <div className="absolute top-0 inset-x-0 h-[2.5px] rounded-t-2xl bg-[#0052FF] scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-700 group-hover:bg-[#0052FF]/10 group-hover:text-[#0052FF] flex items-center justify-center mb-4 transition-colors duration-500">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h4 className="text-sm font-extrabold text-gray-900 mb-2 leading-tight group-hover:text-gray-900 transition-colors duration-300">
                    {mod.title}
                  </h4>
                  
                  <p className="text-[11.5px] leading-relaxed text-gray-500 font-medium">
                    {mod.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </motion.div>
      </section>


      {/* ────────────────────────────────────────────────────────
          SECTION 5: HOW IT WORKS
          ──────────────────────────────────────────────────────── */}
      <section 
        id="how-it-works" 
        className="w-full bg-[#FFFFFF] pt-24 pb-20 border-t border-b border-gray-200/50"
      >
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20"
        >
          
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-12">
            <div className="section-badge mb-4">
              <span>04</span> &bull; <span>How AIOS Works</span>
            </div>
            <h2 className="section-heading mb-4">
              A Continuous Improvement Loop.
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
              Close learning gaps systematically. Move seamlessly from diagnostic creation to test execution, conceptual analytics, and targeted recovery practice.
            </p>
          </div>

          {/* Stepper Loops */}
          <WorkflowVisual type="loop" />

        </motion.div>
      </section>


      {/* ────────────────────────────────────────────────────────
          SECTION 6: ANALYTICS SHOWCASE
          ──────────────────────────────────────────────────────── */}
      <section 
        id="analytics" 
        className="w-full bg-white pt-24 pb-20"
      >
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20"
        >
          
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
            <div className="section-badge mb-4">
              <span>05</span> &bull; <span>Academic Intelligence Engine</span>
            </div>
            <h2 className="section-heading mb-4">
              Turn Every Assessment Into<br />
              Actionable Intelligence.
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
              Explore dynamic multi-level analytics. Inspect class divisions progress, trace specific curriculum objectives, and identify conceptual support alerts instantly.
            </p>
          </div>

          {/* SVG Analytics Dashboards */}
          <AnalyticsShowcase />

        </motion.div>
      </section>


      {/* ────────────────────────────────────────────────────────
          SECTION 7: ROLE BASED EXPERIENCE
          ──────────────────────────────────────────────────────── */}
      <section 
        id="roles" 
        className="w-full bg-[#FFFFFF] pt-24 pb-20 border-t border-b border-gray-200/50"
      >
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20"
        >
          
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
            <div className="section-badge mb-4">
              <span>06</span> &bull; <span>Built For Everyone</span>
            </div>
            <h2 className="section-heading mb-4">
              Tailored Environments.
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
              AIOS delivers custom interactive workspaces specifically optimized for teachers, students, principals, and administrative teams.
            </p>
          </div>

          {/* Grid of 4 Roles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-[#FFFFFF]/40 border border-gray-150/70 hover:border-gray-200 p-6 rounded-2xl text-left flex flex-col justify-between h-[340px] transition-all duration-500 hover:shadow-lg hover:bg-white"
                >
                  <div className="absolute top-0 inset-x-0 h-[2.5px] rounded-t-2xl bg-[#0052FF] scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  
                  <div>
                    {/* Header circle */}
                    <div className="w-10 h-10 rounded-xl bg-gray-150 text-gray-800 group-hover:bg-[#0052FF]/10 group-hover:text-[#0052FF] flex items-center justify-center mb-4 transition-colors duration-500">
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="text-[8px] uppercase tracking-widest font-black text-gray-400 block mb-1">
                      {item.badge}
                    </span>
                    <h4 className="text-sm font-black text-gray-900 mb-3 uppercase tracking-wide">
                      {item.role}
                    </h4>

                    <div className="flex flex-col gap-2 mt-4">
                      {item.benefits.map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2 text-[10.5px] leading-snug font-bold text-gray-600">
                          <div className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center text-emerald-500 shrink-0 border border-emerald-100 mt-0.5">
                            <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                          </div>
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Insight note */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-[10px] leading-relaxed text-gray-400 font-semibold italic">
                      💡 {item.insight}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

        </motion.div>
      </section>


      {/* ────────────────────────────────────────────────────────
          SECTION 8: REPORTING
          ──────────────────────────────────────────────────────── */}
      <section 
        id="reports" 
        className="w-full bg-white pt-24 pb-20"
      >
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20"
        >
          
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
            <div className="section-badge mb-4">
              <span>07</span> &bull; <span>Automated Reporting</span>
            </div>
            <h2 className="section-heading mb-4">
              Reports That Stakeholders Can Act On.
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
              AIOS drafts structured report briefs customized for director reviews, educator task logs, and student diagnostic recovery plans automatically.
            </p>
          </div>

          {/* Letter PDF Canvas previews */}
          <ReportPDFPreview />

        </motion.div>
      </section>


      {/* ────────────────────────────────────────────────────────
          SECTION 9: AI PRACTICE GENERATOR
          ──────────────────────────────────────────────────────── */}
      <section 
        id="remediation" 
        className="w-full bg-[#FFFFFF] pt-24 pb-20 border-t border-b border-gray-200/50"
      >
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20"
        >
          
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
            <div className="section-badge mb-4">
              <span>08</span> &bull; <span>Personalized Improvement</span>
            </div>
            <h2 className="section-heading mb-4">
              AI Generates Practice Exactly<br />
              Where Students Need It.
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
              Bridge the loop. Click the simulation console below to run diagnostic algorithms, generate targeting algebra items, and close learning deficits dynamically.
            </p>
          </div>

          {/* AI terminal typing workspace */}
          <AIQuestionGen />

        </motion.div>
      </section>


      {/* ────────────────────────────────────────────────────────
          SECTION 10: DEMO EXPERIENCE
          ──────────────────────────────────────────────────────── */}
      <section 
        id="schools" 
        className="w-full bg-white pt-24 pb-20"
      >
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20"
        >
          
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
            <div className="section-badge mb-4">
              <span>09</span> &bull; <span>Live Product Demonstration</span>
            </div>
            <h2 className="section-heading mb-4">
              Experience AIOS Through<br />
              Real School Workflows.
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
              Toggle specific user cohorts to trace detailed administrative, educator, and student growth journeys in action.
            </p>
          </div>

          {/* Stepper tabs selector */}
          <div className="flex justify-center gap-3 border-b border-gray-150 pb-5 mb-10 max-w-md mx-auto">
            {[
              { id: "teacher", label: "Teacher Journey" },
              { id: "student", label: "Student Journey" },
              { id: "principal", label: "Principal Journey" },
            ].map((tab) => {
              const isSelected = activeDemoJourney === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveDemoJourney(tab.id as any)}
                  className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-all duration-300 ${
                    isSelected 
                      ? "bg-[#0052FF]/10 text-[#0052FF] border border-[#0052FF]/30" 
                      : "bg-[#FFFFFF] text-gray-500 hover:text-gray-900 border border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Display journey steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journeys[activeDemoJourney].steps.map((step, sIdx) => (
              <div 
                key={sIdx}
                className="bg-[#FFFFFF]/50 border border-gray-100 p-6 rounded-2xl text-left relative flex flex-col justify-between h-52 transition-all hover:scale-102"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-black text-[#0052FF] uppercase tracking-widest bg-[#0052FF]/5 border border-[#0052FF]/10 px-2 py-0.5 rounded">
                      Step 0{sIdx + 1}
                    </span>
                    <span className="text-[9px] text-gray-400 font-extrabold uppercase">{journeys[activeDemoJourney].badge}</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-black text-gray-900 mb-2 uppercase tracking-wide">{step.label}</h4>
                  <p className="text-[11px] leading-relaxed text-gray-500 font-medium">{step.desc}</p>
                </div>

                <div className="border-t border-gray-100/70 pt-3 mt-4 text-[9px] text-gray-400 font-bold uppercase tracking-widest flex items-center justify-between">
                  <span>Journey checkpoint</span>
                  <span>Verifiable</span>
                </div>
              </div>
            ))}
          </div>

        </motion.div>
      </section>


      {/* ────────────────────────────────────────────────────────
          SECTION 11: FINAL CTA
          ──────────────────────────────────────────────────────── */}
      <section 
        id="contact" 
        className="relative w-full py-28 md:py-36 overflow-hidden bg-[#121214] text-white"
      >
        
        {/* Active Electric Blue GPU Shader background overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none w-full h-full">
          <Shader className="w-full h-full opacity-55">
            <Swirl colorA="#121214" colorB="#0A0A0C" detail={1.7} />
            <ChromaFlow
              baseColor="#121214"
              downColor="#0052FF"
              leftColor="#0052FF"
              rightColor="#0052FF"
              upColor="#0052FF"
              momentum={13}
              radius={4.2}
            />
            <FlutedGlass
              aberration={0.6}
              angle={30}
              frequency={12}
              highlight={0.08}
              highlightSoftness={0}
              lightAngle={-90}
              refraction={4}
              shape="rounded"
              softness={1}
              speed={0.12}
            />
            <FilmGrain strength={0.04} />
          </Shader>
        </div>

        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative z-10 flex flex-col items-center text-center">
          
          <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-[#0052FF] mb-6 bg-white/10 px-4 py-1.5 rounded-full border border-white/15 animate-pulse shrink-0">
            Secure Platform Access
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-white mb-6 max-w-3xl leading-none uppercase">
            The Future Of Academic<br className="hidden sm:block" />
            Intelligence Starts Here.
          </h2>

          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mb-10 leading-relaxed font-semibold">
            Help teachers make better decisions. Help students improve faster. Help schools achieve measurable outcomes.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            
            {/* Primary Demo Button */}
            <button 
              onClick={() => setShowDemoModal(true)}
              className="group flex items-center justify-between sm:justify-start gap-3 bg-[#0052FF] hover:bg-[#0040D0] text-white rounded-full pl-6 pr-2 py-2 transition-all duration-500 shadow-lg hover:scale-102 hover:shadow-xl shrink-0 cursor-pointer"
            >
              <div className="text-roll h-[20px] text-xs sm:text-sm font-bold leading-[20px]">
                <div className="text-roll-inner">
                  <span className="h-[20px] block whitespace-nowrap">Book a Demo</span>
                  <span className="h-[20px] block whitespace-nowrap">Book a Demo</span>
                </div>
              </div>
              <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-[#0052FF] shrink-0 transition-transform duration-300 group-hover:rotate-45">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>

            {/* Secondary CTA */}
            <button 
              onClick={() => scrollToSection("contact")}
              className="bg-white/10 hover:bg-white/15 border border-white/15 text-white rounded-full px-6 py-3 text-xs sm:text-sm font-bold transition-all duration-300 shadow-sm"
            >
              Talk To Our Team
            </button>

          </div>

        </div>

      </section>


      {/* ────────────────────────────────────────────────────────
          FOOTER
          ──────────────────────────────────────────────────────── */}
      <footer className="w-full bg-[#121214] text-gray-500 border-t border-white/5 py-12 relative z-10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-10 border-b border-white/5 pb-10 mb-8">
          
          <div className="text-left">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-[#0052FF] animate-pulse" />
              <span className="text-sm font-black text-white tracking-wide uppercase">AIOS Platform</span>
            </div>
            <p className="text-[11.5px] leading-relaxed text-gray-400 max-w-sm font-medium">
              Academic Intelligence Operating System. Elevating student performance ratings dynamically using standard tagged assessment loops.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-left">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#0052FF] tracking-widest block mb-4">Navigation</span>
              <ul className="flex flex-col gap-2.5 text-[10.5px] font-bold text-gray-400">
                <li><button onClick={() => scrollToSection("problem")} className="hover:text-white transition-colors">Features</button></li>
                <li><button onClick={() => scrollToSection("modules")} className="hover:text-white transition-colors">Modules</button></li>
                <li><button onClick={() => scrollToSection("analytics")} className="hover:text-white transition-colors">Analytics</button></li>
                <li><button onClick={() => scrollToSection("schools")} className="hover:text-white transition-colors">Schools</button></li>
              </ul>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#0052FF] tracking-widest block mb-4">Contact Info</span>
              <ul className="flex flex-col gap-2.5 text-[10.5px] font-bold text-gray-400">
                <li className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gray-500 shrink-0" /> <span>info@aios.edu</span></li>
                <li className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gray-500 shrink-0" /> <span>+91 98765 43210</span></li>
              </ul>
            </div>
          </div>

        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-bold text-gray-500 text-center sm:text-left">
          <span>&copy; {new Date().getFullYear()} AIOS (Academic Intelligence Operating System). All rights reserved.</span>
          <div className="flex gap-6 uppercase tracking-wider text-[10px]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span className="bg-white/10 text-white px-2 py-0.5 rounded text-[8px]">v4.0.0-Beta</span>
          </div>
        </div>
      </footer>


      {/* ────────────────────────────────────────────────────────
          INTERACTIVE DEMO MODAL POPUP MOCKUP
          ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showDemoModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowDemoModal(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl relative border border-gray-150 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowDemoModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:text-gray-900"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-[#0052FF] animate-bounce shrink-0" />
                <span className="text-[10px] uppercase font-bold text-gray-400">Institutional Onboarding</span>
              </div>

              <h3 className="text-lg font-black text-gray-900 mb-2 uppercase tracking-wide">Book a Platform Demonstration</h3>
              <p className="text-[11.5px] leading-relaxed text-gray-500 font-semibold mb-6">
                Arrange a confidential assessment loop audit for your institution. Complete the secure registry form below.
              </p>

              {demoSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-2 animate-bounce">
                  <Check className="w-8 h-8 text-white bg-emerald-500 rounded-full p-1.5 stroke-[3.5]" />
                  <strong className="text-xs uppercase block tracking-wider">Demo Requested Successfully!</strong>
                  <span className="text-[10.5px] opacity-80 leading-relaxed font-semibold">An AIOS academic representative will contact your director registry within 12 hours.</span>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-500">School/College Name</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. Apex Academy Group" 
                      className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-500">Official email address</label>
                    <input 
                      type="email" 
                      required 
                      value={demoNewsletterEmail}
                      onChange={(e) => setDemoNewsletterEmail(e.target.value)}
                      placeholder="director@school.edu" 
                      className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-500">Preferred System Cohort</label>
                    <select className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50">
                      <option>Mathematics & Science Objectives</option>
                      <option>General School Board Blueprints</option>
                      <option>University Assessment System</option>
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-[#0052FF] hover:bg-[#0040D0] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 mt-2 transition-colors text-xs uppercase tracking-wider shadow-sm"
                  >
                    <span>Request Demonstration Briefing</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>



    </div>
  );
}

export default function App() {
  return (
    <DatabaseProvider>
      <MainApp />
    </DatabaseProvider>
  );
}
