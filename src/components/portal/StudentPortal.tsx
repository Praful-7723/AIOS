import React, { useState } from "react";
import { useDatabase } from "../../context/DatabaseContext";
import { generateComprehensiveReport } from "../../utils/pdfExport";
import { useToast } from "../../context/ToastContext";
import PortalHeader from "../ui/PortalHeader";
import type { Question, Assessment } from "../../context/DatabaseContext";
import { 
  User, 
  BookOpen, 
  FileText, 
  Sparkles, 
  Check, 
  Award, 
  Play, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Printer, 
  LogOut,
  Edit2,
  TrendingUp,
  BarChart2
} from "lucide-react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import ReportCenter from "../ui/ReportCenter";

import AIPracticeView from "./AIPracticeView";

interface StudentPortalProps {
  onLogout: () => void;
}

export default function StudentPortal({ onLogout }: StudentPortalProps) {
  const { toast } = useToast();
  const { 
    assessments, 
    questions, 
    submissions, 
    profiles, 
    submitAssessment, 
    updateProfile, 
    getStudentWeakTopics 
  } = useDatabase();

  const studentProf = profiles.student;
  const [activeMenu, setActiveMenu] = useState<"dashboard" | "assessments" | "results" | "growth" | "practice" | "reports" | "profile">("dashboard");
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  // Exam Player State
  const [activeExam, setActiveExam] = useState<Assessment | null>(null);
  const [examAnswers, setExamAnswers] = useState<Record<string, string>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examResult, setExamResult] = useState<any>(null);

  // AI Practice State
  const [selectedPracticeTopic, setSelectedPracticeTopic] = useState("Algebra");
  const [practiceQuestions, setPracticeQuestions] = useState<Question[]>([]);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, string>>({});
  const [practiceChecked, setPracticeChecked] = useState(false);

  // Profile Edit State
  const [editMode, setEditMode] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: studentProf?.name || "",
    classSection: studentProf?.classSection || "",
    rollNumber: studentProf?.rollNumber || ""
  });

  // Weak/Medium/Strong analytics
  const weakTopics = getStudentWeakTopics("student-1");

  // Completed assessments for Aarav
  const aaravSubmissions = submissions.filter((s) => s.studentId === "student-1");
  const completedAssessmentIds = aaravSubmissions.map((s) => s.assessmentId);
  const activeAssessments = assessments.filter(
    (a) => a.status === "Published" && !completedAssessmentIds.includes(a.id)
  );

  // Triggering Exam
  const startExam = (test: Assessment) => {
    setActiveExam(test);
    setExamAnswers({});
    setExamSubmitted(false);
    setExamResult(null);
  };

  const handleSelectOption = (qId: string, value: string) => {
    setExamAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const handleSaveExamAnswers = () => {
    // Simulated temporary notification
    toast("Draft answers saved successfully in-memory.", "success");
  };

  const handleSubmitExam = () => {
    if (!activeExam) return;
    const submission = submitAssessment("student-1", activeExam.id, examAnswers);
    setExamResult(submission);
    setExamSubmitted(true);
  };

  // Dynamic AI Practice Generator
  const generatePracticeWorksheet = () => {
    // Filter standard questions for topic
    const matches = questions.filter(
      (q) => q.topic.toLowerCase() === selectedPracticeTopic.toLowerCase()
    );
    
    // Pick at most 3 questions
    setPracticeQuestions(matches.slice(0, 3));
    setPracticeAnswers({});
    setPracticeChecked(false);
  };

  const handleSelectPracticeOption = (qId: string, value: string) => {
    setPracticeAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const checkPracticeAnswers = () => {
    setPracticeChecked(true);
  };

  // Profile Form submit
  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile("student", profileForm);
    setEditMode(false);
  };

  // Print logic using unified utility
  const triggerPDFExport = (title: string) => {
    generateComprehensiveReport(title, assessments, submissions, {
      userRole: "student",
      targetUserId: "student-1"
    });
  };

  return (
    <div className="w-full min-h-screen bg-[#F7F7F7] flex text-left font-sans">
      
      {/* ────────────────────────────────────────────────────────
          SIDEBAR NAVIGATION
          ──────────────────────────────────────────────────────── */}
      <aside className="w-64 bg-[#121214] text-white flex flex-col justify-between p-6 shrink-0 relative">
        <div className="flex flex-col gap-8">
          
          {/* Logo & Role Identification */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#0052FF] animate-pulse" />
              </div>
              <span className="text-sm font-black tracking-widest uppercase">AIOS Portal</span>
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black text-gray-500 bg-white/5 border border-white/10 rounded px-2.5 py-1 text-center">
              Student Workspace
            </span>
          </div>

          {/* Menu Items */}
          <nav className="flex flex-col gap-1">
            {[
              { id: "dashboard", label: "Dashboard", icon: BookOpen },
              { id: "assessments", label: "My Assessments", icon: FileText },
              { id: "results", label: "My Results", icon: Award },
              { id: "growth", label: "Growth Journey", icon: TrendingUp },
              { id: "reports", label: "Strategic Reports", icon: BarChart2 },
              { id: "practice", label: "AI Practice", icon: Sparkles },
              { id: "profile", label: "Profile", icon: User },
            ].map((menu) => {
              const Icon = menu.icon;
              const isActive = activeMenu === menu.id && !activeExam;
              return (
                <button
                  key={menu.id}
                  onClick={() => {
                    setActiveExam(null);
                    setActiveMenu(menu.id as any);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? "bg-[#0052FF] text-white shadow-md shadow-[#0052FF]/10 scale-102" 
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{menu.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User profile block & logout */}
        <div className="flex flex-col gap-3 border-t border-white/5 pt-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#0052FF]/10 border border-[#0052FF]/30 rounded-full flex items-center justify-center text-xs font-black text-[#0052FF]">
              AS
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white block">{studentProf?.name}</span>
              <span className="text-[8px] text-gray-500 block">Grade 8A &bull; Active</span>
            </div>
          </div>

          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-red-500/10 text-gray-400 hover:text-red-400 py-2.5 rounded-xl text-[10.5px] font-bold border border-white/5 hover:border-red-500/20 transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ────────────────────────────────────────────────────────
          MAIN WORKSPACE CONTENT PANE
          ──────────────────────────────────────────────────────── */}
      <main className="flex-1 p-8 overflow-y-auto max-w-[1180px]">
        
        {/* Exam player takes full main layout if active */}
        {activeExam ? (
          <div className="bg-white rounded-3xl p-8 border border-gray-150 shadow-sm">
            
            {/* Header bar */}
            <div className="flex justify-between items-center border-b border-gray-100 pb-5 mb-6">
              <div>
                <span className="text-[10px] uppercase font-black text-gray-400 tracking-wider">Evaluation Session</span>
                <h2 className="text-xl font-bold text-gray-900 leading-tight uppercase tracking-wide">{activeExam.title}</h2>
              </div>
              <div className="flex items-center gap-2 bg-amber-50 text-amber-700 border border-amber-200 px-3.5 py-1.5 rounded-full text-xs font-bold">
                <Clock className="w-3.5 h-3.5 animate-spin" />
                <span>Standard Examination active</span>
              </div>
            </div>

            {examSubmitted ? (
              // RESULT SUCCESS VIEW
              <div className="flex flex-col items-center justify-center text-center py-10 gap-4">
                <div className="w-16 h-16 bg-emerald-500 rounded-full text-white flex items-center justify-center shadow-lg animate-bounce">
                  <Check className="w-8 h-8 stroke-[3.5]" />
                </div>
                
                <h3 className="text-lg font-black text-gray-900 uppercase">Assessment Submitted & Evaluated</h3>
                <p className="text-xs text-gray-500 max-w-sm leading-relaxed font-semibold">
                  Excellent! Your exam was graded instantly by the AIOS Core evaluation engine. Your performance data has been synched.
                </p>

                <div className="bg-gray-55 border border-gray-150 p-6 rounded-2xl grid grid-cols-2 gap-8 w-full max-w-sm mt-4">
                  <div className="text-center">
                    <span className="text-[9px] uppercase font-bold text-gray-400">Score Obtained</span>
                    <strong className="text-2xl font-black text-[#0052FF] block mt-1">{examResult?.score}%</strong>
                  </div>
                  <div className="text-center">
                    <span className="text-[9px] uppercase font-bold text-gray-400">Marks</span>
                    <strong className="text-2xl font-black text-gray-900 block mt-1">{examResult?.marksObtained} / {examResult?.totalMarks}</strong>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button 
                    onClick={() => {
                      setActiveExam(null);
                      setActiveMenu("results");
                    }}
                    className="bg-[#121214] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all hover:scale-102 cursor-pointer"
                  >
                    View detailed results
                  </button>
                  <button 
                    onClick={() => setActiveExam(null)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Return to assessments
                  </button>
                </div>
              </div>
            ) : (
              // EXAM PLAY LIST
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-6">
                  {activeExam.questionIds.map((qId, idx) => {
                    const q = questions.find((item) => item.id === qId);
                    if (!q) return null;

                    return (
                      <div key={q.id} className="border border-gray-150 p-5 rounded-2xl bg-gray-50/50">
                        <div className="flex justify-between items-start gap-4 border-b border-gray-100 pb-3 mb-4">
                          <span className="text-xs font-black text-[#0052FF] uppercase">Question 0{idx + 1}</span>
                          <span className="text-[9px] bg-white border border-gray-200 px-2 py-0.5 rounded uppercase font-bold text-gray-500">
                            {q.marks} Marks &bull; {q.difficulty}
                          </span>
                        </div>
                        
                        <h4 className="text-xs sm:text-sm font-bold text-gray-900 leading-relaxed mb-4">{q.questionText}</h4>

                        {/* MCQ options selection */}
                        {q.type === "mcq" && q.options && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt) => {
                              const isChecked = examAnswers[q.id] === opt;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => handleSelectOption(q.id, opt)}
                                  className={`p-3 rounded-xl border text-left text-xs transition-all font-semibold flex items-center justify-between cursor-pointer ${
                                    isChecked 
                                      ? "bg-[#0052FF]/5 border-[#0052FF] text-[#0052FF]" 
                                      : "bg-white border-gray-150 hover:bg-gray-55"
                                  }`}
                                >
                                  <span>{opt}</span>
                                  {isChecked && <Check className="w-3.5 h-3.5 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* True / False Option */}
                        {q.type === "boolean" && (
                          <div className="flex gap-4">
                            {["True", "False"].map((opt) => {
                              const isChecked = examAnswers[q.id] === opt;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => handleSelectOption(q.id, opt)}
                                  className={`px-6 py-3 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                                    isChecked 
                                      ? "bg-[#0052FF]/5 border-[#0052FF] text-[#0052FF]" 
                                      : "bg-white border-gray-150 hover:bg-gray-55"
                                  }`}
                                >
                                  <span>{opt}</span>
                                  {isChecked && <Check className="w-3.5 h-3.5 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Fill in the blanks Option */}
                        {q.type === "fill" && (
                          <input 
                            type="text"
                            required
                            value={examAnswers[q.id] || ""}
                            onChange={(e) => handleSelectOption(q.id, e.target.value)}
                            placeholder="Type your precise answer here..."
                            className="w-full sm:max-w-md p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Submittal actions footer */}
                <div className="flex justify-between items-center border-t border-gray-100 pt-5">
                  <button 
                    onClick={() => setActiveExam(null)}
                    className="text-xs font-bold text-gray-500 hover:text-gray-900 border border-gray-200 bg-white rounded-xl px-5 py-2.5 cursor-pointer"
                  >
                    Cancel & Return
                  </button>
                  
                  <div className="flex gap-3">
                    <button 
                      onClick={handleSaveExamAnswers}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer"
                    >
                      Save Draft
                    </button>
                    <button 
                      onClick={handleSubmitExam}
                      className="bg-[#0052FF] hover:bg-[#0040D0] text-white rounded-xl px-6 py-2.5 text-xs font-black uppercase tracking-wider shadow-md shadow-[#0052FF]/10 cursor-pointer"
                    >
                      Submit Assessment
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          
          // STANDARD SECTION VIEWS
          <div>
            
            {/* 1. STUDENT DASHBOARD MENU VIEW */}
            {activeMenu === "dashboard" && (
              <div className="flex flex-col gap-8">
                
                {/* Dashboard top header */}
                <PortalHeader 
                  title="Student OS Hub" 
                  subtitle={`Welcome back, ${studentProf?.name} • Apex Academy Group`}
                />

                {/* Overview Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {[
                    { lbl: "Upcoming Assessments", val: activeAssessments.length, detail: "Awaiting execution", color: "text-[#0052FF]" },
                    { lbl: "Completed Assessments", val: aaravSubmissions.length, detail: "Grades synchronized", color: "text-gray-900" },
                    { lbl: "Average Score Rating", val: studentProf?.overallRating || "0%", detail: "All evaluations", color: "text-emerald-600" },
                    { lbl: "Syllabus Mastery Index", val: `${studentProf?.topicMastery || 0}%`, detail: "Dynamic tag maps", color: "text-[#0052FF]" }
                  ].map((card, idx) => (
                    <div key={idx} className="bg-white border border-gray-150 p-5 rounded-2xl shadow-sm">
                      <span className="text-[9px] uppercase font-bold text-gray-400 block tracking-wider leading-none mb-2">{card.lbl}</span>
                      <strong className={`text-2xl font-black block leading-tight ${card.color}`}>{card.val}</strong>
                      <span className="text-[8.5px] text-gray-400 font-semibold block mt-1">{card.detail}</span>
                    </div>
                  ))}
                </div>

                {/* AI Recommendation Engine Cards */}
                <div className="bg-gradient-to-r from-[#0052FF]/5 to-purple-500/5 border border-[#0052FF]/10 p-6 rounded-3xl flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#0052FF]" />
                    <h3 className="text-sm font-black uppercase tracking-widest text-[#0052FF]">AI Learning Recommendations</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#0052FF]/10 flex flex-col gap-3">
                      <span className="text-[10px] uppercase font-black tracking-widest text-emerald-600 bg-emerald-50 self-start px-2 py-0.5 rounded">Revision Suggested</span>
                      <p className="text-xs font-bold text-gray-900 leading-relaxed">Review "Optics" before the upcoming mid-term. You scored 65% in the last practice.</p>
                      <button className="text-[10px] uppercase font-bold text-[#0052FF] self-start hover:underline">Start Revision Session →</button>
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#0052FF]/10 flex flex-col gap-3">
                      <span className="text-[10px] uppercase font-black tracking-widest text-amber-600 bg-amber-50 self-start px-2 py-0.5 rounded">Practice Recommended</span>
                      <p className="text-xs font-bold text-gray-900 leading-relaxed">Algebra quadratic equations show a 12% accuracy drop. A 10-question practice set is ready.</p>
                      <button onClick={() => setActiveMenu("practice")} className="text-[10px] uppercase font-bold text-[#0052FF] self-start hover:underline">Generate Practice Set →</button>
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#0052FF]/10 flex flex-col gap-3">
                      <span className="text-[10px] uppercase font-black tracking-widest text-purple-600 bg-purple-50 self-start px-2 py-0.5 rounded">Learning Focus</span>
                      <p className="text-xs font-bold text-gray-900 leading-relaxed">Your Geometry mastery is high. Try tackling "Advanced Coordinate Geometry" to stay ahead.</p>
                      <button className="text-[10px] uppercase font-bold text-[#0052FF] self-start hover:underline">View Advanced Topics →</button>
                    </div>
                  </div>
                </div>

                {/* Analytics visual panels & Weak Areas */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                  
                  {/* Performance Summary Line Charts */}
                  <div className="bg-white border border-gray-150 p-5 rounded-3xl shadow-sm flex flex-col justify-between h-[380px]">
                    <div>
                      <h4 className="text-xs font-black uppercase text-gray-400 mb-1">Academic Performance Trend</h4>
                      <p className="text-[10px] text-gray-500 font-semibold">Longitudinal term score logs</p>
                    </div>

                    <div className="h-56 w-full relative mt-4 flex items-end">
                      {/* SVG Line Chart Graph */}
                      <svg viewBox="0 0 100 45" className="w-full h-full overflow-visible">
                        <line x1="0" y1="10" x2="100" y2="10" stroke="#F1F5F9" strokeWidth="0.5" />
                        <line x1="0" y1="20" x2="100" y2="20" stroke="#F1F5F9" strokeWidth="0.5" />
                        <line x1="0" y1="35" x2="100" y2="35" stroke="#F1F5F9" strokeWidth="0.5" />
                        
                        {/* Dynamic Path compilation */}
                        <path 
                          d="M 10,38 L 45,22 L 85,8" 
                          fill="none" 
                          stroke="#0052FF" 
                          strokeWidth="2" 
                          strokeLinecap="round"
                        />
                        
                        <circle cx="10" cy="38" r="2.5" fill="#0052FF" stroke="#FFFFFF" strokeWidth="1" />
                        <circle cx="45" cy="22" r="2.5" fill="#0052FF" stroke="#FFFFFF" strokeWidth="1" />
                        <circle cx="85" cy="8" r="2.5" fill="#0052FF" stroke="#FFFFFF" strokeWidth="1" />

                        {/* Labels inside charts */}
                        <text x="10" y="44" fontSize="3" fontWeight="bold" textAnchor="middle" fill="#9CA3AF">Quiz 1</text>
                        <text x="45" y="44" fontSize="3" fontWeight="bold" textAnchor="middle" fill="#9CA3AF">Mid-Term</text>
                        <text x="85" y="44" fontSize="3" fontWeight="bold" textAnchor="middle" fill="#9CA3AF">Term Final</text>
                      </svg>
                    </div>

                    <span className="text-[8.5px] text-gray-400 font-semibold text-center italic mt-2">
                      Growth curve mapped to instant MCQ & CSV submissions.
                    </span>
                  </div>

                  {/* Weak Topics Panel */}
                  <div className="bg-white border border-gray-150 p-5 rounded-3xl shadow-sm flex flex-col justify-between min-h-[380px]">
                    <div>
                      <h4 className="text-xs font-black uppercase text-gray-400 mb-1">Curriculum Topic Competency</h4>
                      <p className="text-[10px] text-gray-500 font-semibold">Dynamically parsed from assessments</p>
                    </div>

                    <div className="flex flex-col gap-4 mt-6">
                      
                      {/* Strong Topics */}
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[8px] uppercase tracking-wider font-extrabold text-emerald-600 block">Strong (≥ 75%)</span>
                        <div className="flex flex-wrap gap-1.5">
                          {weakTopics.strong.map((t) => (
                            <span key={t} className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1 rounded-xl text-[10px] font-black uppercase">{t}</span>
                          ))}
                        </div>
                      </div>

                      {/* Moderate Topics */}
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[8px] uppercase tracking-wider font-extrabold text-amber-600 block">Moderate (50% - 74%)</span>
                        <div className="flex flex-wrap gap-1.5">
                          {weakTopics.moderate.map((t) => (
                            <span key={t} className="bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1 rounded-xl text-[10px] font-black uppercase">{t}</span>
                          ))}
                        </div>
                      </div>

                      {/* Weak Topics */}
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[8px] uppercase tracking-wider font-extrabold text-red-600 block">Weak (Below 50%)</span>
                        <div className="flex flex-wrap gap-1.5">
                          {weakTopics.weak.map((t) => (
                            <span key={t} className="bg-red-50 border border-red-200 text-red-700 px-3 py-1 rounded-xl text-[10px] font-black uppercase">{t}</span>
                          ))}
                        </div>
                      </div>

                    </div>

                    <button 
                      onClick={() => setActiveMenu("practice")}
                      className="w-full bg-[#0052FF] hover:bg-[#0040D0] text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 mt-6 text-xs transition-colors shadow-sm cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Configure AI Practice</span>
                    </button>
                  </div>

                  {/* Predictive Trajectory Panel */}
                  <div className="bg-white border border-gray-150 p-5 rounded-3xl shadow-sm flex flex-col justify-between min-h-[380px]">
                    <div>
                      <h4 className="text-xs font-black uppercase text-gray-400 mb-1">Predictive Trajectory</h4>
                      <p className="text-[10px] text-gray-500 font-semibold">AI forecasted growth engine</p>
                    </div>

                    <div className="flex flex-col gap-5 mt-6">
                      <div className="bg-[#0052FF]/5 border border-[#0052FF]/20 p-4 rounded-2xl flex flex-col gap-2">
                        <span className="text-[9px] uppercase font-black text-[#0052FF]">End of Term Projection</span>
                        <div className="flex items-end gap-2">
                          <strong className="text-3xl font-black text-gray-900 leading-none block">88.5%</strong>
                          <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1 mb-1"><TrendingUp className="w-3 h-3" /> +4.0%</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-3 mt-1">
                        <span className="text-[10px] uppercase font-black text-gray-900 block border-b border-gray-100 pb-2">Standardized Readiness</span>
                        
                        <div className="flex flex-col gap-1.5">
                          <div className="flex justify-between items-center text-[9px] font-black uppercase text-gray-500">
                            <span>JEE Main</span>
                            <span className="text-[#0052FF]">82% Match</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div className="bg-[#0052FF] h-2 rounded-full" style={{ width: "82%" }}></div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 mt-1.5">
                          <div className="flex justify-between items-center text-[9px] font-black uppercase text-gray-500">
                            <span>NEET Standard</span>
                            <span className="text-amber-500">64% Match</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "64%" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-150 mt-5">
                      <p className="text-[10.5px] text-gray-600 font-bold leading-relaxed italic">
                        "Your trajectory is high. However, to maintain JEE readiness, focus on current Algebra gaps via AI Practice."
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* 2. PRACTICE VIEW */}
            {activeMenu === "practice" && (
              <AIPracticeView />
            )}

            {/* 3. MY ASSESSMENTS VIEW */}
            {activeMenu === "assessments" && (
              <div className="flex flex-col gap-6">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 leading-tight uppercase tracking-wide">My Assigned Assessments</h1>
                  <p className="text-xs text-gray-400 font-semibold mt-1">Syllabus mid-terms, practices, and class quizzes</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {activeAssessments.length === 0 ? (
                    <div className="bg-white border border-gray-150 rounded-3xl p-10 text-center col-span-2 flex flex-col items-center justify-center gap-2">
                      <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                      <strong className="text-sm font-bold text-gray-900 uppercase">You're All Caught Up!</strong>
                      <span className="text-xs text-gray-500 font-medium">No pending assessments currently assigned to your student profile.</span>
                    </div>
                  ) : (
                    activeAssessments.map((test) => (
                      <div key={test.id} className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm flex flex-col justify-between h-48">
                        <div>
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-[8.5px] uppercase font-black tracking-widest text-[#0052FF] bg-[#0052FF]/5 border border-[#0052FF]/10 px-2.5 py-0.5 rounded">
                              {test.subject} &bull; {test.topic}
                            </span>
                            <span className="text-[8.5px] text-amber-600 font-extrabold uppercase bg-amber-50 px-2 py-0.5 rounded">Pending Execution</span>
                          </div>
                          
                          <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-1 leading-snug">{test.title}</h4>
                          <span className="text-[9.5px] text-gray-500 font-bold block">Objective Questions: {test.questionIds.length} &bull; Total Marks: {test.totalMarks}</span>
                        </div>

                        <button
                          onClick={() => startExam(test)}
                          className="w-full flex items-center justify-center gap-2 bg-[#121214] hover:bg-gray-800 text-white py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Start Assessment</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* 3. MY RESULTS VIEW */}
            {activeMenu === "results" && (
              <div className="flex flex-col gap-6">
                
                {/* Result header */}
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-2xl font-black text-gray-900 leading-tight uppercase tracking-wide">My Academic Result Sheets</h1>
                    <p className="text-xs text-gray-400 font-semibold mt-1">Export, preview, or review historical evaluations</p>
                  </div>
                  
                  <button 
                    onClick={() => triggerPDFExport("AIOS Student Progress Report")}
                    className="flex items-center gap-2 bg-[#0052FF] hover:bg-[#0040D0] text-white px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-sm cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print All Reports</span>
                  </button>
                </div>

                {/* Printable container hidden element mapped in DOM */}
                <div id="pdf-student-report" className="bg-white border border-gray-150 p-6 sm:p-8 rounded-3xl shadow-sm">
                  
                  <div className="border-b border-gray-100 pb-5 mb-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                      <span className="text-[9px] font-black tracking-widest text-[#0052FF] uppercase block">CONFIDENTIAL SHEET</span>
                      <h3 className="text-base font-black uppercase text-gray-900">Longitudinal Student Diagnostic</h3>
                      <span className="text-[10px] text-gray-550 block font-semibold">Student: {studentProf?.name} &bull; Roll Number: {studentProf?.rollNumber}</span>
                    </div>
                    
                    <div className="text-left sm:text-right shrink-0">
                      <span className="text-[9px] uppercase font-bold text-gray-400 block">Overall Mastery Index</span>
                      <strong className="text-2xl font-black text-[#0052FF] block leading-none mt-1">{studentProf?.overallRating}</strong>
                    </div>
                  </div>

                  {/* Summary grid */}
                  <div className="stats-grid mb-6 grid grid-cols-3 gap-4">
                    <div className="border border-gray-100 p-3.5 rounded-2xl bg-gray-50/50">
                      <span className="text-[8.5px] uppercase font-bold text-gray-500 block">Class Division</span>
                      <strong className="text-sm font-black text-gray-900 block mt-1">{studentProf?.classSection}</strong>
                    </div>
                    <div className="border border-gray-100 p-3.5 rounded-2xl bg-gray-50/50">
                      <span className="text-[8.5px] uppercase font-bold text-gray-500 block">Exams Completed</span>
                      <strong className="text-sm font-black text-gray-900 block mt-1">{aaravSubmissions.length} Tests</strong>
                    </div>
                    <div className="border border-gray-100 p-3.5 rounded-2xl bg-gray-50/50">
                      <span className="text-[8.5px] uppercase font-bold text-gray-500 block">Weak Algebra Topics</span>
                      <strong className="text-sm font-black text-red-600 block mt-1">{weakTopics.weak.join(", ")}</strong>
                    </div>
                  </div>

                  {/* Results Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Assessment Title</th>
                          <th>Topic</th>
                          <th>Marks Obtained</th>
                          <th>Percentage Accuracy</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {aaravSubmissions.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="text-center text-gray-500 py-6 font-semibold">
                              No completed results available.
                            </td>
                          </tr>
                        ) : (
                          aaravSubmissions.map((sub) => (
                            <tr key={sub.id}>
                              <td>{sub.dateSubmitted}</td>
                              <td className="font-extrabold uppercase text-gray-900">{sub.assessmentTitle}</td>
                              <td>{assessments.find((a) => a.id === sub.assessmentId)?.topic || "General"}</td>
                              <td>{sub.marksObtained} / {sub.totalMarks}</td>
                              <td className="font-black text-[#0052FF]">{sub.score}%</td>
                              <td>
                                <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-black text-[9px] uppercase">
                                  Evaluated
                                </span>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="border-t border-gray-100 pt-5 mt-8">
                    <span className="text-[9px] font-black uppercase text-[#0052FF] tracking-widest block mb-1">AI Recommendation Insight</span>
                    <p className="text-[11px] leading-relaxed text-gray-600 font-semibold italic">
                      "Student Aarav shows a robust capability curve in Chemistry atomic configurations (100% accuracy) and Geometry properties. However, a significant polynomial conceptual deficit is diagnosed. We highly recommend generating immediate remedial algebra worksheets using the AI Practice Module."
                    </p>
                  </div>

                </div>
              </div>
            )}

            {/* 4. AI PRACTICE VIEW */}
            {activeMenu === "practice" && (
              <div className="flex flex-col gap-6">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 leading-tight uppercase tracking-wide">AI Practice Worksheet Generator</h1>
                  <p className="text-xs text-gray-400 font-semibold mt-1">Select a topic to generate standard objective recovery questions</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
                  
                  {/* Selector panel */}
                  <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm flex flex-col gap-5 text-left">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Select Remedial Topic</label>
                      <select 
                        value={selectedPracticeTopic}
                        onChange={(e) => setSelectedPracticeTopic(e.target.value)}
                        className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50 uppercase"
                      >
                        <option value="Algebra">Algebra (Weak Topic)</option>
                        <option value="Mensuration">Mensuration (Moderate Topic)</option>
                        <option value="Geometry">Geometry (Strong Topic)</option>
                        <option value="Optics">Optics</option>
                        <option value="Atomic Structure">Atomic Structure</option>
                      </select>
                    </div>

                    <button
                      onClick={generatePracticeWorksheet}
                      className="w-full bg-[#0052FF] hover:bg-[#0040D0] text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 text-xs transition-colors shadow-sm cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>Compile Practice Tasks</span>
                    </button>
                  </div>

                  {/* Practice sheet player */}
                  <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm min-h-[300px]">
                    {practiceQuestions.length === 0 ? (
                      <div className="flex flex-col items-center justify-center text-center py-12 gap-3 h-56">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                          <HelpCircle className="w-6 h-6" />
                        </div>
                        <div>
                          <strong className="text-xs uppercase block text-gray-900">Practice Sheet is Idle</strong>
                          <p className="text-[10.5px] text-gray-500 max-w-sm leading-relaxed font-semibold mt-1">
                            Choose a curriculum area on the left and click Compile. AIOS will isolate questions from the bank matching standard indicators.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-6">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                          <span className="text-[9.5px] uppercase font-black tracking-widest text-[#0052FF]">Generated AI Practice &bull; {selectedPracticeTopic}</span>
                          <span className="text-[8.5px] uppercase font-bold bg-[#0052FF]/10 text-[#0052FF] px-2.5 py-0.5 rounded">Adaptive Grading Active</span>
                        </div>

                        <div className="flex flex-col gap-6 text-left">
                          {practiceQuestions.map((q, idx) => (
                            <div key={q.id} className="border border-gray-100 p-4 rounded-2xl bg-gray-50/50">
                              <span className="text-[9px] font-black text-gray-400 uppercase mb-2 block">Item 0{idx + 1}</span>
                              <h4 className="text-xs font-bold text-gray-900 mb-3">{q.questionText}</h4>

                              {/* Answers */}
                              {q.type === "mcq" && q.options && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                                  {q.options.map((opt) => {
                                    const isChecked = practiceAnswers[q.id] === opt;
                                    const showCorrect = practiceChecked && q.correctAnswer === opt;
                                    const showWrong = practiceChecked && isChecked && q.correctAnswer !== opt;

                                    let btnStyle = "bg-white border-gray-150 hover:bg-gray-100";
                                    if (isChecked && !practiceChecked) btnStyle = "bg-[#0052FF]/5 border-[#0052FF] text-[#0052FF]";
                                    if (showCorrect) btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-800";
                                    if (showWrong) btnStyle = "bg-red-50 border-red-400 text-red-800";

                                    return (
                                      <button
                                        key={opt}
                                        onClick={() => !practiceChecked && handleSelectPracticeOption(q.id, opt)}
                                        className={`p-2.5 rounded-xl border text-left text-xs transition-all font-semibold flex items-center justify-between cursor-pointer ${btnStyle}`}
                                      >
                                        <span>{opt}</span>
                                        {showCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                                        {showWrong && <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />}
                                      </button>
                                    );
                                  })}
                                </div>
                              )}

                              {q.type === "fill" && (
                                <div className="flex flex-col gap-2 mt-2">
                                  <input 
                                    type="text"
                                    disabled={practiceChecked}
                                    value={practiceAnswers[q.id] || ""}
                                    onChange={(e) => handleSelectPracticeOption(q.id, e.target.value)}
                                    placeholder="Type answer..."
                                    className="w-full sm:max-w-xs p-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]"
                                  />
                                  {practiceChecked && (
                                    <span className="text-[10px] font-bold block mt-1">
                                      {practiceAnswers[q.id]?.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase() ? (
                                        <span className="text-emerald-600 flex items-center gap-1">🟢 Correct! Answer: {q.correctAnswer}</span>
                                      ) : (
                                        <span className="text-red-600 flex items-center gap-1">🔴 Incorrect. Correct Answer: {q.correctAnswer}</span>
                                      )}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Check button */}
                        <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                          <button 
                            onClick={() => setPracticeQuestions([])}
                            className="text-xs font-bold text-gray-500 hover:text-gray-900 border border-gray-200 bg-white rounded-xl px-4 py-2 cursor-pointer"
                          >
                            Reset
                          </button>
                          {!practiceChecked ? (
                            <button
                              onClick={checkPracticeAnswers}
                              className="bg-[#121214] hover:bg-gray-800 text-white rounded-xl px-5 py-2 text-xs font-black uppercase tracking-wider cursor-pointer"
                            >
                              Grade practice items
                            </button>
                          ) : (
                            <button
                              onClick={generatePracticeWorksheet}
                              className="bg-[#0052FF] hover:bg-[#0040D0] text-white rounded-xl px-5 py-2 text-xs font-black uppercase tracking-wider cursor-pointer"
                            >
                              Generate fresh sheet
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            )}

            {/* 5. REPORTS */}
            {activeMenu === "reports" && !selectedReport && (
              <ReportCenter 
                role="student"
                title="Student Intelligence Center"
                subtitle="View and download your official academic performance briefs"
                reports={assessments.filter(a => a.status !== "Draft").map((a) => ({
                  id: a.id,
                  name: a.title,
                  date: new Date(a.dateAssigned).toLocaleDateString(),
                  author: "System Engine",
                  type: "academic" as const,
                  status: "ready" as const
                }))}
                onPreview={(id) => setSelectedReport(id)}
                onDownload={(_id) => triggerPDFExport("Student Evaluation Report")}
              />
            )}

            {activeMenu === "reports" && selectedReport && (
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between mb-2">
                  <button onClick={() => setSelectedReport(null)} className="text-gray-500 hover:text-gray-900 text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors">
                    &larr; Back to Report Center
                  </button>
                  <button onClick={() => triggerPDFExport("Student Evaluation Report")} className="bg-[#0052FF] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#0040D0] transition-colors cursor-pointer flex items-center gap-2 shadow-sm">
                    <Printer className="w-3.5 h-3.5" />
                    Export PDF
                  </button>
                </div>
                
                <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-sm">
                  <div className="border-b-2 border-[#0052FF] pb-4 mb-8 flex justify-between items-end">
                    <div>
                      <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Academic Intelligence Report</h1>
                      <p className="text-xs font-bold text-gray-400 mt-1 uppercase">Performance & Growth Analysis</p>
                    </div>
                    <div className="text-right">
                      <div className="bg-[#0052FF]/10 text-[#0052FF] px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider mb-1 inline-block">Student Profile</div>
                      <div className="text-sm font-black text-gray-900">{studentProf?.name} ({studentProf?.rollNumber})</div>
                      <div className="text-[10px] font-bold text-gray-500">{studentProf?.classSection}</div>
                    </div>
                  </div>

                  {/* KPI GRID */}
                  <div className="grid grid-cols-4 gap-4 mb-8">
                    {[
                      { label: "Overall Score", value: "84%", color: "text-emerald-500" },
                      { label: "Mastery Rate", value: "78%", color: "text-gray-900" },
                      { label: "Assessments", value: "12", color: "text-gray-900" },
                      { label: "Growth", value: "+4.2%", color: "text-emerald-500" }
                    ].map((k, i) => (
                      <div key={i} className="bg-gray-50 border border-gray-100 p-4 rounded-xl">
                        <div className="text-[9px] uppercase font-black text-gray-400 tracking-wider mb-1">{k.label}</div>
                        <div className={`text-2xl font-black ${k.color}`}>{k.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-8">
                    <div className="col-span-2 flex flex-col gap-8">
                      {/* Subject Bars */}
                      <div>
                        <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#0052FF] rounded-sm"></div>Subject Performance</h3>
                        <div className="flex flex-col gap-4">
                          {[
                            { s: "Mathematics", v: 85 },
                            { s: "Science", v: 92 },
                            { s: "English", v: 78 },
                            { s: "Social Science", v: 65 }
                          ].map((sub, i) => (
                            <div key={i} className="flex items-center gap-4">
                              <div className="w-24 text-[10px] font-bold text-gray-700 uppercase">{sub.s}</div>
                              <div className="flex-1 bg-gray-100 h-2.5 rounded-full overflow-hidden">
                                <div className={`h-full rounded-full ${sub.v > 80 ? 'bg-emerald-500' : sub.v > 70 ? 'bg-[#0052FF]' : 'bg-amber-500'}`} style={{ width: `${sub.v}%` }}></div>
                              </div>
                              <div className="w-8 text-right text-[10px] font-black">{sub.v}%</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Trend Graph */}
                      <div>
                        <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#0052FF] rounded-sm"></div>Assessment History</h3>
                        <div className="h-48 w-full border border-gray-100 rounded-xl p-4 bg-gray-50/50">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={[ {name:'W1', score:65}, {name:'W2', score:68}, {name:'W3', score:75}, {name:'W4', score:72}, {name:'W5', score:80}, {name:'W6', score:84} ]}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9CA3AF', fontWeight: 700}} dy={10} />
                              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9CA3AF', fontWeight: 700}} dx={-10} domain={[40, 100]} />
                              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                              <Line type="monotone" dataKey="score" stroke="#10B981" strokeWidth={3} dot={{r: 4, strokeWidth: 2, fill: '#fff'}} activeDot={{r: 6}} />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-8">
                      {/* Radar */}
                      <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl">
                        <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-wider mb-2 text-center">Topic Mastery</h3>
                        <div className="h-48 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[
                              { topic: 'Math', A: 85, fullMark: 100 },
                              { topic: 'Physics', A: 70, fullMark: 100 },
                              { topic: 'Chem', A: 75, fullMark: 100 },
                              { topic: 'Bio', A: 95, fullMark: 100 },
                              { topic: 'Lit', A: 88, fullMark: 100 }
                            ]}>
                              <PolarGrid stroke="#E5E7EB" />
                              <PolarAngleAxis dataKey="topic" tick={{fill: '#6B7280', fontSize: 9, fontWeight: 800}} />
                              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                              <Radar name="Student" dataKey="A" stroke="#0052FF" fill="#0052FF" fillOpacity={0.2} />
                            </RadarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* AI Insights */}
                      <div className="bg-blue-50/50 border border-blue-100 p-5 rounded-xl flex-1 flex flex-col">
                        <h3 className="text-[11px] font-black text-[#0052FF] uppercase tracking-wider mb-4 flex items-center gap-2"><Sparkles className="w-3.5 h-3.5" /> AI Insights</h3>
                        <div className="flex flex-col gap-3">
                          <div>
                            <div className="text-[9px] uppercase font-black text-emerald-600 mb-1 tracking-wider">Strengths</div>
                            <p className="text-[11px] text-gray-700 font-semibold leading-relaxed">Exceptional understanding of Cellular Biology. Consistent improvement in Literature.</p>
                          </div>
                          <div>
                            <div className="text-[9px] uppercase font-black text-red-500 mb-1 tracking-wider">Weaknesses</div>
                            <p className="text-[11px] text-gray-700 font-semibold leading-relaxed">Struggling with advanced algebraic factoring and historical context questions.</p>
                          </div>
                          <div className="mt-auto pt-3 border-t border-blue-200">
                            <div className="text-[9px] uppercase font-black text-blue-700 mb-1 tracking-wider">Recommendations</div>
                            <p className="text-[11px] text-gray-700 font-bold leading-relaxed">Prioritize Algebra Chapter 3 practice modules. Review Modern History timelines.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 6. PROFILE VIEW */}
            {activeMenu === "profile" && (
              <div className="flex flex-col gap-6">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 leading-tight uppercase tracking-wide">My Academic Profile Card</h1>
                  <p className="text-xs text-gray-400 font-semibold mt-1">Configure profile mappings, school sections, and login identities</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
                  
                  {/* Photo & Roll card */}
                  <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm text-center flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/20 flex items-center justify-center text-xl font-black text-[#0052FF]">
                      AS
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-gray-900 uppercase">{studentProf?.name}</h4>
                      <span className="text-[10px] text-gray-500 font-semibold block">{studentProf?.classSection}</span>
                    </div>

                    <div className="w-full border-t border-gray-100 pt-4 text-left flex flex-col gap-2">
                      <div className="flex justify-between items-center text-[10.5px]">
                        <span className="text-gray-400 font-bold uppercase">Roll Number:</span>
                        <span className="font-extrabold text-gray-800">{studentProf?.rollNumber}</span>
                      </div>
                      <div className="flex justify-between items-center text-[10.5px]">
                        <span className="text-gray-400 font-bold uppercase">System Auth Role:</span>
                        <span className="font-extrabold text-[#0052FF] uppercase">Student</span>
                      </div>
                      <div className="flex justify-between items-center text-[10.5px]">
                        <span className="text-gray-400 font-bold uppercase">Login Email:</span>
                        <span className="font-semibold text-gray-800">{studentProf?.email}</span>
                      </div>
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-6">
                      <h4 className="text-xs font-black uppercase text-gray-400">Personal Information Settings</h4>
                      {!editMode && (
                        <button 
                          onClick={() => setEditMode(true)}
                          className="flex items-center gap-1 text-[#0052FF] font-bold text-xs cursor-pointer hover:underline"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                      )}
                    </div>

                    {editMode ? (
                      <form onSubmit={handleProfileSave} className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] uppercase font-bold text-gray-500">Student Name</label>
                            <input 
                              type="text" 
                              required
                              value={profileForm.name}
                              onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                              className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] uppercase font-bold text-gray-500">Class & Section</label>
                            <input 
                              type="text" 
                              required
                              value={profileForm.classSection}
                              onChange={(e) => setProfileForm({...profileForm, classSection: e.target.value})}
                              className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 max-w-xs">
                          <label className="text-[10px] uppercase font-bold text-gray-500">Roll Number / Student ID</label>
                          <input 
                            type="text" 
                            required
                            value={profileForm.rollNumber}
                            onChange={(e) => setProfileForm({...profileForm, rollNumber: e.target.value})}
                            className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                          />
                        </div>

                        <div className="flex gap-3 mt-4 border-t border-gray-100 pt-5 justify-end">
                          <button 
                            type="button"
                            onClick={() => setEditMode(false)}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-4 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button 
                            type="submit"
                            className="bg-[#0052FF] hover:bg-[#0040D0] text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-colors cursor-pointer shadow-sm"
                          >
                            Save Settings
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Syllabus Section</span>
                          <strong className="text-sm font-black text-gray-900">{studentProf?.classSection}</strong>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Registration Stamp</span>
                          <strong className="text-sm font-black text-gray-900">{studentProf?.rollNumber}</strong>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">District standing</span>
                          <strong className="text-sm font-black text-[#0052FF]">High honors range</strong>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Longitudinal evaluations</span>
                          <strong className="text-sm font-black text-emerald-600">Stable progression</strong>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            )}

            {/* 6. STUDENT GROWTH JOURNEY VIEW */}
            {activeMenu === "growth" && (
              <div className="flex flex-col gap-8">
                <PortalHeader 
                  title="Growth Journey" 
                  subtitle="Track your academic milestones and progress over time"
                />

                <div className="bg-white border border-gray-150 p-8 rounded-3xl shadow-sm relative">
                  <div className="absolute left-[54px] top-10 bottom-10 w-0.5 bg-gray-100"></div>
                  
                  <div className="flex flex-col gap-8">
                    {/* Milestone 1 */}
                    <div className="flex gap-6 relative z-10">
                      <div className="w-5 h-5 rounded-full bg-emerald-500 border-4 border-white shadow-sm shrink-0 mt-1"></div>
                      <div className="bg-emerald-50/50 border border-emerald-100 p-5 rounded-2xl flex-1">
                        <span className="text-[10px] uppercase font-black tracking-widest text-emerald-600 block mb-1">Today</span>
                        <h3 className="text-sm font-bold text-gray-900">Geometry Mastery Reached 92%</h3>
                        <p className="text-[11px] text-gray-500 font-semibold mt-1">Consistently scored above 90% in 3 consecutive assessments.</p>
                      </div>
                    </div>

                    {/* Milestone 2 */}
                    <div className="flex gap-6 relative z-10">
                      <div className="w-5 h-5 rounded-full bg-[#0052FF] border-4 border-white shadow-sm shrink-0 mt-1"></div>
                      <div className="bg-[#0052FF]/5 border border-[#0052FF]/10 p-5 rounded-2xl flex-1">
                        <span className="text-[10px] uppercase font-black tracking-widest text-[#0052FF] block mb-1">Last Week</span>
                        <h3 className="text-sm font-bold text-gray-900">Completed 5 Remedial Sessions</h3>
                        <p className="text-[11px] text-gray-500 font-semibold mt-1">Tackled weak spots in Optics and improved accuracy by 14%.</p>
                      </div>
                    </div>

                    {/* Milestone 3 */}
                    <div className="flex gap-6 relative z-10">
                      <div className="w-5 h-5 rounded-full bg-amber-500 border-4 border-white shadow-sm shrink-0 mt-1"></div>
                      <div className="bg-amber-50/50 border border-amber-100 p-5 rounded-2xl flex-1">
                        <span className="text-[10px] uppercase font-black tracking-widest text-amber-600 block mb-1">2 Weeks Ago</span>
                        <h3 className="text-sm font-bold text-gray-900">Struggled with Algebra Quadratic</h3>
                        <p className="text-[11px] text-gray-500 font-semibold mt-1">Accuracy dropped below 50%. AIOS flagged this as a weak area.</p>
                      </div>
                    </div>

                    {/* Milestone 4 */}
                    <div className="flex gap-6 relative z-10">
                      <div className="w-5 h-5 rounded-full bg-gray-300 border-4 border-white shadow-sm shrink-0 mt-1"></div>
                      <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl flex-1">
                        <span className="text-[10px] uppercase font-black tracking-widest text-gray-500 block mb-1">Last Month</span>
                        <h3 className="text-sm font-bold text-gray-900">Onboarded to AIOS</h3>
                        <p className="text-[11px] text-gray-500 font-semibold mt-1">Baseline evaluation established.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}
      </main>

    </div>
  );
}
