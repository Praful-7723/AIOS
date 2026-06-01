import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  FileText, 
  ClipboardList, 
  Search, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  Sparkles, 
  AlertCircle,
  FileQuestion,
  Star
} from "lucide-react";

interface WorkflowVisualProps {
  type: "problem" | "loop";
}

export default function WorkflowVisual({ type }: WorkflowVisualProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const totalSteps = type === "problem" ? 5 : 7;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % totalSteps);
    }, 4500);
    return () => clearInterval(interval);
  }, [type]);

  if (type === "problem") {
    // SECTION 2 PROBLEM WORKFLOW: Assessment ➔ Marks ➔ Manual Analysis ➔ Delayed Action ➔ Learning Gaps
    const steps = [
      {
        icon: FileText,
        title: "Assessment",
        desc: "Teachers spend hours designing exams manually",
        color: "text-red-500",
        bg: "bg-red-500/10",
        border: "border-red-500/20",
        glow: "shadow-[0_0_20px_rgba(239,68,68,0.15)]",
      },
      {
        icon: ClipboardList,
        title: "Marks",
        desc: "Raw scores are gathered and compiled into spreadsheet rows",
        color: "text-red-500",
        bg: "bg-red-500/10",
        border: "border-red-500/20",
        glow: "shadow-[0_0_20px_rgba(239,68,68,0.15)]",
      },
      {
        icon: Search,
        title: "Manual Analysis",
        desc: "Averages calculated but concept diagnostic details are ignored",
        color: "text-red-500",
        bg: "bg-red-500/10",
        border: "border-red-500/20",
        glow: "shadow-[0_0_20px_rgba(239,68,68,0.15)]",
      },
      {
        icon: Clock,
        title: "Delayed Action",
        desc: "Diagnostic remediation results arrive weeks too late",
        color: "text-red-500",
        bg: "bg-red-500/10",
        border: "border-red-500/20",
        glow: "shadow-[0_0_20px_rgba(239,68,68,0.15)]",
      },
      {
        icon: AlertTriangle,
        title: "Learning Gaps",
        desc: "Deficits remain undetected and students fall behind",
        color: "text-red-600",
        bg: "bg-red-600/10",
        border: "border-red-600/30",
        glow: "shadow-[0_0_25px_rgba(220,38,38,0.2)]",
      },
    ];

    return (
      <div className="w-full max-w-[1100px] mx-auto p-4 sm:p-6 relative">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-5 relative z-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;

            return (
              <div
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`relative flex flex-col items-center text-center p-5 rounded-2xl border transition-all duration-500 cursor-pointer ${
                  isActive 
                    ? `bg-white ${step.glow || "shadow-lg"} border-red-500/40 scale-105 z-20` 
                    : "bg-white/40 border-gray-100 hover:border-gray-200"
                }`}
              >
                {/* Active Indicator Pulse */}
                {isActive && (
                  <motion.div 
                    layoutId="activeGlowProblem"
                    className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-red-500 to-amber-500 opacity-25 blur-sm -z-10"
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                  />
                )}

                {/* Circle Icon wrapper */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${step.bg} ${step.color} shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>

                <h4 className="text-xs font-black text-gray-900 mb-1.5 uppercase tracking-wide">{step.title}</h4>
                <p className="text-[10px] leading-relaxed text-gray-500 font-semibold max-w-[180px]">{step.desc}</p>
                
                {/* Step index badge */}
                <span className="absolute top-3 right-3 text-[9px] font-bold text-gray-300">Struggle 0{idx + 1}</span>
              </div>
            );
          })}
        </div>

        {/* Animated Connecting SVG Path (For Desktop viewport) */}
        <div className="hidden lg:block absolute inset-x-12 top-1/2 -translate-y-6 h-1 z-0 pointer-events-none">
          <svg className="w-full h-12 overflow-visible" fill="none">
            {/* Base line */}
            <path d="M 50,6 L 980,6" stroke="rgba(239,68,68,0.05)" strokeWidth="3" strokeDasharray="6 4" />
            
            {/* Glow line */}
            <motion.path 
              d="M 50,6 L 980,6" 
              stroke="url(#problemWorkflowGrad)" 
              strokeWidth="2"
              strokeDasharray="50 1000"
              animate={{ strokeDashoffset: [0, -950] }}
              transition={{ duration: 5, ease: "linear", repeat: Infinity }}
            />
            
            <defs>
              <linearGradient id="problemWorkflowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#EF4444" stopOpacity="1" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    );
  }

  // SECTION 5 HOW AIOS WORKS: Continuous Loop Workflow (7 steps)
  const loopSteps = [
    { icon: FileText, title: "Create Assessment", desc: "Draft diagnostic tests utilizing state blueprints and skill tags" },
    { icon: ClipboardList, title: "Conduct Examination", desc: "Administer paper evaluations or run digital consoles secure" },
    { icon: Sparkles, title: "Collect Results", desc: "Compile raw scores instantly and resolve spreadsheet data" },
    { icon: TrendingUp, title: "Analyze Performance", desc: "Evaluate student performance profiles against boards tags" },
    { icon: AlertCircle, title: "Detect Weak Topics", desc: "Instantly locate specific subtopic conceptual deficits" },
    { icon: FileQuestion, title: "Generate Practice Questions", desc: "AI drafts targeted worksheet tasks tailored for recovery" },
    { icon: Star, title: "Improve Learning Outcomes", desc: "Verify automated student capability and grade growth indexes" },
  ];

  return (
    <div className="w-full max-w-[1200px] mx-auto p-4 relative">
      
      {/* Horizontal / Grid representation with connector lines */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10 mt-8">
        {loopSteps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = activeStep === idx;

          return (
            <div
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`relative flex flex-col items-start p-4 rounded-2xl border transition-all duration-500 cursor-pointer ${
                isActive 
                  ? "bg-white border-[#0052FF] shadow-[0_8px_30px_rgba(0,82,255,0.08)] -translate-y-1" 
                  : "bg-white/40 border-gray-100/70 hover:border-gray-200"
              }`}
            >
              {/* Highlight bar */}
              <div className={`absolute top-0 inset-x-0 h-[3px] rounded-t-2xl transition-colors duration-300 ${
                isActive ? "bg-[#0052FF]" : "bg-transparent"
              }`} />

              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 shrink-0 ${
                isActive ? "bg-[#0052FF]/10 text-[#0052FF]" : "bg-gray-100 text-gray-500"
              }`}>
                <Icon className="w-4 h-4" />
              </div>

              <div className="text-[9px] font-bold text-gray-400 mb-1">LOOP 0{idx + 1}</div>
              <h4 className="text-[11px] font-extrabold text-gray-900 leading-tight mb-1.5">{step.title}</h4>
              <p className="text-[9px] leading-relaxed text-gray-500 font-medium">{step.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Dynamic Connector Vector Layer (Desktop only) */}
      <div className="hidden lg:block absolute inset-x-8 top-[36%] h-1 z-0 pointer-events-none">
        <svg className="w-full h-8 overflow-visible" fill="none">
          {/* Main animated pipeline trace */}
          <path d="M 30,4 H 1150" stroke="rgba(0,82,255,0.05)" strokeWidth="2" />
          
          <motion.path 
            d="M 30,4 H 1150" 
            stroke="#0052FF" 
            strokeWidth="1.5"
            strokeDasharray="40 400"
            animate={{ strokeDashoffset: [0, -1120] }}
            transition={{ duration: 7, ease: "linear", repeat: Infinity }}
          />
        </svg>
      </div>

      {/* Central loop statement showcase */}
      <div className="mt-12 text-center bg-[#0052FF]/5 border border-[#0052FF]/15 p-4 rounded-xl max-w-xl mx-auto flex items-center justify-center gap-3">
        <Sparkles className="w-5 h-5 text-[#0052FF]" style={{ animationDuration: "12s" }} />
        <span className="text-[12px] font-semibold text-gray-800">
          Currently Showing Step {activeStep + 1}: <strong className="text-gray-950">{loopSteps[activeStep].title}</strong> is active.
        </span>
      </div>

    </div>
  );
}
