import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart3, LineChart, LayoutGrid, AlertTriangle, TrendingUp, Sparkles, BookOpen } from "lucide-react";

export default function AnalyticsShowcase() {
  const [activeTab, setActiveTab] = useState<"performance" | "mastery" | "subjects" | "trends">("performance");
  const [hoveredDataIndex, setHoveredDataIndex] = useState<number | null>(null);

  // High-fidelity insights asked by user
  const insights = [
    { text: "65% of Grade 8 students struggle with Algebra.", type: "alert", tag: "Algebra Gap" },
    { text: "Geometry mastery increased by 18%.", type: "success", tag: "Geometry Gain" },
    { text: "Chapter 4: Trigonometry requires immediate teacher intervention.", type: "warning", tag: "Intervention alert" },
  ];

  return (
    <div className="w-full max-w-[1200px] mx-auto p-4 sm:p-6 premium-glass rounded-3xl shadow-xl border border-white/70 overflow-hidden">
      
      {/* Upper header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-gray-100 pb-5 mb-6 gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#0052FF] tracking-wider">Analytics Suite</span>
          <h3 className="text-xl font-bold text-gray-900 leading-tight">Academic Intelligence Engine</h3>
        </div>
        
        {/* Modern Segmented Tab Bar */}
        <div className="bg-gray-100 p-1 rounded-xl flex items-center gap-1 self-stretch md:self-auto overflow-x-auto">
          {[
            { id: "performance", label: "Class Performance", icon: LineChart },
            { id: "mastery", label: "Topic Mastery Grid", icon: LayoutGrid },
            { id: "subjects", label: "Subject Comparison", icon: BarChart3 },
            { id: "trends", label: "Performance Trends", icon: TrendingUp },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                  isSelected 
                    ? "bg-white text-gray-900 shadow-sm" 
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main visualization grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
        
        {/* Dynamic Display panel */}
        <div className="bg-white/50 border border-white/60 p-5 rounded-2xl h-[380px] flex flex-col justify-between shadow-sm relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            
            {/* 1. CLASS PERFORMANCE VIEW */}
            {activeTab === "performance" && (
              <motion.div 
                key="performance"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="w-full h-full flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-[14px] font-bold text-gray-900">Grade 8 Division Analysis</h4>
                  <p className="text-[10px] text-gray-400">Comparing term averages across Class A, B and C</p>
                </div>

                <div className="h-56 w-full relative mt-4 flex items-end">
                  {/* Dynamic interactive vector multi-line plot */}
                  <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                    <line x1="0" y1="10" x2="100" y2="10" stroke="#F1F5F9" strokeWidth="0.5" />
                    <line x1="0" y1="20" x2="100" y2="20" stroke="#F1F5F9" strokeWidth="0.5" />
                    <line x1="0" y1="30" x2="100" y2="30" stroke="#F1F5F9" strokeWidth="0.5" />
                    
                    {/* Class A - Electric Blue */}
                    <path 
                      d="M 5,34 Q 25,28 45,21 T 75,10 T 95,8" 
                      fill="none" 
                      stroke="#0052FF" 
                      strokeWidth="1.8" 
                      strokeLinecap="round"
                    />
                    {/* Class B - Dark */}
                    <path 
                      d="M 5,28 Q 25,24 45,26 T 75,18 T 95,14" 
                      fill="none" 
                      stroke="#121214" 
                      strokeWidth="1.8" 
                      strokeLinecap="round"
                    />
                    
                    {/* Data interactive points */}
                    {[
                      { x: 45, y: 21, label: "Division A: 68%", color: "#0052FF" },
                      { x: 75, y: 10, label: "Division A: 82%", color: "#0052FF" },
                      { x: 75, y: 18, label: "Division B: 72%", color: "#121214" },
                    ].map((pt, i) => (
                      <g key={i}>
                        <circle 
                          cx={pt.x} 
                          cy={pt.y} 
                          r={hoveredDataIndex === i ? 3.5 : 2} 
                          fill={pt.color} 
                          stroke="#FFFFFF" 
                          strokeWidth="1"
                          className="cursor-pointer transition-all duration-300"
                          onMouseEnter={() => setHoveredDataIndex(i)}
                          onMouseLeave={() => setHoveredDataIndex(null)}
                        />
                        {hoveredDataIndex === i && (
                          <foreignObject x={pt.x - 20} y={pt.y - 14} width="70" height="20">
                            <div className="bg-gray-900 text-white text-[7px] font-bold p-1 rounded shadow-md text-center">
                              {pt.label}
                            </div>
                          </foreignObject>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
                
                {/* Legends */}
                <div className="flex items-center gap-4 mt-3 text-[10px] font-bold text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0052FF]" />
                    <span>Division A (Topic-Driven syllabus)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#121214]" />
                    <span>Division B (Standard Syllabus)</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. TOPIC MASTERY GRID VIEW */}
            {activeTab === "mastery" && (
              <motion.div 
                key="mastery"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="w-full h-full flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-[14px] font-bold text-gray-900">Curriculum Skill Index Matrix</h4>
                  <p className="text-[10px] text-gray-400 font-semibold">Realtime mastery mapping of Grade 8 Physics units</p>
                </div>

                <div className="grid grid-cols-5 gap-3 my-4">
                  {[
                    { u: "Forces", m: 88, desc: "Friction & Gravity" },
                    { u: "Optics", m: 42, desc: "Refraction Index" },
                    { u: "Heat", m: 72, desc: "Conduction rules" },
                    { u: "Waves", m: 61, desc: "Sound amplitude" },
                    { u: "Energy", m: 92, desc: "Kinetic formulae" },
                    { u: "Current", m: 35, desc: "Ohm's resistance" },
                    { u: "Magnetism", m: 78, desc: "Flux induction" },
                    { u: "Atoms", m: 81, desc: "Isotopes shells" },
                    { u: "Space", m: 67, desc: "Gravity orbit" },
                    { u: "Motion", m: 94, desc: "Velocity equations" },
                  ].map((unit, idx) => {
                    const isWeak = unit.m < 50;
                    return (
                      <div 
                        key={idx}
                        className={`p-2.5 rounded-xl border flex flex-col justify-between h-20 transition-all hover:scale-102 ${
                          isWeak 
                            ? "bg-red-50/50 border-red-200 text-red-700" 
                            : "bg-white/80 border-gray-100 text-gray-800"
                        }`}
                      >
                        <div>
                          <span className="text-[9px] font-black uppercase tracking-wide">{unit.u}</span>
                          <span className="text-[7px] block opacity-60 font-semibold truncate">{unit.desc}</span>
                        </div>
                        <span className={`text-xs font-black block mt-2 text-right ${isWeak ? "text-red-600" : "text-[#0052FF]"}`}>
                          {unit.m}% Mastery
                        </span>
                      </div>
                    );
                  })}
                </div>

                <span className="text-[9px] text-gray-400 font-semibold text-center italic block">
                  Red highlighted units indicate critical learning gaps requiring remedial practice sheets.
                </span>
              </motion.div>
            )}

            {/* 3. SUBJECT COMPARISON VIEW */}
            {activeTab === "subjects" && (
              <motion.div 
                key="subjects"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="w-full h-full flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-[14px] font-bold text-gray-900">Cross-Subject Mastery Comparison</h4>
                  <p className="text-[10px] text-gray-400">Class aggregate accuracy percentage</p>
                </div>

                <div className="flex flex-col gap-3 my-4">
                  {[
                    { subject: "Mathematics", pct: 81, color: "bg-[#0052FF]", detail: "Strong on Calculus, lagging in Algebra" },
                    { subject: "Physics", pct: 72, color: "bg-[#0052FF]/80", detail: "Excellent mechanics labs, gap in electromagnetism" },
                    { subject: "Chemistry", pct: 58, color: "bg-amber-500", detail: "Requires organic compound formula review" },
                    { subject: "Biology", pct: 89, color: "bg-emerald-500", detail: "Exceeds expectation in Cell Structure" },
                  ].map((sub, idx) => (
                    <div key={idx} className="flex flex-col">
                      <div className="flex justify-between items-center text-[10px] font-bold text-gray-800 mb-1">
                        <span>{sub.subject}</span>
                        <span>{sub.pct}% Accuracy</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden flex items-center">
                        <motion.div 
                          className={`h-full ${sub.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${sub.pct}%` }}
                          transition={{ duration: 1 }}
                        />
                      </div>
                      <span className="text-[8px] text-gray-400 font-semibold mt-0.5">{sub.detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 4. PERFORMANCE TRENDS */}
            {activeTab === "trends" && (
              <motion.div 
                key="trends"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="w-full h-full flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-[14px] font-bold text-gray-900">Aggregate Academic Progress Trends</h4>
                  <p className="text-[10px] text-gray-400">Monitoring overall syllabus completion and grade growth over a 6-month timeline</p>
                </div>

                <div className="h-56 w-full relative mt-4 flex items-end">
                  {/* Styled custom vector grid bars representing months */}
                  <div className="absolute inset-0 flex justify-between items-end px-4">
                    {[
                      { month: "Jan", progress: 42, term: "Diagnostic" },
                      { month: "Feb", progress: 51, term: "Mid-Term" },
                      { month: "Mar", progress: 60, term: "Worksheets" },
                      { month: "Apr", progress: 68, term: "Quiz Loop" },
                      { month: "May", progress: 77, term: "Evaluation" },
                      { month: "Jun", progress: 88, term: "Finals" },
                    ].map((item, idx) => (
                      <div key={idx} className="flex flex-col items-center w-12 group cursor-pointer">
                        <span className="text-[8px] text-[#0052FF] font-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-1">{item.progress}%</span>
                        <motion.div 
                          className="w-5 bg-gradient-to-t from-[#0052FF] to-cyan-500 rounded-t"
                          initial={{ height: 0 }}
                          animate={{ height: `${item.progress * 1.5}px` }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                        />
                        <span className="text-[9px] font-bold text-gray-900 mt-2">{item.month}</span>
                        <span className="text-[7px] text-gray-400 font-semibold truncate leading-none mt-0.5">{item.term}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

        {/* Insight Cards (Right Panel) */}
        <div className="flex flex-col gap-4">
          <span className="text-xs font-bold text-gray-900 tracking-wide flex items-center gap-1.5 uppercase">
            <Sparkles className="w-4 h-4 text-[#0052FF]" /> Live Diagnosis Feed
          </span>

          <div className="flex flex-col gap-3">
            {insights.map((insight, idx) => {
              let border = "border-[#0052FF]/20 bg-[#0052FF]/5 text-[#0052FF]";
              let iconColor = "text-[#0052FF]";
              let icon = Sparkles;

              if (insight.type === "alert") {
                border = "border-red-200 bg-red-50 text-red-700";
                iconColor = "text-red-600";
                icon = AlertTriangle;
              } else if (insight.type === "warning") {
                border = "border-amber-200 bg-amber-50 text-amber-800";
                iconColor = "text-amber-600";
                icon = BookOpen;
              }

              const Icon = icon;

              return (
                <div 
                  key={idx} 
                  className={`p-4 rounded-xl border flex gap-3 items-start transition-all duration-300 hover:shadow-sm ${border}`}
                >
                  <div className={`p-1.5 rounded-lg bg-white shrink-0 shadow-sm ${iconColor}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase font-bold tracking-widest block opacity-70 mb-0.5">{insight.tag}</span>
                    <p className="text-[11px] leading-relaxed font-semibold">{insight.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#121214] text-white p-4 rounded-xl mt-2 flex flex-col gap-1 border border-white/5">
            <span className="text-[8px] uppercase tracking-widest text-amber-400 font-bold">Class GPA Forecast</span>
            <p className="text-[10px] text-gray-300 leading-relaxed font-semibold">
              Applying targeted worksheet remediation is forecast to boost overall science scores by <strong className="text-white">12.5%</strong> in Finals.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
