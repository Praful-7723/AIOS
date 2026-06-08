import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
} from "recharts";
import {
  Calendar,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  Activity,
  Award,
  BookOpen,
  BrainCircuit,
  Lightbulb,
  Target,
  User,
  ShieldCheck,
  FileText,
  Star
} from "lucide-react";

// --- DATA ---

const performanceData = [
  { name: "Jan 25", score: 40 },
  { name: "Feb 25", score: 58 },
  { name: "Mar 25", score: 66 },
  { name: "Apr 25", score: 72 },
  { name: "May 25", score: 80 },
  { name: "Jun 25", score: 78 },
];

const benchmarkData = [
  { subject: "Overall", aarav: 78, classAvg: 65, top10: 92 },
  { subject: "Science", aarav: 81, classAvg: 61, top10: 93 },
  { subject: "Mathematics", aarav: 70, classAvg: 58, top10: 85 },
  { subject: "English", aarav: 75, classAvg: 66, top10: 90 },
  { subject: "Social Science", aarav: 77, classAvg: 65, top10: 88 },
];

const competencyData = [
  { name: "Remember", value: 92, color: "#10B981" },
  { name: "Understand", value: 85, color: "#34D399" },
  { name: "Apply", value: 72, color: "#FBBF24" },
  { name: "Analyze", value: 64, color: "#F87171" },
  { name: "Evaluate", value: 58, color: "#EF4444" },
];

const topicMastery = [
  { topic: "Atomic Structure", score: 92, status: "Excellent", color: "bg-emerald-500" },
  { topic: "Chemical Bonding", score: 87, status: "Excellent", color: "bg-emerald-500" },
  { topic: "Thermodynamics", score: 84, status: "Strong", color: "bg-emerald-400" },
  { topic: "Algebra", score: 68, status: "Developing", color: "bg-amber-400" },
  { topic: "Geometry", score: 70, status: "Developing", color: "bg-amber-400" },
  { topic: "Optics", score: 54, status: "Needs Attention", color: "bg-red-500" },
  { topic: "Electrochemistry", score: 71, status: "Developing", color: "bg-amber-400" },
];

const actionPlan = [
  {
    priority: 1,
    focusArea: "Optics",
    target: "80%+",
    actions: ["3 AI-generated practice sets", "Concept revision videos", "Diagnostic quiz weekly"],
    deadline: "14 Days",
    color: "bg-red-500",
  },
  {
    priority: 2,
    focusArea: "Algebra",
    target: "75%+",
    actions: ["2 revision tests", "Formula mastery drill", "Chapter-based worksheets"],
    deadline: "21 Days",
    color: "bg-amber-500",
  },
  {
    priority: 3,
    focusArea: "Consistency",
    target: "85%+",
    actions: ["Daily 10-min practice", "Spaced repetition quizzes", "Weekly progress check"],
    deadline: "Ongoing",
    color: "bg-blue-500",
  },
];

// --- COMPONENTS ---

export default function DetailedStudentReport() {
  return (
    <div className="flex flex-col gap-8 items-center py-8 bg-gray-100 min-h-screen">
      
      {/* PAGE 1 */}
      <div className="w-[800px] h-[1130px] bg-white shadow-xl rounded-sm overflow-hidden flex flex-col relative text-gray-800">
        
        {/* Header */}
        <header className="px-10 pt-10 pb-4 flex justify-between items-end">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0052FF] rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md">
              AI
            </div>
            <div>
              <h2 className="text-[14px] font-black tracking-widest text-[#0052FF] uppercase">AIOS Academy</h2>
              <span className="text-[10px] text-gray-500 font-semibold">Academic Intelligence OS</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 border border-gray-200 rounded-md">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-[11px] font-bold text-gray-600">Academic Year 2025-26</span>
          </div>
        </header>

        {/* Title */}
        <div className="px-10 py-2 mb-2">
          <h1 className="text-3xl font-black text-[#111827] uppercase tracking-wide">Student Progress Report</h1>
          <p className="text-[13px] text-gray-500 font-medium mt-1">Comprehensive Academic Performance & Learning Intelligence</p>
        </div>

        {/* Profile Details (No Photo) */}
        <div className="px-10 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <div className="flex flex-col mb-4">
              <div className="flex items-center justify-between w-full">
                <h3 className="text-2xl font-black text-gray-900">Aarav R.</h3>
                <div className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-emerald-200">
                  Overall Academic Standing: Good Progress
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-start border-t border-gray-100 pt-4">
              <div className="flex gap-8">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold flex items-center gap-1.5"><Award className="w-3.5 h-3.5 text-[#0052FF]" /> Grade</span>
                  <span className="text-sm font-black text-gray-800">Grade 8</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-[#0052FF]" /> Roll No.</span>
                  <span className="text-sm font-black text-gray-800">23</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-[#0052FF]" /> Class</span>
                  <span className="text-sm font-black text-gray-800">8 A</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[#0052FF]" /> Student ID</span>
                  <span className="text-sm font-black text-gray-800">AIOS-25-00023</span>
                </div>
              </div>
            </div>

            <div className="flex gap-12 border-t border-gray-100 mt-4 pt-4 text-[10px]">
              <div>
                <span className="text-gray-400 font-semibold block mb-0.5">Report Generated</span>
                <span className="font-bold text-gray-800">June 7, 2026</span>
              </div>
              <div>
                <span className="text-gray-400 font-semibold block mb-0.5">Assessment Period</span>
                <span className="font-bold text-gray-800">Apr 15 - Jun 7, 2026</span>
              </div>
              <div>
                <span className="text-gray-400 font-semibold block mb-0.5">Generated By</span>
                <span className="font-bold text-gray-800">AIOS Evaluation Engine</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="px-10 mb-6 flex justify-between gap-4">
          {[
            { label: "Overall Performance", value: "78%", sub: "Above school average and steadily improving.", icon: Activity, color: "text-[#0052FF]" },
            { label: "Growth Score", value: "+18%", sub: "Performance improved significantly since previous assessment.", icon: TrendingUp, color: "text-emerald-500" },
            { label: "Academic Risk", value: "Low", sub: "Current performance indicates healthy academic progress.", icon: ShieldCheck, color: "text-emerald-500" },
            { label: "Readiness Index", value: "82%", sub: "Prepared for upcoming curriculum requirements.", icon: BrainCircuit, color: "text-purple-600" },
            { label: "Percentile", value: "72nd", sub: "Performing better than 72% of students in the same grade.", icon: Award, color: "text-amber-500" },
          ].map((stat, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-center p-3 border border-gray-100 rounded-xl shadow-sm bg-white text-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${stat.color} bg-gray-50 border border-gray-100`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <span className="text-[8px] uppercase tracking-wider font-bold text-gray-500 mb-1">{stat.label}</span>
              <span className="text-xl font-black mt-1 mb-1">{stat.value}</span>
              <span className="text-[8.5px] text-gray-400 font-semibold leading-snug">{stat.sub}</span>
            </div>
          ))}
        </div>

        {/* Middle Section: Health Score & Strengths */}
        <div className="px-10 mb-6 grid grid-cols-2 gap-6">
          {/* Health Score */}
          <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white flex flex-col items-center">
            <h4 className="text-[10px] uppercase font-bold text-gray-500 mb-6 w-full">Academic Health Score</h4>
            
            <div className="relative w-40 h-40 flex items-center justify-center mb-4">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f3f4f6" strokeWidth="12" />
                <circle 
                  cx="50" cy="50" r="40" fill="transparent" 
                  stroke="#10B981" strokeWidth="12" 
                  strokeDasharray={`${78 * 2.51} 251`} 
                  strokeLinecap="round" 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center mt-2">
                <span className="text-4xl font-black text-gray-900 leading-none">78</span>
                <span className="text-[10px] text-gray-400 font-bold mt-1">/100</span>
                <span className="text-sm font-bold text-emerald-500 mt-2">Good</span>
              </div>
            </div>
            
            <p className="text-[10px] text-gray-500 text-center font-medium px-4 mt-2">
              This score reflects overall consistency, mastery, and assessment performance.
            </p>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="flex flex-col gap-4">
            <div className="border border-gray-200 rounded-xl p-4 shadow-sm bg-white flex-1">
              <h4 className="text-[10px] uppercase font-bold text-emerald-600 mb-3 flex items-center gap-2">
                <Award className="w-3.5 h-3.5" /> Top Strengths
              </h4>
              <div className="flex flex-col gap-2.5">
                {[
                  { name: "Atomic Structure", score: "92%", desc: "Excellent understanding of core concepts and applications." },
                  { name: "Chemical Bonding", score: "87%", desc: "Strong conceptual knowledge with very few recurring mistakes." },
                  { name: "Thermodynamics", score: "84%", desc: "Consistent performance in theoretical and applied questions." }
                ].map((s, i) => (
                  <div key={i} className="flex flex-col text-sm border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <div className="flex items-center gap-2 text-gray-700 font-semibold">
                        <span className="text-gray-400 font-medium w-3">{i + 1}</span> {s.name}
                      </div>
                      <span className="font-bold text-emerald-500">{s.score}</span>
                    </div>
                    <span className="text-[9px] text-gray-500 font-medium leading-snug pl-5">{s.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-4 shadow-sm bg-white flex-1">
              <h4 className="text-[10px] uppercase font-bold text-amber-500 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5" /> Growth Opportunities
              </h4>
              <div className="flex flex-col gap-2.5">
                {[
                  { name: "Optics", score: "54%", color: "text-red-500", desc: "Requires additional practice and concept reinforcement." },
                  { name: "Algebra", score: "68%", color: "text-amber-500", desc: "Improvement needed in formula application and problem solving." },
                  { name: "Geometry", score: "70%", color: "text-amber-500", desc: "Review foundational theorems to build confidence." }
                ].map((s, i) => (
                  <div key={i} className="flex flex-col text-sm border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <div className="flex items-center gap-2 text-gray-700 font-semibold">
                        <span className="text-gray-400 font-medium w-3">{i + 1}</span> {s.name}
                      </div>
                      <span className={`font-bold ${s.color}`}>{s.score}</span>
                    </div>
                    <span className="text-[9px] text-gray-500 font-medium leading-snug pl-5">{s.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trend & AI Summary */}
        <div className="px-10 flex gap-6 mb-6">
          {/* Trend Chart */}
          <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white flex-[3]">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-[10px] uppercase font-bold text-gray-500">Performance Growth Trend</h4>
              <span className="text-[10px] font-semibold text-gray-400">Last 6 Assessments ▾</span>
            </div>
            
            <div className="h-[140px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#6B7280' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#6B7280' }} domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} />
                  <Tooltip cursor={{ stroke: '#f3f4f6', strokeWidth: 2 }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Line type="monotone" dataKey="score" stroke="#0052FF" strokeWidth={2.5} dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#0052FF' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-4 flex items-start gap-2 bg-[#0052FF]/5 p-3 rounded-lg border border-[#0052FF]/10">
              <TrendingUp className="w-4 h-4 text-[#0052FF] mt-0.5 shrink-0" />
              <p className="text-[10px] font-bold text-[#0052FF] leading-snug">
                Performance increased from 40% to 78% across the last six assessments. <br/>
                <span className="text-gray-600 font-semibold">The student demonstrates consistent improvement with no major learning regressions.</span>
              </p>
            </div>
          </div>

          {/* AI Insight Summary */}
          <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white flex-[2] flex flex-col justify-between">
            <div>
              <h4 className="text-[10px] uppercase font-bold text-[#0052FF] mb-3 flex items-center gap-2">
                <BrainCircuit className="w-4 h-4" /> AI Insight Summary
              </h4>
              <p className="text-[11.5px] leading-relaxed text-gray-700 font-medium">
                Aarav demonstrates strong conceptual understanding in Science, particularly in Atomic Structure and Chemical Bonding. Performance has improved steadily throughout the term, indicating positive learning habits. Optics and Algebra require additional focus, but the student shows strong potential for improvement with targeted practice.
              </p>
            </div>
            
            <div className="bg-[#111827] rounded-xl p-4 mt-4 shadow-md border border-gray-800">
              <h5 className="text-[9px] uppercase font-black text-white mb-2 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Key Takeaway
              </h5>
              <p className="text-[11px] text-gray-300 font-medium leading-relaxed">
                Aarav is progressing well and remains above the class average. Continued focus on Optics and Algebra over the next few weeks is likely to result in significant performance gains.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto px-10 py-4 border-t border-gray-100 flex justify-between items-center text-[9px] text-gray-400 font-bold uppercase">
          <span>AIOS Academy | Confidential & Proprietary</span>
          <span>Page 1 of 2</span>
        </div>

      </div>

      {/* PAGE 2 */}
      <div className="w-[800px] h-[1130px] bg-white shadow-xl rounded-sm overflow-hidden flex flex-col relative text-gray-800">
        
        {/* Header */}
        <header className="px-10 pt-10 pb-4 flex justify-between items-end border-b border-gray-100">
          <div>
            <h1 className="text-2xl font-black text-[#111827] uppercase tracking-wide flex items-center gap-3">
              <Activity className="w-6 h-6 text-[#0052FF]" /> Learning Intelligence Report
            </h1>
            <p className="text-[12px] text-gray-500 font-medium mt-1 ml-9">Detailed Analytics & Insights</p>
          </div>
          <div className="text-right">
            <span className="text-[12px] font-bold text-[#0052FF]">Student: Aarav R.</span>
          </div>
        </header>

        {/* Topic Mastery Heatmap */}
        <div className="px-10 py-6 border-b border-gray-100">
          <h4 className="text-[10px] uppercase font-bold text-[#0052FF] mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4" /> Topic Mastery Heatmap
          </h4>
          
          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-[2fr_3fr_1fr_1fr] bg-gray-50 p-3 text-[9px] uppercase font-black text-gray-500 border-b border-gray-200">
              <span>Topic</span>
              <span>Mastery Level</span>
              <span className="text-center">Score</span>
              <span className="text-center">Status</span>
            </div>
            <div className="flex flex-col divide-y divide-gray-100">
              {topicMastery.map((item, i) => (
                <div key={i} className="grid grid-cols-[2fr_3fr_1fr_1fr] items-center p-3 text-sm">
                  <span className="font-semibold text-gray-700">{item.topic}</span>
                  <div className="pr-12">
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.score}%` }} />
                    </div>
                  </div>
                  <span className="text-center font-bold text-gray-900">{item.score}%</span>
                  <div className="flex justify-center">
                    <span className={`text-[10px] px-2 py-1 rounded-md font-bold
                      ${item.status === 'Excellent' ? 'bg-emerald-100 text-emerald-700' : ''}
                      ${item.status === 'Strong' ? 'bg-emerald-50 text-emerald-600' : ''}
                      ${item.status === 'Developing' ? 'bg-amber-100 text-amber-700' : ''}
                      ${item.status === 'Needs Attention' ? 'bg-red-100 text-red-700' : ''}
                    `}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-6 mt-4 justify-center text-[10px] font-bold text-gray-500">
            <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500"/> 90-100% Excellent</div>
            <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-emerald-400"/> 75-89% Strong</div>
            <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-amber-400"/> 60-74% Developing</div>
            <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500"/> Below 60% Needs Attention</div>
          </div>
          <div className="mt-4 bg-[#0052FF]/5 p-3 rounded-lg border border-[#0052FF]/10 text-[10px] font-bold text-[#0052FF] text-center">
            <span className="uppercase tracking-wider text-[8.5px] font-black text-[#0052FF]/80 block mb-0.5">Interpretation</span>
            Science concepts show strong mastery while Optics requires additional reinforcement.
          </div>
        </div>

        {/* Charts Section */}
        <div className="px-10 py-6 grid grid-cols-2 gap-6 border-b border-gray-100">
          {/* Benchmark Comparison */}
          <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white">
            <h4 className="text-[10px] uppercase font-bold text-[#0052FF] mb-6 flex items-center gap-2">
              <Award className="w-4 h-4" /> Benchmark Comparison
            </h4>
            
            {/* Custom Legend */}
            <div className="flex items-center gap-4 text-[9px] font-bold text-gray-500 mb-6 uppercase tracking-wider">
              <div className="flex items-center gap-1.5"><div className="w-3 h-1.5 bg-[#0052FF] rounded-sm"/> Aarav R.</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-1.5 bg-gray-300 rounded-sm"/> Class Average</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-1.5 bg-emerald-500 rounded-sm"/> Top 10% in Grade</div>
            </div>

            <div className="h-[200px] w-full relative">
               <ResponsiveContainer width="100%" height="100%">
                <BarChart data={benchmarkData} layout="vertical" margin={{ top: 0, right: 30, left: 30, bottom: 0 }} barSize={6} barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis dataKey="subject" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#4B5563', fontWeight: 600 }} width={80} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px' }} />
                  <Bar dataKey="aarav" fill="#0052FF" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="classAvg" fill="#D1D5DB" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="top10" fill="#10B981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
              {/* X Axis Custom Labels below chart */}
              <div className="absolute bottom-[-20px] left-[80px] right-[30px] flex justify-between text-[9px] text-gray-400 font-bold">
                 <span>0</span>
                 <span>20</span>
                 <span>40</span>
                 <span>60</span>
                 <span>80</span>
                 <span>100</span>
              </div>
              <div className="absolute bottom-[-35px] w-full text-center text-[10px] text-gray-500 font-semibold">
                Score (%)
              </div>
            </div>

            <div className="mt-12 bg-[#0052FF]/5 p-3 rounded-lg border border-[#0052FF]/10 text-[10px] font-bold text-[#0052FF] text-center">
              <span className="uppercase tracking-wider text-[8.5px] font-black text-[#0052FF]/80 block mb-0.5">Interpretation</span>
              Student performs above class average across all major subjects.
            </div>
          </div>

          {/* Competency Analysis */}
          <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white flex flex-col relative">
            <h4 className="text-[10px] uppercase font-bold text-[#0052FF] mb-2 flex items-center gap-2">
              <Target className="w-4 h-4" /> Competency Analysis
            </h4>
            
            <div className="flex-1 flex flex-col items-center justify-center relative min-h-[160px]">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="text-center mt-[-10px]">
                   <span className="block text-[8px] font-black text-gray-400 uppercase tracking-widest">Competency</span>
                   <span className="block text-[11px] font-black text-gray-800 uppercase tracking-widest mt-0.5">Scores</span>
                 </div>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={competencyData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={4}
                  >
                    {competencyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip cursor={false} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 gap-2 mt-2 px-8">
              {competencyData.map((comp, i) => (
                <div key={i} className="flex justify-between items-center text-[11px]">
                   <div className="flex items-center gap-2 font-bold text-gray-600">
                     <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: comp.color }} />
                     {comp.name}
                   </div>
                   <span className="font-black text-gray-900">{comp.value}%</span>
                </div>
              ))}
            </div>
            <div className="mt-4 bg-[#0052FF]/5 p-3 rounded-lg border border-[#0052FF]/10 text-[10px] font-bold text-[#0052FF] text-center">
              <span className="uppercase tracking-wider text-[8.5px] font-black text-[#0052FF]/80 block mb-0.5">Interpretation</span>
              Knowledge retention is strong, while higher-order evaluation skills require further development.
            </div>
          </div>
        </div>

        {/* Forecast & Action Plan */}
        <div className="px-10 py-6 flex-1 flex flex-col gap-6">
          
          {/* Growth Forecast */}
          <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white">
            <h4 className="text-[10px] uppercase font-bold text-[#0052FF] mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Growth Forecast
            </h4>
            
            <div className="flex justify-between items-center text-center">
              <div>
                <span className="block text-[10px] font-bold text-gray-500 mb-1">Current Average</span>
                <span className="block text-2xl font-black text-gray-900">78%</span>
              </div>
              <div className="text-gray-300">⟶</div>
              <div>
                <span className="block text-[10px] font-bold text-gray-500 mb-1">Projected Average</span>
                <span className="block text-2xl font-black text-gray-900">84%</span>
                <span className="block text-[10px] font-bold text-emerald-500">(+6%)</span>
              </div>
              <div className="w-px h-10 bg-gray-200 mx-2" />
              <div>
                <span className="block text-[10px] font-bold text-gray-500 mb-1">Confidence Level</span>
                <span className="block text-lg font-black text-emerald-500">High</span>
                <span className="block text-[10px] font-bold text-gray-400">(80%)</span>
              </div>
              <div className="w-px h-10 bg-gray-200 mx-2" />
              <div>
                <span className="block text-[10px] font-bold text-gray-500 mb-1">Target Range</span>
                <span className="block text-lg font-black text-gray-900">82% - 88%</span>
              </div>
              <div className="w-px h-10 bg-gray-200 mx-2" />
              <div>
                <span className="block text-[10px] font-bold text-gray-500 mb-1">Risk Level</span>
                <span className="flex items-center justify-center gap-1 text-lg font-black text-emerald-500"><ShieldCheck className="w-4 h-4" /> Low</span>
              </div>
            </div>
            
            <div className="mt-4 bg-[#0052FF]/5 p-3 rounded-lg border border-[#0052FF]/10 text-[10px] font-bold text-[#0052FF] text-center">
              <span className="uppercase tracking-wider text-[8.5px] font-black text-[#0052FF]/80 block mb-0.5">Interpretation</span>
              Current trajectory suggests performance may improve to 84% in the next assessment cycle.
            </div>
          </div>

          {/* AI Recommended Action Plan */}
          <div className="flex-1 flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-red-500 mb-3 flex items-center gap-2">
              <Target className="w-4 h-4" /> AI Recommended Action Plan
            </h4>
            
            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm flex-1 flex flex-col">
              <div className="grid grid-cols-[1fr_2fr_1.5fr_4fr_1.5fr] bg-gray-50 p-3 text-[9px] uppercase font-black text-gray-500 border-b border-gray-200">
                <span className="text-center">Priority</span>
                <span>Focus Area</span>
                <span>Target</span>
                <span>Recommended Actions</span>
                <span>Deadline</span>
              </div>
              <div className="flex flex-col divide-y divide-gray-100 flex-1 bg-white">
                {actionPlan.map((plan, i) => (
                  <div key={i} className="grid grid-cols-[1fr_2fr_1.5fr_4fr_1.5fr] items-center p-3 text-sm flex-1">
                    <div className="flex justify-center">
                      <div className={`w-6 h-6 rounded flex items-center justify-center text-white font-black text-[11px] shadow-sm ${plan.color}`}>
                        {plan.priority}
                      </div>
                    </div>
                    <span className="font-bold text-gray-800">{plan.focusArea}</span>
                    <span className="font-bold text-gray-600">{plan.target}</span>
                    <ul className="text-[10px] font-semibold text-gray-600 list-disc pl-4 space-y-1">
                      {plan.actions.map((act, idx) => (
                        <li key={idx}>{act}</li>
                      ))}
                    </ul>
                    <span className={`font-black text-[11px] ${plan.color.replace('bg-', 'text-')}`}>
                      {plan.deadline}
                    </span>
                  </div>
                ))}
              </div>
              <div className="bg-emerald-50 p-2.5 border-t border-emerald-100 flex justify-center items-center gap-2 text-[9.5px] font-bold text-emerald-700">
                <Star className="w-3.5 h-3.5 fill-emerald-500" />
                Consistent, focused practice on high-impact topics will unlock your next performance level.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto px-10 py-4 border-t border-gray-100 flex justify-between items-center text-[9px] text-gray-400 font-bold uppercase">
          <span>AIOS Academy | Confidential & Proprietary</span>
          <span>Page 2 of 2</span>
        </div>

      </div>
    </div>
  );
}
