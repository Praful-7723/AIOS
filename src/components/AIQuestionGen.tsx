import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Brain, Check, Terminal, Play, ArrowRight, Award } from "lucide-react";

export default function AIQuestionGen() {
  const [generationState, setGenerationState] = useState<"idle" | "diagnosing" | "generating" | "ready" | "completed">("idle");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean | null>(null);

  // Workflow items
  const workflow = [
    { title: "Weak Topic Detected", active: generationState !== "idle" },
    { title: "AI Generates Questions", active: ["generating", "ready", "completed"].includes(generationState) },
    { title: "Student Practices", active: ["ready", "completed"].includes(generationState) },
    { title: "Performance Improves", active: generationState === "completed" },
  ];

  // Logs mimicking automated diagnostic procedures
  const diagnosticLogs = [
    "⚡ Initializing curriculum audit scanner...",
    "🔍 Reading Aarav Sharma's term exam matrix...",
    "⚠️ ALERT: Grade 8 Algebra Accuracy falls below threshold (42%)",
    "⚠️ Conceptual Gap Identified: Solving Quadratic Binomials using factorization",
    "🎯 Targeted remedial request dispatched to AIOS Model v4...",
  ];

  const generationLogs = [
    "🚀 Model requested. Fetching Math Core Objectives for Grade 8...",
    "📝 Blueprinting question parameters: Difficulty=Medium-High, Topic=Factoring",
    "✨ Question 1 Drafted: Factor x² - 5x + 6 = 0",
    "✨ Answer Array Compiled: CorrectOption=A(x-2)(x-3)",
    "✅ Validation check successful. Compilation complete.",
  ];

  const startRemediation = () => {
    setGenerationState("diagnosing");
    setTerminalLogs([]);
    setSelectedAnswer(null);
    setAnsweredCorrectly(null);
  };

  useEffect(() => {
    if (generationState === "diagnosing") {
      let index = 0;
      const interval = setInterval(() => {
        if (index < diagnosticLogs.length) {
          setTerminalLogs((prev) => [...prev, diagnosticLogs[index]]);
          index++;
        } else {
          clearInterval(interval);
          setTimeout(() => setGenerationState("generating"), 1000);
        }
      }, 800);
      return () => clearInterval(interval);
    }

    if (generationState === "generating") {
      let index = 0;
      const interval = setInterval(() => {
        if (index < generationLogs.length) {
          setTerminalLogs((prev) => [...prev, generationLogs[index]]);
          index++;
        } else {
          clearInterval(interval);
          setTimeout(() => setGenerationState("ready"), 1000);
        }
      }, 700);
      return () => clearInterval(interval);
    }
  }, [generationState]);

  const handleAnswerSubmit = (optionIdx: number) => {
    setSelectedAnswer(optionIdx);
    if (optionIdx === 0) { // First option is correct: (x - 2)(x - 3) = 0
      setAnsweredCorrectly(true);
      setGenerationState("completed");
    } else {
      setAnsweredCorrectly(false);
    }
  };

  return (
    <div className="w-full max-w-[1100px] mx-auto p-4 sm:p-6 bg-white/40 border border-white/60 rounded-3xl shadow-lg backdrop-blur-md overflow-hidden">
      
      {/* Upper header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-5 mb-6 gap-4 text-left">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#0052FF] tracking-wider">Remediation Engine</span>
          <h3 className="text-xl font-bold text-gray-900 leading-tight">AI Practice Generator</h3>
        </div>
        
        <div className="flex items-center gap-2">
          {generationState === "idle" && (
            <button 
              onClick={startRemediation}
              className="group flex items-center gap-2 bg-[#0052FF] hover:bg-[#0040D0] text-white px-5 py-2 rounded-full text-xs font-bold shadow-sm transition-all hover:scale-103"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Simulate Practice Generation</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}

          {["diagnosing", "generating"].includes(generationState) && (
            <div className="flex items-center gap-2 bg-[#0052FF]/10 border border-[#0052FF]/20 px-4 py-1.5 rounded-full text-xs font-bold text-[#0052FF]">
              <div className="w-2.5 h-2.5 bg-[#0052FF] rounded-full animate-ping shrink-0" />
              <span>AI Engine is processing...</span>
            </div>
          )}

          {generationState === "ready" && (
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full text-xs font-bold text-emerald-700">
              <Sparkles className="w-3.5 h-3.5 animate-bounce shrink-0" />
              <span>Remedial Sheet Ready</span>
            </div>
          )}

          {generationState === "completed" && (
            <button 
              onClick={startRemediation}
              className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-1.5 rounded-full text-xs font-bold transition-colors"
            >
              <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Solve Again</span>
            </button>
          )}
        </div>
      </div>

      {/* Workflow Tracker Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 relative z-10">
        {workflow.map((item, idx) => (
          <div 
            key={idx}
            className={`p-3 rounded-xl border flex items-center gap-3 transition-all duration-300 text-left ${
              item.active 
                ? "bg-[#0052FF]/5 border-[#0052FF]/30 text-gray-900" 
                : "bg-white/40 border-gray-100 text-gray-400"
            }`}
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
              item.active ? "bg-[#0052FF] text-white" : "bg-gray-150 text-gray-400"
            }`}>
              {idx + 1}
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase block tracking-wider leading-none mb-0.5">{item.title}</span>
              <span className="text-[8px] opacity-60 leading-none">Automated Step</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Terminal and Quiz Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[40%_1fr] gap-6 items-stretch">
        
        {/* Left Side: Mock AI Terminal / Generator Logging Screen */}
        <div className="bg-[#121214] text-white rounded-2xl p-5 border border-white/5 flex flex-col justify-between min-h-[340px] text-left">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#0052FF]" />
                <span className="text-[10px] font-bold tracking-widest uppercase">AIOS Compiler Console</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
            </div>

            <div className="flex flex-col gap-2 font-mono text-[10px] leading-relaxed max-h-[220px] overflow-y-auto">
              {terminalLogs.length === 0 ? (
                <div className="text-gray-500 py-4 flex flex-col items-center justify-center gap-2 text-center h-44">
                  <Brain className="w-8 h-8 opacity-25 animate-pulse text-[#0052FF]" />
                  <span>Terminal is idle.<br />Click the simulation button to launch AI generation.</span>
                </div>
              ) : (
                terminalLogs.map((log, i) => {
                  if (!log) return null;
                  return (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -5 }} 
                      animate={{ opacity: 1, x: 0 }}
                      className={
                        log.includes("⚠️") 
                          ? "text-amber-400" 
                          : log.includes("✅") || log.includes("✨") 
                          ? "text-emerald-400" 
                          : "text-gray-300"
                      }
                    >
                      {log}
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>

          <div className="border-t border-white/10 pt-3 mt-4 flex items-center justify-between text-[8px] text-gray-500 uppercase tracking-widest font-bold">
            <span>Status: {generationState}</span>
            <span>AIOS-Core v4.2.1-Prod</span>
          </div>
        </div>

        {/* Right Side: Smart Worksheet Assessment Quiz Card */}
        <div className="bg-white/70 border border-white/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[340px] text-left">
          
          <AnimatePresence mode="wait">
            
            {/* IDLE OR GENERATING PLACEHOLDER */}
            {["idle", "diagnosing", "generating"].includes(generationState) && (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center gap-3 p-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#0052FF]/10 flex items-center justify-center text-[#0052FF] animate-bounce">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-1">Waiting for diagnostic trigger</h4>
                  <p className="text-[11px] text-gray-500 max-w-sm leading-relaxed">
                    AIOS evaluates student analytics dynamically. Click "Simulate Practice Generation" to run the gap detector, generate conceptual questions, and display the worksheet card.
                  </p>
                </div>
              </motion.div>
            )}

            {/* QUIZ READY VIEW */}
            {generationState === "ready" && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] uppercase font-bold text-gray-400">Remedial Worksheet &bull; Q1 of 1</span>
                    <span className="text-[9px] bg-red-100 text-red-700 px-2 py-0.5 rounded font-black uppercase">Solving Quadratic equations</span>
                  </div>

                  <h4 className="text-[13px] font-bold text-gray-900 mb-4 leading-relaxed">
                    Aarav Sharma was detected struggling with basic factorization. Solve the generated algebraic binomial:
                    <div className="bg-gray-900 text-emerald-400 font-mono p-3 rounded-lg text-center mt-3 border border-white/10 text-sm font-bold">
                      x² - 5x + 6 = 0
                    </div>
                  </h4>

                  <div className="flex flex-col gap-2 mt-4">
                    {[
                      { idx: 0, text: "(x - 2)(x - 3) = 0", sub: "Roots are x = 2 and x = 3" },
                      { idx: 1, text: "(x + 2)(x + 3) = 0", sub: "Roots are x = -2 and x = -3" },
                      { idx: 2, text: "(x - 1)(x - 6) = 0", sub: "Roots are x = 1 and x = 6" },
                    ].map((opt) => {
                      const isSelected = selectedAnswer === opt.idx;
                      let bg = "bg-white/80 border-gray-150 hover:bg-gray-50 hover:border-gray-200";

                      if (isSelected) {
                        bg = answeredCorrectly 
                          ? "bg-emerald-50 border-emerald-400 text-emerald-800" 
                          : "bg-red-50 border-red-400 text-red-800";
                      }

                      return (
                        <button
                          key={opt.idx}
                          onClick={() => handleAnswerSubmit(opt.idx)}
                          disabled={selectedAnswer !== null}
                          className={`w-full p-3 rounded-xl border flex items-center justify-between text-left transition-all duration-300 font-bold ${bg}`}
                        >
                          <div>
                            <span className="text-xs block">{opt.text}</span>
                            <span className="text-[9px] opacity-60 block mt-0.5">{opt.sub}</span>
                          </div>
                          
                          {isSelected && (
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                              answeredCorrectly ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
                            }`}>
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submittal feedback */}
                <div className="h-6 mt-4 flex items-center justify-center">
                  {selectedAnswer !== null && (
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${
                      answeredCorrectly ? "text-emerald-600 animate-bounce" : "text-red-600"
                    }`}>
                      {answeredCorrectly 
                        ? "🎉 Correct! Aarav Sharma's proficiency factor has successfully incremented!"
                        : "❌ Incomplete. Tip: -2 * -3 = +6, and -2 + -3 = -5."
                      }
                    </span>
                  )}
                </div>
              </motion.div>
            )}

            {/* SOLVED COMPLETED VIEW */}
            {generationState === "completed" && (
              <motion.div
                key="completed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center gap-3 p-4"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg animate-bounce">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-gray-900 mb-1 uppercase tracking-wide">Remediation Growth Loop Closed</h4>
                  <p className="text-[11px] text-gray-500 max-w-sm leading-relaxed">
                    Student Aarav Sharma has solved the target practice question correctly. AIOS diagnostic charts have updated Aarav's Quadratic Equations mastery rating from <strong className="text-red-500">42%</strong> to <strong className="text-emerald-600">80%</strong>!
                  </p>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
