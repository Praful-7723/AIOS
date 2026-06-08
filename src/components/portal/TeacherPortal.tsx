import React, { useState } from "react";
import { useDatabase } from "../../context/DatabaseContext";
import { generateComprehensiveReport } from "../../utils/pdfExport";
import { useToast } from "../../context/ToastContext";
import type { Question } from "../../context/DatabaseContext";
import PortalHeader from "../ui/PortalHeader";
import { 
  Users, 
  Layers, 
  Cpu, 
  Sparkles, 
  FileSpreadsheet, 
  TrendingUp, 
  FileText, 
  User, 
  LogOut, 
  Search, 
  Filter, 
  Trash2, 
  Edit3, 
  Plus, 
  Check,
  Printer,
  UploadCloud,
  ChevronRight,
  BookOpen,
  Activity,
  AlertTriangle,
  Target
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area, Cell } from 'recharts';
import ReportCenter from "../ui/ReportCenter";

import SmartGradebook from "./SmartGradebook";

interface TeacherPortalProps {
  onLogout: () => void;
}

export default function TeacherPortal({ onLogout }: TeacherPortalProps) {
  const { toast } = useToast();
  const { 
    questions, 
    assessments, 
    submissions, 
    profiles, 
    curriculum,
    addQuestion, 
    updateQuestion, 
    deleteQuestion, 
    addAssessment, 
    publishAssessment,
    importCSV, 
    updateProfile 
  } = useDatabase();

  const teacherProf = profiles.teacher;
  const [activeMenu, setActiveMenu] = useState<string>("dashboard");
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  // Question CRUD overlays / forms
  const [showAddQForm, setShowAddQForm] = useState(false);
  const [editingQId, setEditingQId] = useState<string | null>(null);
  const [qSearchQuery, setQSearchQuery] = useState("");
  const [qTopicFilter, setQTopicFilter] = useState("All");
  const [newQData, setNewQData] = useState({
    questionText: "",
    type: "mcq" as "mcq" | "boolean" | "fill",
    optionsStr: "Option A, Option B, Option C, Option D",
    correctAnswer: "Option A",
    subject: "Mathematics",
    topic: "Algebra",
    chapter: "Quadratic Equations",
    difficulty: "Medium" as "Easy" | "Medium" | "Hard",
    marks: 4
  });

  // Assessment Generator State
  const [genSubject, setGenSubject] = useState("Mathematics");
  const [genTopic, setGenTopic] = useState("Algebra");
  const [genDifficulty, setGenDifficulty] = useState("Medium");
  const [genQCount, setGenQCount] = useState(3);
  const [genTitle, setGenTitle] = useState("Syllabus Unit Speed Quiz");
  const [generatedPaper, setGeneratedPaper] = useState<Question[]>([]);

  // CSV Import State
  const [csvTargetAssessmentId, setCsvTargetAssessmentId] = useState("");
  const [csvText, setCsvText] = useState("Aarav Sharma,AARAV-8A-2026,12\nMeera Nair,MEERA-8A-2026,13\nKunal Ghosh,KUNAL-8A-2026,10");
  const [csvResult, setCsvResult] = useState<any>(null);

  // Curriculum Browsing State
  const [currActiveChapter, setCurrActiveChapter] = useState<string | null>(null);

  // Profile Edit State
  const [profileForm, setProfileForm] = useState({
    name: teacherProf?.name || "",
    institution: teacherProf?.institution || ""
  });
  const [editMode, setEditMode] = useState(false);

  // Computations
  const classAverages = submissions.length > 0
    ? Math.round(submissions.reduce((acc, s) => acc + s.score, 0) / submissions.length)
    : 72;

  // Question CRUD Handlers
  const handleAddQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const options = newQData.type === "mcq" 
      ? newQData.optionsStr.split(",").map((o) => o.trim())
      : newQData.type === "boolean"
      ? ["True", "False"]
      : undefined;

    if (editingQId) {
      updateQuestion(editingQId, {
        questionText: newQData.questionText,
        type: newQData.type,
        options,
        correctAnswer: newQData.correctAnswer,
        subject: newQData.subject,
        topic: newQData.topic,
        chapter: newQData.chapter,
        difficulty: newQData.difficulty,
        marks: newQData.marks
      });
      setEditingQId(null);
    } else {
      addQuestion({
        questionText: newQData.questionText,
        type: newQData.type,
        options,
        correctAnswer: newQData.correctAnswer,
        subject: newQData.subject,
        topic: newQData.topic,
        chapter: newQData.chapter,
        difficulty: newQData.difficulty,
        marks: newQData.marks
      });
    }

    // Reset Form
    setShowAddQForm(false);
    setNewQData({
      questionText: "",
      type: "mcq",
      optionsStr: "Option A, Option B, Option C, Option D",
      correctAnswer: "Option A",
      subject: "Mathematics",
      topic: "Algebra",
      chapter: "Quadratic Equations",
      difficulty: "Medium",
      marks: 4
    });
  };

  const handleEditQuestionClick = (q: Question) => {
    setEditingQId(q.id);
    setNewQData({
      questionText: q.questionText,
      type: q.type,
      optionsStr: q.options ? q.options.join(", ") : "",
      correctAnswer: q.correctAnswer,
      subject: q.subject,
      topic: q.topic,
      chapter: q.chapter,
      difficulty: q.difficulty,
      marks: q.marks
    });
    setShowAddQForm(true);
  };

  const handleQDeleteClick = (qId: string) => {
    if (confirm("Are you sure you want to delete this question?")) {
      deleteQuestion(qId);
    }
  };

  const handleAIAutoTag = () => {
    if (!newQData.questionText) {
      toast("Please enter a question text to auto-tag.", "error");
      return;
    }
    
    // Simulate AI parsing
    setNewQData((prev) => {
      let topic = prev.topic;
      let chapter = prev.chapter;
      let difficulty = prev.difficulty;
      
      const text = prev.questionText.toLowerCase();
      if (text.includes("equation") || text.includes("x")) {
        topic = "Algebra"; chapter = "Quadratic Equations"; difficulty = "Hard" as "Hard";
      } else if (text.includes("angle") || text.includes("triangle") || text.includes("polygon")) {
        topic = "Geometry"; chapter = "Polygons"; difficulty = "Medium" as "Medium";
      } else if (text.includes("motion") || text.includes("force")) {
        topic = "Forces"; chapter = "Laws of Motion"; difficulty = "Medium" as "Medium";
      } else if (text.includes("atom") || text.includes("electron") || text.includes("proton")) {
        topic = "Atomic Structure"; chapter = "Structure of Atom"; difficulty = "Medium" as "Medium";
      } else if (text.includes("lens") || text.includes("light") || text.includes("optics")) {
        topic = "Optics"; chapter = "Light Refraction"; difficulty = "Medium" as "Medium";
      } else {
        topic = "Algebra"; chapter = "General Algebra"; difficulty = "Easy" as "Easy";
      }
      
      return { ...prev, topic, chapter, difficulty };
    });
    toast("AI successfully analyzed the text and auto-tagged the Topic, Chapter, and Difficulty Level!", "success");
  };

  // Assessment Generator
  const generatePaperClick = () => {
    // Search matching questions
    const pool = questions.filter(
      (q) => 
        q.subject.toLowerCase() === genSubject.toLowerCase() &&
        q.topic.toLowerCase() === genTopic.toLowerCase() &&
        q.difficulty.toLowerCase() === genDifficulty.toLowerCase()
    );

    if (pool.length === 0) {
      toast(`No questions found in database matching Chapter/Difficulty criteria. Creating standard mock compilation.`, "info");
      setGeneratedPaper(questions.filter(q => q.topic.toLowerCase() === genTopic.toLowerCase()).slice(0, genQCount));
      return;
    }

    setGeneratedPaper(pool.slice(0, genQCount));
  };

  const saveGeneratedAssessment = () => {
    if (generatedPaper.length === 0) return;
    const ids = generatedPaper.map((q) => q.id);
    
    addAssessment({
      title: genTitle,
      subject: genSubject,
      topic: genTopic,
      questionIds: ids,
      status: "Draft",
      dateAssigned: new Date().toISOString().split("T")[0]
    });

    toast(`Assessment "${genTitle}" has been saved as Draft.`, "success");
    setGeneratedPaper([]);
    setActiveMenu("management");
  };

  const handleCSVImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!csvTargetAssessmentId) {
      toast("Please select a target assessment.", "error");
      return;
    }
    const res = importCSV(csvText, csvTargetAssessmentId);
    setCsvResult(res);
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile("teacher", profileForm);
    setEditMode(false);
  };

  // Filtered Questions in bank
  const filteredQList = questions.filter((q) => {
    const matchesSearch = q.questionText.toLowerCase().includes(qSearchQuery.toLowerCase());
    const matchesTopic = qTopicFilter === "All" || q.topic === qTopicFilter;
    return matchesSearch && matchesTopic;
  });

  const uniqueTopics = Array.from(new Set(questions.map((q) => q.topic)));

  // Print logic using unified utility
  const triggerPDFExport = (title: string) => {
    generateComprehensiveReport(title, assessments, submissions, {
      userRole: "teacher"
    });
  };

  return (
    <div className="w-full min-h-screen bg-[#F7F7F7] flex text-left font-sans">
      
      {/* ────────────────────────────────────────────────────────
          SIDEBAR NAVIGATION
          ──────────────────────────────────────────────────────── */}
      <aside className="w-64 bg-[#121214] text-white flex flex-col justify-between p-6 shrink-0 relative">
        <div className="flex flex-col gap-8">
          
          {/* Logo & Workspace Selector */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#0052FF]" />
              </div>
              <span className="text-sm font-black tracking-widest uppercase">AIOS Portal</span>
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black text-gray-500 bg-white/5 border border-white/10 rounded px-2.5 py-1 text-center">
              Teacher Console
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {[
              { id: "dashboard", label: "Dashboard", icon: Users },
              { id: "intervention", label: "Academic Intervention", icon: AlertTriangle },
              { id: "health", label: "Academic Health", icon: Activity },
              { id: "weak-topics", label: "Weak Topic Intel", icon: Target },
              { id: "qbank", label: "Question Bank", icon: Cpu },
              { id: "curriculum", label: "Curriculum Map", icon: Layers },
              { id: "generator", label: "Assessment Generator", icon: Sparkles },
              { id: "management", label: "Assessments Management", icon: FileText },
              { id: "upload", label: "Marks Upload", icon: FileSpreadsheet },
              { id: "gradebook", label: "Smart Gradebook", icon: BookOpen },
              { id: "analytics", label: "Student Analytics", icon: TrendingUp },
              { id: "reports", label: "Reports", icon: FileText },
              { id: "profile", label: "Profile", icon: User },
            ].map((menu) => {
              const Icon = menu.icon;
              const isActive = activeMenu === menu.id;
              return (
                <button
                  key={menu.id}
                  onClick={() => setActiveMenu(menu.id as any)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? "bg-[#0052FF] text-white shadow-md" 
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

        {/* User profile widget */}
        <div className="flex flex-col gap-3 border-t border-white/5 pt-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#0052FF]/10 border border-[#0052FF]/30 rounded-full flex items-center justify-center text-xs font-black text-[#0052FF]">
              AS
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white block">{teacherProf?.name}</span>
              <span className="text-[8px] text-gray-500 block">Mathematics &bull; Active</span>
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
          MAIN CONTENT VIEWPORT
          ──────────────────────────────────────────────────────── */}
      <main className="flex-1 p-8 overflow-y-auto max-w-[1180px]">
        
        {/* 1. TEACHER DASHBOARD */}
        {activeMenu === "dashboard" && (
          <div className="flex flex-col gap-8">
            <PortalHeader 
              title="Teacher Command OS" 
              subtitle={`Welcome back, ${teacherProf?.name} • Apex Academy Group`}
            />

            {/* Overview cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { lbl: "Classes Assigned", val: teacherProf?.classesAssigned?.length || 0, detail: "Grade 8A, 8B, 9C active", color: "text-gray-900" },
                { lbl: "Assessments Created", val: assessments.length, detail: "Draft & published", color: "text-[#0052FF]" },
                { lbl: "Students Monitored", val: 42, detail: "All divisions combined", color: "text-gray-900" },
                { lbl: "Avg Class Performance", val: `${classAverages}%`, detail: "Real-time sync averages", color: "text-emerald-600" }
              ].map((card, idx) => (
                <div key={idx} className="bg-white border border-gray-150 p-5 rounded-2xl shadow-sm">
                  <span className="text-[9px] uppercase font-bold text-gray-400 block tracking-wider mb-2">{card.lbl}</span>
                  <strong className={`text-2xl font-black block leading-none ${card.color}`}>{card.val}</strong>
                  <span className="text-[8.5px] text-gray-400 font-semibold block mt-1">{card.detail}</span>
                </div>
              ))}
            </div>

            {/* Class analysis alerts */}
            <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm flex flex-col gap-4">
              <span className="text-[10px] uppercase font-black tracking-widest text-[#0052FF]">Real-Time Student Recovery Triggers</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 border border-red-100 bg-red-500/5 rounded-2xl">
                  <span className="text-[9.5px] font-black text-red-700 block uppercase">Critical deficit: Algebra quadratic</span>
                  <p className="text-[11px] leading-relaxed text-gray-600 mt-1 font-semibold">
                    Grade 8 Division A shows accuracy drop. Dispatched practice question compiled to Aarav Sharma's Student profile.
                  </p>
                </div>
                <div className="p-4 border border-amber-100 bg-amber-500/5 rounded-2xl">
                  <span className="text-[9.5px] font-black text-amber-700 block uppercase">Warning Deficit: Light Refraction</span>
                  <p className="text-[11px] leading-relaxed text-gray-600 mt-1 font-semibold">
                    40% of standard classes failed optics exam items. Suggest running convex lens curriculum review next period.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. QUESTION BANK CRUD */}
        {activeMenu === "qbank" && (
          <div className="flex flex-col gap-6">
            
            {/* Header with Add Button */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Syllabus Question Bank</h1>
                <p className="text-xs text-gray-400 font-semibold mt-1">Review, delete, or compile dynamic exam questions</p>
              </div>

              <button 
                onClick={() => {
                  setEditingQId(null);
                  setShowAddQForm(true);
                }}
                className="flex items-center gap-2 bg-[#0052FF] hover:bg-[#0040D0] text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-[#0052FF]/10 cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>Create Question</span>
              </button>
            </div>

            {/* CRUD Overlays form */}
            {showAddQForm && (
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm text-left">
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-wide mb-4 border-b border-gray-100 pb-3">
                  {editingQId ? "Edit Question Specifications" : "Create New Objective Item"}
                </h3>
                <form onSubmit={handleAddQuestionSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] uppercase font-bold text-gray-500">Question Content Text</label>
                      <button 
                        type="button"
                        onClick={handleAIAutoTag}
                        className="text-[9px] uppercase font-bold text-[#0052FF] bg-[#0052FF]/10 hover:bg-[#0052FF]/20 px-2.5 py-1 rounded-full flex items-center gap-1 transition-colors cursor-pointer shadow-sm"
                      >
                        <Sparkles className="w-3 h-3" /> Auto-Tag with AI
                      </button>
                    </div>
                    <textarea 
                      required
                      rows={3}
                      value={newQData.questionText}
                      onChange={(e) => setNewQData({...newQData, questionText: e.target.value})}
                      placeholder="e.g. What particle in an atom has a positive electrical charge?" 
                      className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-500">Question Type</label>
                      <select 
                        value={newQData.type}
                        onChange={(e) => setNewQData({...newQData, type: e.target.value as any})}
                        className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                      >
                        <option value="mcq">Multiple Choice MCQ</option>
                        <option value="boolean">True / False</option>
                        <option value="fill">Fill in the blank</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-500">Syllabus Topic</label>
                      <select 
                        value={newQData.topic}
                        onChange={(e) => setNewQData({...newQData, topic: e.target.value})}
                        className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                      >
                        <option value="Algebra">Algebra</option>
                        <option value="Geometry">Geometry</option>
                        <option value="Mensuration">Mensuration</option>
                        <option value="Forces">Forces</option>
                        <option value="Optics">Optics</option>
                        <option value="Organic Compounds">Organic Compounds</option>
                        <option value="Atomic Structure">Atomic Structure</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-500">Difficulty Rating</label>
                      <select 
                        value={newQData.difficulty}
                        onChange={(e) => setNewQData({...newQData, difficulty: e.target.value as any})}
                        className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                      >
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                      </select>
                    </div>
                  </div>

                  {newQData.type === "mcq" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-500">MCQ Option Choices (Comma Separated)</label>
                        <input 
                          type="text" 
                          required
                          value={newQData.optionsStr}
                          onChange={(e) => setNewQData({...newQData, optionsStr: e.target.value})}
                          placeholder="Option A, Option B, Option C, Option D" 
                          className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-500">Exact Correct Answer Option String</label>
                        <input 
                          type="text" 
                          required
                          value={newQData.correctAnswer}
                          onChange={(e) => setNewQData({...newQData, correctAnswer: e.target.value})}
                          placeholder="e.g. Option A" 
                          className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                        />
                      </div>
                    </div>
                  )}

                  {newQData.type !== "mcq" && (
                    <div className="flex flex-col gap-1.5 max-w-xs">
                      <label className="text-[10px] uppercase font-bold text-gray-500">Correct Answer String</label>
                      <input 
                        type="text" 
                        required
                        value={newQData.correctAnswer}
                        onChange={(e) => setNewQData({...newQData, correctAnswer: e.target.value})}
                        placeholder="e.g. True or CH4" 
                        className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-500">Assigned Marks</label>
                      <input 
                        type="number" 
                        required
                        min={1}
                        value={newQData.marks}
                        onChange={(e) => setNewQData({...newQData, marks: parseInt(e.target.value)})}
                        className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-500">Chapter Title</label>
                      <input 
                        type="text" 
                        required
                        value={newQData.chapter}
                        onChange={(e) => setNewQData({...newQData, chapter: e.target.value})}
                        className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 border-t border-gray-100 pt-4 mt-2 justify-end">
                    <button 
                      type="button" 
                      onClick={() => setShowAddQForm(false)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-4 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="bg-[#0052FF] hover:bg-[#0040D0] text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-colors cursor-pointer shadow-sm"
                    >
                      {editingQId ? "Update Specifications" : "Compile to Bank"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Filter / Search bars */}
            <div className="bg-white border border-gray-150 p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="relative w-full sm:max-w-xs">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={qSearchQuery}
                  onChange={(e) => setQSearchQuery(e.target.value)}
                  placeholder="Search question bank content..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-white"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Filter className="w-4 h-4 text-gray-400" />
                <select
                  value={qTopicFilter}
                  onChange={(e) => setQTopicFilter(e.target.value)}
                  className="p-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-white"
                >
                  <option value="All">All Topics</option>
                  {uniqueTopics.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Questions Table */}
            <div className="bg-white border border-gray-150 rounded-3xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Question Text</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Topic</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Type</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Difficulty</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Marks</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider no-print">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredQList.map((q) => (
                      <tr key={q.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 text-[11px] max-w-xs truncate font-extrabold text-gray-900">{q.questionText}</td>
                        <td className="p-4 text-[11px] font-semibold text-gray-600">{q.topic}</td>
                        <td className="p-4 text-[9.5px] uppercase font-extrabold">{q.type}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded font-black text-[9px] uppercase ${
                            q.difficulty === "Easy" ? "bg-emerald-50 text-emerald-700" :
                            q.difficulty === "Medium" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"
                          }`}>
                            {q.difficulty}
                          </span>
                        </td>
                        <td className="p-4 text-[11px] font-extrabold text-gray-900">{q.marks} Marks</td>
                        <td className="p-4 no-print">
                          <div className="flex gap-2">
                            <button 
                              onClick={() => handleEditQuestionClick(q)}
                              className="text-gray-500 hover:text-[#0052FF] p-1.5 hover:bg-gray-55 rounded cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => handleQDeleteClick(q.id)}
                              className="text-gray-500 hover:text-red-500 p-1.5 hover:bg-gray-55 rounded cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* 3. CURRICULUM MAP */}
        {activeMenu === "curriculum" && (
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Board Curriculum Index</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Browse syllabus tags and analyze active Question quantities</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              
              {/* Browsable Chapters list */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm flex flex-col gap-4 text-left">
                <span className="text-[10px] uppercase font-black tracking-widest text-[#0052FF] block mb-2">Syllabus Chapters Registry (CBSE Grade 8)</span>
                
                <div className="flex flex-col gap-2">
                  {curriculum.map((item, idx) => {
                    const matchedCount = questions.filter(
                      (q) => q.topic.toLowerCase() === item.topic.toLowerCase()
                    ).length;
                    const isActive = currActiveChapter === item.chapter;

                    return (
                      <button
                        key={idx}
                        onClick={() => setCurrActiveChapter(isActive ? null : item.chapter)}
                        className={`w-full p-4 border rounded-2xl text-left transition-all duration-200 cursor-pointer flex items-center justify-between ${
                          isActive 
                            ? "bg-white border-[#0052FF]/30 shadow-sm" 
                            : "bg-white/40 border-transparent hover:border-gray-200"
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="text-[9.5px] uppercase font-bold text-gray-400">{item.subject} &bull; {item.topic}</span>
                          <strong className="text-xs font-black text-gray-900 uppercase mt-0.5">{item.chapter}</strong>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <span className="bg-[#0052FF]/5 border border-[#0052FF]/10 text-[#0052FF] text-[9.5px] font-black px-2.5 py-0.5 rounded-full">
                            {matchedCount} Questions
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Linked Questions details */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm min-h-[300px]">
                {currActiveChapter === null ? (
                  <div className="flex flex-col items-center justify-center text-center py-12 gap-3 h-56">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-xs uppercase block text-gray-900">Curriculum Browser Idle</strong>
                      <p className="text-[10.5px] text-gray-550 max-w-xs leading-relaxed font-semibold mt-1">
                        Select a syllabus chapter index card on the left. AIOS will list all questions in the bank matched to this chapter's objective indicators.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    <div className="border-b border-gray-100 pb-3 mb-2">
                      <span className="text-[9px] uppercase font-black text-gray-400">Curriculum Mapped Items</span>
                      <h4 className="text-xs font-black text-gray-900 uppercase mt-0.5">{currActiveChapter}</h4>
                    </div>

                    <div className="flex flex-col gap-3 text-left">
                      {questions
                        .filter((q) => q.chapter.toLowerCase() === currActiveChapter.toLowerCase())
                        .map((q) => (
                          <div key={q.id} className="border border-gray-100 p-3 rounded-xl bg-gray-50/50 flex justify-between items-center">
                            <div>
                              <strong className="text-[11px] font-black text-gray-900 block truncate max-w-xs uppercase">{q.questionText}</strong>
                              <span className="text-[8px] uppercase tracking-wider text-gray-400 block mt-0.5">Correct Ans: {q.correctAnswer}</span>
                            </div>
                            <span className="bg-white border border-gray-200 text-gray-600 px-2 py-0.5 rounded text-[8.5px] font-black shrink-0">
                              {q.marks} Marks
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* 4. ASSESSMENT GENERATOR */}
        {activeMenu === "generator" && (
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">AI Assessment Blueprint Generator</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Automatically draft examinations according to board standards</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 items-start">
              
              {/* Configuration panel */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm flex flex-col gap-4 text-left">
                <span className="text-[10px] uppercase font-black tracking-widest text-[#0052FF] block mb-2">Paper Blueprint specifications</span>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-500">Assessment Title</label>
                  <input 
                    type="text" 
                    value={genTitle}
                    onChange={(e) => setGenTitle(e.target.value)}
                    className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-500">Subject Area</label>
                  <select 
                    value={genSubject}
                    onChange={(e) => setGenSubject(e.target.value)}
                    className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-white"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-500">Syllabus Topic</label>
                  <select 
                    value={genTopic}
                    onChange={(e) => setGenTopic(e.target.value)}
                    className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-white"
                  >
                    <option value="Algebra">Algebra</option>
                    <option value="Geometry">Geometry</option>
                    <option value="Mensuration">Mensuration</option>
                    <option value="Forces">Forces</option>
                    <option value="Optics">Optics</option>
                    <option value="Organic Compounds">Organic Compounds</option>
                    <option value="Atomic Structure">Atomic Structure</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-500">Difficulty Grade</label>
                  <select 
                    value={genDifficulty}
                    onChange={(e) => setGenDifficulty(e.target.value)}
                    className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-white"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-500">Target Question Count</label>
                  <input 
                    type="number" 
                    min={1}
                    max={10}
                    value={genQCount}
                    onChange={(e) => setGenQCount(parseInt(e.target.value))}
                    className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-white"
                  />
                </div>

                <button 
                  onClick={generatePaperClick}
                  className="w-full bg-[#0052FF] hover:bg-[#0040D0] text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 text-xs transition-colors shadow-sm cursor-pointer mt-4"
                >
                  <Sparkles className="w-4 h-4 shrink-0 animate-pulse" />
                  <span>Autogen Blueprint Paper</span>
                </button>
              </div>

              {/* Preview generated paper */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm min-h-[300px]">
                {generatedPaper.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-center py-12 gap-3 h-56">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                      <Sparkles className="w-5 h-5 text-[#0052FF]" />
                    </div>
                    <div>
                      <strong className="text-xs uppercase block text-gray-900">Blueprint Preview Idle</strong>
                      <p className="text-[10.5px] text-gray-550 max-w-sm leading-relaxed font-semibold mt-1">
                        Select parameters on the left and click Autogen. AIOS will isolate questions from the bank and draft a custom mid-term/unit exam paper.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    
                    {/* Header preview actions */}
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3 no-print">
                      <span className="text-[9.5px] uppercase font-black tracking-widest text-[#0052FF]">AIOS Generated Preview</span>
                      <button 
                        onClick={() => triggerPDFExport(genTitle)}
                        className="flex items-center gap-1.5 text-xs text-gray-650 hover:text-gray-950 font-bold border border-gray-200 px-3 py-1.5 rounded-xl hover:bg-gray-55 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Print Paper PDF</span>
                      </button>
                    </div>

                    {/* Paper to compile */}
                    <div id="pdf-gen-test" className="flex flex-col gap-5 text-left">
                      <div style={{ textAlign: "center", marginBottom: "20px" }}>
                        <h2 style={{ fontSize: "16px", fontWeight: 900, textTransform: "uppercase", margin: "0 0 5px 0" }}>{genTitle}</h2>
                        <span style={{ fontSize: "9.5px", color: "#6B7280", textTransform: "uppercase", fontWeight: 700 }}>
                          Subject: {genSubject} &bull; Topic: {genTopic} &bull; Difficulty: {genDifficulty}
                        </span>
                      </div>

                      <div className="flex flex-col gap-4">
                        {generatedPaper.map((q, idx) => (
                          <div key={q.id} style={{ borderBottom: "1px solid #F3F4F6", paddingBottom: "15px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10.5px", fontWeight: 700, color: "#0052FF", marginBottom: "5px" }}>
                              <span>QUESTION 0{idx + 1}</span>
                              <span style={{ color: "#6B7280" }}>{q.marks} Marks</span>
                            </div>
                            <h4 style={{ fontSize: "12px", margin: "0 0 10px 0" }}>{q.questionText}</h4>
                            {q.type === "mcq" && q.options && (
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                                {q.options.map((o) => (
                                  <div key={o} style={{ fontSize: "10px", padding: "8px", border: "1px solid #E5E7EB", borderRadius: "8px" }}>
                                    &bull; ${o}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Save Assessment */}
                    <div className="flex justify-between items-center border-t border-gray-100 pt-4 no-print">
                      <div className="flex flex-col text-left gap-1">
                        <span className="text-[9px] uppercase font-bold text-gray-400 block leading-none">Total Questions</span>
                        <strong className="text-sm font-black text-gray-900">{generatedPaper.length} Questions</strong>
                      </div>

                      <div className="flex gap-3">
                        <button 
                          onClick={() => setGeneratedPaper([])}
                          className="bg-gray-150 hover:bg-gray-200 text-gray-800 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
                        >
                          Clear
                        </button>
                        <button 
                          onClick={saveGeneratedAssessment}
                          className="bg-[#0052FF] hover:bg-[#0040D0] text-white rounded-xl px-5 py-2 text-xs font-black uppercase tracking-wider cursor-pointer shadow-sm"
                        >
                          Save Draft Paper
                        </button>
                      </div>
                    </div>

                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* 5. ASSESSMENT MANAGEMENT */}
        {activeMenu === "management" && (
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Assessments Management Registry</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Configure draft papers, publish tests, and assign class divisions</p>
            </div>

            <div className="bg-white border border-gray-150 rounded-3xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Assessment Title</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Subject</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Topic</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Total Marks</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Assigned Date</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Status</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assessments.map((a) => (
                      <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 text-[11px] font-extrabold uppercase text-gray-900">{a.title}</td>
                        <td className="p-4 text-[11px] text-gray-600">{a.subject}</td>
                        <td className="p-4 text-[11px] font-semibold text-gray-500">{a.topic}</td>
                        <td className="p-4 text-[11px] font-bold text-[#0052FF]">{a.totalMarks} Marks</td>
                        <td className="p-4 text-[11px] text-gray-600">{a.dateAssigned}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-0.5 rounded font-black text-[9px] uppercase ${
                            a.status === "Published" ? "bg-amber-50 text-amber-700 border border-amber-100" :
                            a.status === "Completed" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" :
                            "bg-gray-100 text-gray-600"
                          }`}>
                            {a.status}
                          </span>
                        </td>
                        <td className="p-4">
                          {a.status === "Draft" ? (
                            <button
                              onClick={() => {
                                publishAssessment(a.id);
                                toast(`Assessment "${a.title}" is now published.`, "success");
                              }}
                              className="bg-[#0052FF] hover:bg-[#0040D0] text-white px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase cursor-pointer"
                            >
                              Publish
                            </button>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Locked</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 6. MARKS UPLOAD */}
        {activeMenu === "upload" && (
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Excel / CSV Marks Processing</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Upload offline spreadsheet marks lists instantly with duplicate check guards</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 items-start">
              
              {/* Form */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm text-left">
                <span className="text-[10px] uppercase font-black tracking-widest text-[#0052FF] block mb-2">Import registry form</span>
                <form onSubmit={handleCSVImportSubmit} className="flex flex-col gap-4">
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-500">Target Assessment</label>
                    <select
                      value={csvTargetAssessmentId}
                      onChange={(e) => setCsvTargetAssessmentId(e.target.value)}
                      className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-white uppercase"
                    >
                      <option value="">Select assessment...</option>
                      {assessments.map((a) => (
                        <option key={a.id} value={a.id}>{a.title} ({a.totalMarks} Marks max)</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-500">
                      Copy / Paste CSV Marks Content (Format: Student Name, Roll Number, Marks Obtained)
                    </label>
                    <textarea 
                      rows={6}
                      value={csvText}
                      onChange={(e) => setCsvText(e.target.value)}
                      className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-mono bg-gray-50/50"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#0052FF] hover:bg-[#0040D0] text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 text-xs transition-colors shadow-sm cursor-pointer"
                  >
                    <UploadCloud className="w-4 h-4 shrink-0" />
                    <span>Upload & Import Scores</span>
                  </button>
                </form>
              </div>

              {/* Status logs */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm min-h-[300px] text-left">
                <span className="text-[10px] uppercase font-black tracking-widest text-gray-400 block mb-3 border-b border-gray-100 pb-2">Import Verification logs</span>
                
                {csvResult === null ? (
                  <div className="flex flex-col items-center justify-center text-center py-12 gap-3 h-48 text-gray-400">
                    <FileSpreadsheet className="w-8 h-8 opacity-45" />
                    <span className="text-xs font-bold uppercase">No Active Upload</span>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {csvResult.success ? (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-center gap-2 text-xs font-bold">
                        <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
                        <span>CSV Upload Verified: {csvResult.importedCount} Student Marks imported successfully!</span>
                      </div>
                    ) : (
                      <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex flex-col gap-1 text-xs font-semibold">
                        <strong className="text-xs text-red-700 uppercase tracking-wide block">Validation check failed:</strong>
                        <ul className="list-disc pl-4 space-y-1 font-mono text-[9px] leading-relaxed mt-1 text-red-600">
                          {csvResult.errors.map((e: string, i: number) => (
                            <li key={i}>{e}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* 7. STUDENT ANALYTICS */}
        {activeMenu === "analytics" && (
          <div className="flex flex-col gap-8 text-left">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Class Evaluation Analytics</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Class-wide subject aggregates and diagnostic trend indexes</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Class Performance Trend SVG */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm h-80 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-black tracking-widest text-[#0052FF]">Grade 8 - division A accuracy averages</span>
                </div>
                <div className="h-44 w-full flex items-end">
                  <svg viewBox="0 0 100 45" className="w-full h-full overflow-visible">
                    <line x1="0" y1="10" x2="100" y2="10" stroke="#F1F5F9" strokeWidth="0.5" />
                    <line x1="0" y1="20" x2="100" y2="20" stroke="#F1F5F9" strokeWidth="0.5" />
                    <line x1="0" y1="35" x2="100" y2="35" stroke="#F1F5F9" strokeWidth="0.5" />
                    <path d="M 5,42 Q 25,32 45,21 T 75,8 T 95,5" fill="none" stroke="#0052FF" strokeWidth="2" strokeLinecap="round" />
                    <text x="5" y="44" fontSize="3" fontWeight="bold" textAnchor="middle" fill="#9CA3AF">Week 1</text>
                    <text x="45" y="44" fontSize="3" fontWeight="bold" textAnchor="middle" fill="#9CA3AF">Week 2</text>
                    <text x="85" y="44" fontSize="3" fontWeight="bold" textAnchor="middle" fill="#9CA3AF">Week 3</text>
                  </svg>
                </div>
              </div>

              {/* Subject accurate columns */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm h-80 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-black tracking-widest text-gray-400">Subject mastery compare</span>
                </div>
                
                <div className="flex flex-col gap-3 my-auto">
                  {[
                    { label: "Mathematics", pct: classAverages, color: "bg-[#0052FF]" },
                    { label: "Physics", pct: 72, color: "bg-[#0052FF]/85" },
                    { label: "Chemistry", pct: 88, color: "bg-emerald-500" }
                  ].map((sub, i) => (
                    <div key={i} className="flex flex-col">
                      <div className="flex justify-between items-center text-[10px] font-bold text-gray-700 mb-1">
                        <span>{sub.label}</span>
                        <span>{sub.pct}% Accuracy</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full ${sub.color}`} style={{ width: `${sub.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6.5 SMART GRADEBOOK */}
        {activeMenu === "gradebook" && (
          <SmartGradebook />
        )}

        {/* 7. REPORTS */}
        {activeMenu === "reports" && !selectedReport && (
          <ReportCenter 
            role="teacher"
            title="Educator Strategic Reports"
            subtitle="Review, preview, and download class-wide assessment analytics briefings"
            reports={assessments.filter(a => a.status !== "Draft").map((a) => ({
              id: a.id,
              name: a.title,
              date: new Date(a.dateAssigned).toLocaleDateString(),
              author: "System Engine",
              type: "academic" as const,
              status: "ready" as const
            }))}
            onPreview={(id) => setSelectedReport(id)}
            onDownload={(_id) => triggerPDFExport("Class Performance Report")}
          />
        )}

        {activeMenu === "reports" && selectedReport && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
              <button onClick={() => setSelectedReport(null)} className="text-gray-500 hover:text-gray-900 text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors">
                &larr; Back to Report Center
              </button>
              <button onClick={() => triggerPDFExport("AIOS Class Evaluation Report")} className="bg-[#0052FF] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#0040D0] transition-colors cursor-pointer flex items-center gap-2 shadow-sm">
                <Printer className="w-3.5 h-3.5" />
                Export PDF
              </button>
            </div>
            
            <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-sm">
              <div className="border-b-2 border-purple-500 pb-4 mb-8 flex justify-between items-end">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Classroom Intelligence Brief</h1>
                  <p className="text-xs font-bold text-gray-400 mt-1 uppercase">Cohort Diagnostics & Intervention</p>
                </div>
                <div className="text-right">
                  <div className="bg-purple-100 text-purple-700 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider mb-1 inline-block">Educator Profile</div>
                  <div className="text-sm font-black text-gray-900">{teacherProf?.name}</div>
                  <div className="text-[10px] font-bold text-gray-500">Grade 10 Physics</div>
                </div>
              </div>

              {/* KPI GRID */}
              <div className="grid grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Class Average", value: "72%", color: "text-gray-900" },
                  { label: "Active Students", value: "34", color: "text-gray-900" },
                  { label: "At Risk Students", value: "5", color: "text-red-500" },
                  { label: "Top Quartile", value: "28%", color: "text-emerald-500" }
                ].map((k, i) => (
                  <div key={i} className="bg-gray-50 border border-gray-100 p-4 rounded-xl">
                    <div className="text-[9px] uppercase font-black text-gray-400 tracking-wider mb-1">{k.label}</div>
                    <div className={`text-2xl font-black ${k.color}`}>{k.value}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-8">
                <div className="col-span-2 flex flex-col gap-8">
                  {/* Topic Heatmap (Simulated via BarChart with color cells) */}
                  <div>
                    <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-sm"></div>Topic Performance Heatmap</h3>
                    <div className="h-56 w-full border border-gray-100 rounded-xl p-4 bg-gray-50/50">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'Kinematics', avg: 55, fill: '#EF4444' },
                          { name: 'Dynamics', avg: 78, fill: '#F59E0B' },
                          { name: 'Thermo', avg: 42, fill: '#EF4444' },
                          { name: 'Waves', avg: 85, fill: '#10B981' },
                          { name: 'Optics', avg: 90, fill: '#10B981' }
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#6B7280', fontWeight: 700}} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#6B7280', fontWeight: 700}} dx={-10} domain={[0, 100]} />
                          <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}} />
                          <Bar dataKey="avg" radius={[4,4,0,0]}>
                            {
                              [55, 78, 42, 85, 90].map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry < 60 ? '#EF4444' : entry < 80 ? '#F59E0B' : '#10B981'} />
                              ))
                            }
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Bell Curve Distribution */}
                  <div>
                    <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-sm"></div>Score Distribution Curve</h3>
                    <div className="h-48 w-full border border-gray-100 rounded-xl p-4 bg-gray-50/50">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={[
                          { range: '0-20', count: 1 },
                          { range: '21-40', count: 4 },
                          { range: '41-60', count: 15 },
                          { range: '61-80', count: 10 },
                          { range: '81-100', count: 4 }
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                          <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#6B7280', fontWeight: 700}} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#6B7280', fontWeight: 700}} dx={-10} />
                          <Tooltip cursor={{stroke: '#8B5CF6', strokeWidth: 2}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}} />
                          <Area type="monotone" dataKey="count" stroke="#8B5CF6" strokeWidth={3} fillOpacity={0.2} fill="#8B5CF6" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  {/* Critical Deficits */}
                  <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl">
                    <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-wider mb-4 text-center">Critical Deficits</h3>
                    <div className="flex flex-col gap-4">
                      {[
                        { s: "Thermo (Law 1)", v: 58 },
                        { s: "Vector Addition", v: 45 },
                        { s: "Fluid Dyn", v: 30 }
                      ].map((sub, i) => (
                        <div key={i} className="flex flex-col gap-1">
                          <div className="flex justify-between items-end">
                            <span className="text-[10px] font-bold text-gray-700">{sub.s}</span>
                            <span className="text-[9px] font-black text-red-500">{sub.v}% Failure</span>
                          </div>
                          <div className="w-full bg-red-100 h-2.5 rounded-full overflow-hidden">
                            <div className="h-full bg-red-500 rounded-full" style={{ width: `${sub.v}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Interventions */}
                  <div className="bg-purple-50/50 border border-purple-100 p-5 rounded-xl flex-1 flex flex-col">
                    <h3 className="text-[11px] font-black text-purple-700 uppercase tracking-wider mb-4 flex items-center gap-2"><Sparkles className="w-3.5 h-3.5" /> AI Interventions</h3>
                    <div className="flex flex-col gap-3">
                      <div>
                        <div className="text-[9px] uppercase font-black text-amber-600 mb-1 tracking-wider">Suggested Interventions</div>
                        <p className="text-[11px] text-gray-700 font-semibold leading-relaxed">Generate a remedial practice set focusing exclusively on Vector Math for the 5 'At Risk' students.</p>
                      </div>
                      <div className="mt-auto pt-3 border-t border-purple-200">
                        <div className="text-[9px] uppercase font-black text-purple-700 mb-1 tracking-wider">Recommended Actions</div>
                        <p className="text-[11px] text-gray-700 font-bold leading-relaxed">The class bimodal distribution suggests a split in understanding. Recommend implementing peer-programming for upcoming labs.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 9. PROFILE */}
        {activeMenu === "profile" && (
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Teacher Registry Settings</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Configure profile mappings, school sections, and subjects assigned</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
              
              {/* Photo Card */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm text-center flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/20 flex items-center justify-center text-xl font-black text-[#0052FF]">
                  TS
                </div>
                <div>
                  <h4 className="text-sm font-black text-gray-900 uppercase">{teacherProf?.name}</h4>
                  <span className="text-[10px] text-gray-500 font-semibold block">{teacherProf?.institution}</span>
                </div>

                <div className="w-full border-t border-gray-100 pt-4 text-left flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10.5px]">
                    <span className="text-gray-400 font-bold uppercase">System Auth Role:</span>
                    <span className="font-extrabold text-[#0052FF] uppercase">Educator</span>
                  </div>
                  <div className="flex justify-between items-center text-[10.5px]">
                    <span className="text-gray-400 font-bold uppercase">Classes:</span>
                    <span className="font-extrabold text-gray-800">{teacherProf?.classesAssigned?.join(", ")}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10.5px]">
                    <span className="text-gray-400 font-bold uppercase">Login Email:</span>
                    <span className="font-semibold text-gray-800">{teacherProf?.email}</span>
                  </div>
                </div>
              </div>

              {/* Form editing */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-6">
                  <h4 className="text-xs font-black uppercase text-gray-400">Personal Information Settings</h4>
                  {!editMode && (
                    <button 
                      onClick={() => setEditMode(true)}
                      className="flex items-center gap-1 text-[#0052FF] font-bold text-xs cursor-pointer hover:underline"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  )}
                </div>

                {editMode ? (
                  <form onSubmit={handleProfileSave} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-500">Teacher Name</label>
                        <input 
                          type="text" 
                          required
                          value={profileForm.name}
                          onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                          className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-500">School Institution</label>
                        <input 
                          type="text" 
                          required
                          value={profileForm.institution}
                          onChange={(e) => setProfileForm({...profileForm, institution: e.target.value})}
                          className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                        />
                      </div>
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
                      <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Primary subjects</span>
                      <strong className="text-sm font-black text-gray-900 uppercase">{teacherProf?.subjects?.join(", ")}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">School Affiliation</span>
                      <strong className="text-sm font-black text-gray-900 uppercase">{teacherProf?.institution}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">SSO Integration status</span>
                      <strong className="text-sm font-black text-emerald-600">Active synced</strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Database Auth</span>
                      <strong className="text-sm font-black text-[#0052FF]">Granted (write level)</strong>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}
        {/* ACADEMIC INTERVENTION CENTER */}
        {activeMenu === "intervention" && (
          <div className="flex flex-col gap-8">
            <PortalHeader title="Academic Intervention Center" subtitle="Command center for students requiring immediate support" />
            <div className="bg-white border border-red-100 p-8 rounded-3xl shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-red-500"></div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-black text-gray-900 uppercase">Critical Interventions (3)</h3>
                <button className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors cursor-pointer">Generate Remedial Plans</button>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { name: "John Doe", id: "STU-8012", subject: "Mathematics", reason: "Scored < 40% in last 3 assessments", priority: "High" },
                  { name: "Sarah Connor", id: "STU-8145", subject: "Physics", reason: "Consecutive decline in conceptual questions", priority: "High" },
                  { name: "Mike Ross", id: "STU-8099", subject: "Chemistry", reason: "Missed 2 weekly evaluations", priority: "Medium" }
                ].map((student, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl bg-gray-50/50 hover:border-gray-200 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600 text-xs shrink-0">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900">{student.name} <span className="text-gray-400 text-xs font-normal">({student.id})</span></h4>
                        <p className="text-[11px] text-gray-500 font-semibold mt-0.5">{student.subject} • {student.reason}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded ${student.priority === 'High' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                        {student.priority} Priority
                      </span>
                      <button className="bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-50 text-[#0052FF] cursor-pointer">Review</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ACADEMIC HEALTH CENTER */}
        {activeMenu === "health" && (
          <div className="flex flex-col gap-8">
            <PortalHeader title="Academic Health Center" subtitle="Real-time class and student performance health scores" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { class: "Grade 8 - Div A", score: 85, status: "Healthy", trend: "+2.4%" },
                { class: "Grade 8 - Div B", score: 72, status: "At Risk", trend: "-1.2%" },
                { class: "Grade 9 - Div A", score: 91, status: "Excellent", trend: "+0.8%" }
              ].map((c, idx) => (
                <div key={idx} className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm text-center flex flex-col items-center hover:shadow-md transition-shadow">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2">{c.class}</span>
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center border-4 ${c.score >= 80 ? 'border-emerald-400 text-emerald-500' : c.score >= 70 ? 'border-amber-400 text-amber-500' : 'border-red-400 text-red-500'} mb-4 bg-gray-50`}>
                    <span className="text-3xl font-black">{c.score}</span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">{c.status}</h4>
                  <span className={`text-xs font-semibold ${c.trend.startsWith('+') ? 'text-emerald-500' : 'text-red-500'} mt-1`}>{c.trend} this week</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WEAK TOPIC INTELLIGENCE */}
        {activeMenu === "weak-topics" && (
          <div className="flex flex-col gap-8">
            <PortalHeader title="Weak Topic Intelligence Center" subtitle="Granular drill-down into most failed concepts" />
            <div className="bg-white border border-gray-150 p-8 rounded-3xl shadow-sm">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-wide mb-6">Top Conceptual Deficits (Grade 8 Math)</h3>
              <div className="flex flex-col gap-5">
                {[
                  { topic: "Quadratic Equations (Factoring)", failRate: 45, impact: "High", affected: 18 },
                  { topic: "Trigonometric Ratios", failRate: 32, impact: "Medium", affected: 12 },
                  { topic: "Linear Algebra (Two Variables)", failRate: 28, impact: "Low", affected: 9 }
                ].map((topic, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between items-end mb-1">
                        <span className="text-xs font-bold text-gray-800">{topic.topic}</span>
                        <span className="text-[10px] text-gray-500 font-semibold">{topic.affected} students struggling</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-[#0052FF] h-2.5 rounded-full transition-all duration-1000 ease-out" style={{ width: `${topic.failRate}%` }}></div>
                      </div>
                    </div>
                    <div className="w-16 text-right">
                      <span className="text-xs font-black text-gray-900">{topic.failRate}%</span>
                      <span className="text-[9px] block text-gray-400 uppercase">Fail Rate</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

    </div>
  );
}
