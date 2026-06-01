import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, Brain, AlertTriangle, TrendingUp, CheckCircle } from "lucide-react";

export default function FloatingHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse position state for 3D parallax tilting effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smooth springs for lag-free elegant float
  const springConfig = { damping: 30, stiffness: 90, mass: 0.8 };
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-12, 12]), springConfig);
  
  const [hoveredHeatmapCell, setHoveredHeatmapCell] = useState<string | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const xVal = e.clientX - rect.left - width / 2;
      const yVal = e.clientY - rect.top - height / 2;
      mouseX.set(xVal);
      mouseY.set(yVal);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [mouseX, mouseY]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[600px] flex items-center justify-center cursor-default perspective-1000 select-none"
    >
      {/* Subtle background blur spot */}
      <div className="absolute w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-[#0052FF]/10 to-[#0052FF]/0 blur-3xl pointer-events-none -z-10" />

      {/* Main 3D Wrapper */}
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-[680px] h-[520px] flex items-center justify-center transition-all duration-300"
      >
        
        {/* ==============================================================
            CARD 1: ACADEMIC PERFORMANCE DASHBOARD (Base Layer, slight left-back)
            ============================================================== */}
        <motion.div
          style={{ transform: "translateZ(20px)" }}
          className="absolute left-4 top-10 w-[380px] premium-glass rounded-2xl p-5 shadow-2xl border border-white/50"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#0052FF] tracking-wider">Dashboard</span>
              <h4 className="text-[14px] font-bold text-gray-900 leading-tight">Academic Performance</h4>
            </div>
            <div className="flex items-center gap-1 bg-[#0052FF]/10 text-[#0052FF] px-2 py-0.5 rounded-full text-[10px] font-bold">
              <TrendingUp className="w-3 h-3" />
              <span>+4.2% GPA</span>
            </div>
          </div>

          {/* Simple Vector Graph */}
          <div className="h-28 w-full relative mt-3 flex items-end">
            <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0052FF" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0052FF" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Grid Lines */}
              <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(0,0,0,0.03)" strokeWidth="0.5" />
              <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(0,0,0,0.03)" strokeWidth="0.5" />
              <line x1="0" y1="30" x2="100" y2="30" stroke="rgba(0,0,0,0.03)" strokeWidth="0.5" />
              
              {/* Filled Area */}
              <path 
                d="M0 40 L0 32 Q15 22 30 25 T60 12 T85 18 T100 8 L100 40 Z" 
                fill="url(#areaGradient)" 
              />
              {/* Main Line */}
              <path 
                d="M0 32 Q15 22 30 25 T60 12 T85 18 T100 8" 
                fill="none" 
                stroke="#0052FF" 
                strokeWidth="1.8" 
                strokeLinecap="round"
              />
              
              {/* Highlight Dot */}
              <circle cx="60" cy="12" r="2.5" fill="#121214" stroke="#FFFFFF" strokeWidth="1" />
            </svg>
            
            {/* Overlay Tooltip */}
            <div className="absolute left-[54%] top-[10%] bg-gray-900 text-white rounded px-1.5 py-0.5 text-[8px] font-bold shadow-md">
              Midterm: 82% Avg
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-gray-100 pt-4 mt-3">
            <div>
              <span className="text-[9px] text-gray-400 block font-semibold">Active Students</span>
              <span className="text-[13px] font-bold text-gray-800">1,240</span>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 block font-semibold">Tests Run</span>
              <span className="text-[13px] font-bold text-gray-800">18,520</span>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 block font-semibold">Avg Mastery</span>
              <span className="text-[13px] font-bold text-gray-800">76.8%</span>
            </div>
          </div>
        </motion.div>

        {/* ==============================================================
            CARD 2: TOPIC MASTERY HEATMAP (Mid-right layer, elevated front)
            ============================================================== */}
        <motion.div
          style={{ transform: "translateZ(60px)" }}
          className="absolute right-2 top-4 w-[340px] premium-glass rounded-2xl p-5 shadow-2xl border border-white/60"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Brain className="w-4 h-4 text-[#0052FF]" />
              <span className="text-[12px] font-bold text-gray-900">Topic Mastery Heatmap</span>
            </div>
            <span className="text-[10px] text-gray-500 font-semibold">Grade 8 Algebra</span>
          </div>

          <p className="text-[10px] text-gray-500 mb-3">Mastery breakdown across 12 specific curriculum objectives.</p>

          <div className="grid grid-cols-4 gap-2">
            {[
              { id: "a1", label: "Linear Equations", mastery: 92, val: "Exceeded" },
              { id: "a2", label: "Quadratic Equations", mastery: 42, val: "Incomplete" },
              { id: "a3", label: "Polynomial Division", mastery: 78, val: "Mastered" },
              { id: "a4", label: "Factoring Methods", mastery: 58, val: "Needs Review" },
              { id: "a5", label: "Complex Fractions", mastery: 88, val: "Mastered" },
              { id: "a6", label: "Graphing Functions", mastery: 35, val: "Incomplete" },
              { id: "a7", label: "Inequalities Solver", mastery: 95, val: "Exceeded" },
              { id: "a8", label: "Systems of Eq.", mastery: 67, val: "Needs Review" },
              { id: "a9", label: "Rational Roots", mastery: 81, val: "Mastered" },
              { id: "a10", label: "Indices & Surds", mastery: 51, val: "Needs Review" },
              { id: "a11", label: "Logarithmic Functions", mastery: 90, val: "Exceeded" },
              { id: "a12", label: "Synthetic Div.", mastery: 74, val: "Mastered" },
            ].map((cell) => {
              // Color shading mapping based on mastery
              let bg = "bg-gray-100 text-gray-900";
              if (cell.mastery >= 90) bg = "bg-[#0052FF] text-white";
              else if (cell.mastery >= 75) bg = "bg-[#0052FF]/75 text-white";
              else if (cell.mastery >= 50) bg = "bg-[#0052FF]/35 text-gray-900";
              else bg = "bg-[#0052FF]/10 text-gray-900";

              return (
                <div
                  key={cell.id}
                  onMouseEnter={() => setHoveredHeatmapCell(`${cell.label}: ${cell.mastery}% (${cell.val})`)}
                  onMouseLeave={() => setHoveredHeatmapCell(null)}
                  className={`aspect-square rounded-lg flex flex-col justify-between p-2 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-md ${bg}`}
                >
                  <span className="text-[10px] font-bold block">{cell.mastery}%</span>
                  <span className="text-[7px] truncate font-semibold block">{cell.label.split(" ")[0]}</span>
                </div>
              );
            })}
          </div>

          {/* Interactive Heatmap Tooltip */}
          <div className="h-6 mt-3 flex items-center justify-center">
            {hoveredHeatmapCell ? (
              <span className="text-[10px] font-bold text-gray-800 animate-pulse bg-[#0052FF]/10 px-3 py-0.5 rounded-full border border-[#0052FF]/20">
                {hoveredHeatmapCell}
              </span>
            ) : (
              <span className="text-[9px] text-gray-400 font-semibold italic">Hover cells to diagnose specific gaps</span>
            )}
          </div>
        </motion.div>

        {/* ==============================================================
            CARD 3: STUDENT INSIGHTS & AI REMEDY (Bottom-left layer, floating low)
            ============================================================== */}
        <motion.div
          style={{ transform: "translateZ(80px)" }}
          className="absolute left-10 bottom-2 w-[310px] premium-glass rounded-2xl p-5 shadow-2xl border border-white/60"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-[#121214] flex items-center justify-center shrink-0">
              <Sparkles className="w-3 h-3 text-[#0052FF]" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-gray-900 block">AIOS Smart Insights</span>
              <span className="text-[8px] text-gray-500 font-semibold">Real-time learning recommendation</span>
            </div>
          </div>

          <div className="bg-[#121214] text-white rounded-xl p-3 border border-white/5">
            <span className="text-[8px] uppercase tracking-widest text-[#0052FF] font-bold block mb-1">Generated Insight</span>
            <p className="text-[10px] leading-relaxed text-gray-300 font-medium">
              "Grade 8 Algebra is lagging in <strong className="text-white">Factoring Methods</strong>. Action: Dispatch 12-question practice module targeting quadratic polynomials."
            </p>
          </div>

          <div className="flex items-center gap-3 mt-4">
            {/* Simple Radial Efficiency metric */}
            <div className="relative w-10 h-10 shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full">
                <path
                  className="text-gray-100"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <motion.path
                  className="text-[#0052FF]"
                  strokeWidth="3.5"
                  strokeDasharray="80, 100"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  initial={{ strokeDasharray: "0, 100" }}
                  animate={{ strokeDasharray: "80, 100" }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[10px] font-extrabold text-gray-900">
                80%
              </div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-900 block">Class Retention Rate</span>
              <span className="text-[9px] text-[#0052FF] font-semibold flex items-center gap-0.5">
                <CheckCircle className="w-2.5 h-2.5" /> Optimal growth path
              </span>
            </div>
          </div>
        </motion.div>

        {/* ==============================================================
            CARD 4: WEAK TOPIC DETECTION (Bottom-right, highly elevated front layer)
            ============================================================== */}
        <motion.div
          style={{ transform: "translateZ(100px)" }}
          className="absolute right-8 bottom-10 w-[270px] premium-glass rounded-2xl p-4 shadow-2xl border border-white/80"
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span className="text-[11px] font-extrabold text-gray-900 uppercase tracking-wide">Weak Topic Detections</span>
          </div>

          <div className="flex flex-col gap-2 mt-2">
            {[
              { topic: "Quadratic Equations", efficiency: 42, color: "bg-red-500" },
              { topic: "Inequalities Solver", efficiency: 58, color: "bg-amber-500" },
              { topic: "Polynomial Division", efficiency: 65, color: "bg-[#0052FF]" },
            ].map((item, idx) => (
              <div key={idx} className="bg-white/60 border border-white/80 p-2 rounded-lg flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-gray-800 block leading-none mb-1">{item.topic}</span>
                  <span className="text-[8px] text-gray-500 font-semibold leading-none">Accuracy Status</span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-black text-gray-900 block leading-none">{item.efficiency}%</span>
                  <div className="w-12 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                    <motion.div 
                      className={`h-full ${item.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.efficiency}%` }}
                      transition={{ duration: 1, delay: 0.8 }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}
