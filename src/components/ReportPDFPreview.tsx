import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FileText, User, Users, GraduationCap, Check } from "lucide-react";

export default function ReportPDFPreview() {
  const [activeReport, setActiveReport] = useState<"student" | "teacher" | "principal">("student");
  const [downloading, setDownloading] = useState(false);

  const triggerDownload = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2000);
  };

  return (
    <div className="w-full max-w-[1100px] mx-auto p-4 sm:p-6 bg-white/40 border border-white/60 rounded-3xl shadow-lg backdrop-blur-md">
      
      {/* Upper Navigation Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-5 mb-6 gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#0052FF] tracking-wider">Report Hub</span>
          <h3 className="text-xl font-bold text-gray-900 leading-tight">Stakeholder Report Previews</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "student", label: "Student Report Card", icon: User },
            { id: "teacher", label: "Teacher Action Report", icon: Users },
            { id: "principal", label: "Principal Strategic Brief", icon: GraduationCap },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = activeReport === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveReport(item.id as any)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                  isSelected 
                    ? "bg-[#121214] text-white shadow-sm" 
                    : "bg-white text-gray-600 hover:text-gray-900 border border-gray-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}

          {/* Download Button */}
          <button 
            onClick={triggerDownload}
            className="flex items-center gap-2 bg-[#0052FF] hover:bg-[#0040D0] text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-sm transition-colors shrink-0"
          >
            {downloading ? (
              <>
                <Check className="w-3.5 h-3.5 animate-bounce" />
                <span>Generating PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Preview Container */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-stretch">
        
        {/* A4 Paper Canvas representation */}
        <div className="bg-[#E5E7EB] p-6 rounded-2xl flex justify-center items-center overflow-x-auto min-h-[500px]">
          
          <div className="w-[520px] h-[700px] bg-white shadow-2xl p-8 rounded-lg flex flex-col justify-between relative text-left select-none border border-gray-150 shrink-0">
            
            {/* Stamp / Margins decoration */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#0052FF]/5 border-b border-l border-gray-100 rounded-bl-xl flex items-center justify-center">
              <span className="text-[8px] font-bold text-[#0052FF] rotate-12 uppercase border border-[#0052FF] px-1 rounded">AIOS CERT</span>
            </div>

            {/* Document Header */}
            <div>
              <div className="flex justify-between items-start border-b border-gray-200 pb-4 mb-4">
                <div>
                  <h4 className="text-[12px] font-black text-gray-900 tracking-tight">ACADEMIC INTELLIGENCE OPERATING SYSTEM</h4>
                  <span className="text-[8px] text-gray-400 font-bold block uppercase mt-0.5">Evaluation Year 2026-27 &bull; Confidential Report</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-black text-gray-900 block">AIOS-REP-058</span>
                  <span className="text-[7px] text-gray-400 font-bold block">Page 1 of 1</span>
                </div>
              </div>

              {/* Dynamic Content Switching depending on state */}
              <AnimatePresence mode="wait">
                
                {/* 1. STUDENT REPORT CARD PDF VIEW */}
                {activeReport === "student" && (
                  <motion.div
                    key="student"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col"
                  >
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 mb-4 flex justify-between">
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-bold">Student Name</span>
                        <strong className="text-[11px] text-gray-800">Aarav Sharma</strong>
                      </div>
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-bold">Grade</span>
                        <strong className="text-[11px] text-gray-800">Grade 8 - Division A</strong>
                      </div>
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-bold">Overall Score</span>
                        <strong className="text-[11px] text-[#0052FF] font-black">84.5%</strong>
                      </div>
                    </div>

                    <h5 className="text-[9px] font-extrabold text-gray-900 uppercase tracking-wider mb-2">Subject Mastery Breakdown</h5>
                    
                    {/* Visual bar mockups inside PDF */}
                    <div className="flex flex-col gap-2 mb-4">
                      {[
                        { title: "Mathematics", score: 92, status: "High Proficiency" },
                        { title: "Physics", score: 76, status: "Proficient" },
                        { title: "Chemistry", score: 55, status: "Needs Support" },
                      ].map((sub, i) => (
                        <div key={i} className="flex flex-col">
                          <div className="flex justify-between items-center text-[9px] text-gray-700 font-semibold mb-0.5">
                            <span>{sub.title}</span>
                            <span className="font-extrabold text-gray-900">{sub.score}% ({sub.status})</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-gray-800" style={{ width: `${sub.score}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>

                    <h5 className="text-[9px] font-extrabold text-gray-900 uppercase tracking-wider mb-2">AI-Driven Target Action Points</h5>
                    <div className="border-l-2 border-[#0052FF] pl-3 py-1 bg-[#0052FF]/5 rounded-r">
                      <p className="text-[9.5px] leading-relaxed text-gray-600 font-medium italic">
                        "Aarav shows exceptional analytical skills in mathematical theorems but has a noticeable conceptual deficit in organic compound structures. Recommend distributing 3 target practice units on Chemistry Chapter 3."
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* 2. TEACHER ACTION REPORT PDF VIEW */}
                {activeReport === "teacher" && (
                  <motion.div
                    key="teacher"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col"
                  >
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 mb-4 flex justify-between">
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-bold">Class Unit</span>
                        <strong className="text-[11px] text-gray-800">Physics - Grade 8</strong>
                      </div>
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-bold">Weak Areas Detected</span>
                        <strong className="text-[11px] text-red-600 font-bold">2 Core Topics</strong>
                      </div>
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-bold">Test Accuracy avg</span>
                        <strong className="text-[11px] text-gray-800 font-bold">68.2%</strong>
                      </div>
                    </div>

                    <h5 className="text-[9px] font-extrabold text-gray-900 uppercase tracking-wider mb-2">Syllabus Learning Gaps</h5>
                    
                    <div className="flex flex-col gap-2 mb-4">
                      <div className="p-2 border border-red-100 bg-red-50/50 rounded-lg flex items-center justify-between">
                        <div>
                          <span className="text-[9px] font-bold text-red-700 block">Current electricity (Ohm's Law)</span>
                          <span className="text-[7.5px] text-red-500 font-medium">65% of students scored below 50% accuracy</span>
                        </div>
                        <span className="text-[10px] font-black text-red-700">ALERT</span>
                      </div>
                      <div className="p-2 border border-amber-100 bg-amber-50/50 rounded-lg flex items-center justify-between">
                        <div>
                          <span className="text-[9px] font-bold text-amber-700 block">Optics (Refraction rules)</span>
                          <span className="text-[7.5px] text-amber-500 font-medium">40% of class struggle with convex lens calculations</span>
                        </div>
                        <span className="text-[10px] font-black text-amber-700">WARN</span>
                      </div>
                    </div>

                    <h5 className="text-[9px] font-extrabold text-gray-900 uppercase tracking-wider mb-1.5">Action Plan Blueprint</h5>
                    <ul className="text-[9px] leading-relaxed text-gray-600 list-disc pl-4 space-y-1 font-semibold">
                      <li>Launch Ohm's Law class-wide smart practice quiz by Friday.</li>
                      <li>Review refraction formula during the next interactive lab session.</li>
                      <li>Run a 10-minute micro-assessment on convex lens geometry.</li>
                    </ul>
                  </motion.div>
                )}

                {/* 3. PRINCIPAL STRATEGIC BRIEF PDF VIEW */}
                {activeReport === "principal" && (
                  <motion.div
                    key="principal"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col"
                  >
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 mb-4 flex justify-between">
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-bold">Institution</span>
                        <strong className="text-[11px] text-gray-800">Apex Academy Group</strong>
                      </div>
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-bold">Active Cohorts</span>
                        <strong className="text-[11px] text-gray-800">12 Class Groups</strong>
                      </div>
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-bold">Growth Velocity</span>
                        <strong className="text-[11px] text-emerald-600 font-bold">+18.4% YoY</strong>
                      </div>
                    </div>

                    <h5 className="text-[9px] font-extrabold text-gray-900 uppercase tracking-wider mb-2">School Group Performance Standings</h5>
                    
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="border border-gray-100 p-2 rounded-lg">
                        <span className="text-[8px] font-bold text-gray-400 block">HIGHEST SCORING COHORT</span>
                        <span className="text-[11px] font-extrabold text-gray-900 block mt-0.5">Grade 9 Science (88.4%)</span>
                        <span className="text-[7.5px] text-emerald-500 font-semibold mt-0.5 block">&bull; Dynamic digital assessments active</span>
                      </div>
                      <div className="border border-gray-100 p-2 rounded-lg">
                        <span className="text-[8px] font-bold text-gray-400 block">IMPROVEMENT REQUIRED</span>
                        <span className="text-[11px] font-extrabold text-gray-900 block mt-0.5">Grade 7 Chemistry (62.1%)</span>
                        <span className="text-[7.5px] text-red-500 font-semibold mt-0.5 block">&bull; Intervention worksheets dispatched</span>
                      </div>
                    </div>

                    <h5 className="text-[9px] font-extrabold text-gray-900 uppercase tracking-wider mb-1.5">Academic Strategic Insights</h5>
                    <p className="text-[9.5px] leading-relaxed text-gray-600 font-semibold">
                      Integration of AIOS automated diagnostic assessment has successfully lowered teacher preparation labor metrics by <strong className="text-[#0052FF]">80%</strong>. Student remediation cycles have decreased from 14 days down to <strong className="text-gray-900">24 hours</strong>, translating to measurable growth spikes across Grade 8.
                    </p>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Document Footer */}
            <div className="border-t border-gray-100 pt-4 mt-4 flex justify-between items-end text-gray-400">
              <div>
                <span className="text-[7px] font-bold block uppercase">Certified by AIOS Engine</span>
                <span className="text-[6.5px] font-semibold block mt-0.5">Hash Key: 0x82f42a591cd68b4ef21</span>
              </div>
              <div className="text-right">
                <span className="text-[7.5px] font-bold text-gray-600 block">Academic Director Signature</span>
                <div className="h-4 border-b border-dashed border-gray-300 w-24 ml-auto mt-1" />
              </div>
            </div>

          </div>
        </div>

        {/* Informational Context (Right Panel) */}
        <div className="flex flex-col justify-between py-2 text-left">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-gray-900 tracking-wide flex items-center gap-1.5 uppercase">
              <FileText className="w-4 h-4 text-[#0052FF]" /> Actionable Documents
            </span>

            <p className="text-[11.5px] leading-relaxed text-gray-500 font-semibold">
              Unlike static school gradebooks, AIOS generates fully dynamic report card previews. Each document acts as a trigger point for subsequent automated student growth tasks.
            </p>

            <div className="flex flex-col gap-2 bg-[#0052FF]/5 border border-[#0052FF]/15 p-4 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-[#0052FF] block mb-1">Inside This Report Preview:</span>
              {[
                "Automatic curriculum tag mappings",
                "Instant weakness diagnostics alerts",
                "Worksheet generation paths",
                "Verifiable director signatures",
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-2 text-[10.5px] font-bold text-gray-700">
                  <div className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center shadow-sm text-[#0052FF] shrink-0 border border-[#0052FF]/10">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 text-white rounded-xl p-4 mt-6 border border-white/5">
            <span className="text-[9px] uppercase tracking-widest text-[#0052FF] font-bold">Print & Dispatch Ready</span>
            <p className="text-[10px] text-gray-300 leading-relaxed font-semibold mt-1">
              Ready for school distribution. Seamlessly integrates with thermal or network printers for physical report card hand-out sessions.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
