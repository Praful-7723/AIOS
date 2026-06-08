import React, { useState } from "react";
import { useDatabase } from "../../context/DatabaseContext";
import { generateComprehensiveReport } from "../../utils/pdfExport";
import PortalHeader from "../ui/PortalHeader";
import { 
  Users, 
  TrendingUp, 
  Layers, 
  Sparkles, 
  User, 
  LogOut, 
  Printer, 
  CheckCircle,
  Edit,
  Activity,
  Target,
  Clock,
  PlusCircle,
  BarChart2
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import ReportCenter from "../ui/ReportCenter";

interface ManagementPortalProps {
  onLogout: () => void;
}

export default function ManagementPortal({ onLogout }: ManagementPortalProps) {
  const { 
    submissions, 
    assessments, 
    profiles, 
    updateProfile 
  } = useDatabase();

  const managementProf = profiles.management;
  const [activeMenu, setActiveMenu] = useState<
    "dashboard" | "onboarding" | "velocity" | "weak-topics" | "health" | "timeline" | "intelligence" | "comparative" | "reports" | "recommendations" | "profile"
  >("dashboard");
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  // Profile Edit State
  const [profileForm, setProfileForm] = useState({
    name: managementProf?.name || "",
    institution: managementProf?.institution || ""
  });
  const [editMode, setEditMode] = useState(false);

  // Computations based on real DB
  const totalSubmissions = submissions.length;
  const overallAvg = totalSubmissions > 0
    ? Math.round(submissions.reduce((acc, s) => acc + s.score, 0) / totalSubmissions)
    : 78;

  // Management comparative datasets
  const departmentAverages = [
    { name: "Science Department", avg: 85, students: 120, trend: "+5.4%" },
    { name: "Mathematics Department", avg: overallAvg, students: 150, trend: "+4.2%" },
    { name: "Language Department", avg: 76, students: 110, trend: "+1.2%" },
    { name: "Humanities Department", avg: 72, students: 90, trend: "-0.8%" }
  ];

  const termsComparison = [
    { term: "Term 1 (2025-26)", avg: 72, activeExams: 8 },
    { term: "Term 2 (2025-26)", avg: 75, activeExams: 12 },
    { term: "Term 3 (2026-27)", avg: overallAvg, activeExams: assessments.length }
  ];

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile("management", profileForm);
    setEditMode(false);
  };
  // Print logic using unified utility
  const triggerPDFExport = (title: string) => {
    generateComprehensiveReport(title, assessments, submissions, {
      userRole: "management"
    });
  };

  return (
    <div className="w-full min-h-screen bg-[#F7F7F7] flex text-left font-sans">
      
      {/* ────────────────────────────────────────────────────────
          SIDEBAR NAVIGATION
          ──────────────────────────────────────────────────────── */}
      <aside className="w-64 bg-[#121214] text-white flex flex-col justify-between p-6 shrink-0 relative">
        <div className="flex flex-col gap-8">
          
          {/* Logo & Role Indicator */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#0052FF]" />
              </div>
              <span className="text-sm font-black tracking-widest uppercase">AIOS Portal</span>
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black text-gray-555 bg-white/5 border border-white/10 rounded px-2.5 py-1 text-center">
              Management Board
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {[
              { id: "dashboard", label: "Executive Dashboard", icon: Users },
              { id: "onboarding", label: "School Setup Wizard", icon: PlusCircle },
              { id: "velocity", label: "Learning Velocity", icon: TrendingUp },
              { id: "weak-topics", label: "Weak Topic Intel", icon: Target },
              { id: "health", label: "Academic Health", icon: Activity },
              { id: "timeline", label: "Activity Timeline", icon: Clock },
              { id: "intelligence", label: "AI Insights Center", icon: Layers },
              { id: "comparative", label: "Comparative Analytics", icon: TrendingUp },
              { id: "reports", label: "Strategic Reports", icon: BarChart2 },
              { id: "profile", label: "Profile", icon: User },
            ].map((menu) => {
              const Icon = menu.icon;
              const isActive = activeMenu === menu.id;
              return (
                <button
                  key={menu.id}
                  onClick={() => { setActiveMenu(menu.id as any); setSelectedReport(null); }}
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
              AB
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white block">{managementProf?.name}</span>
              <span className="text-[8px] text-gray-500 block">Apex Board &bull; Active</span>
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
          MAIN WORKSPACE VIEWPORT
          ──────────────────────────────────────────────────────── */}
      <main className="flex-1 p-8 overflow-y-auto max-w-[1180px]">
        
        {/* 1. EXECUTIVE DASHBOARD */}
        {activeMenu === "dashboard" && (
          <div className="flex flex-col gap-8">
            <PortalHeader 
              title="School Performance Command Center" 
              subtitle={`Welcome back, ${managementProf?.name} • Apex Board`} 
            />

            {/* Overview cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { lbl: "Total Students Mapped", val: "185 pupils", detail: "Active standard cohorts", color: "text-gray-900" },
                { lbl: "Total Teacher Registry", val: "12 Educators", detail: "SSO Active Synced", color: "text-gray-900" },
                { lbl: "Global Academic performance", val: `${overallAvg}%`, detail: "Multi-school average", color: "text-emerald-600" },
                { lbl: "YoY growth scale", val: managementProf?.overallRating || "+0.0%", detail: "Assessment metrics", color: "text-[#0052FF]" }
              ].map((card, idx) => (
                <div key={idx} className="bg-white border border-gray-150 p-5 rounded-2xl shadow-sm">
                  <span className="text-[9px] uppercase font-bold text-gray-400 block tracking-wider mb-2">{card.lbl}</span>
                  <strong className={`text-2xl font-black block leading-none ${card.color}`}>{card.val}</strong>
                  <span className="text-[8.5px] text-gray-400 font-semibold block mt-1">{card.detail}</span>
                </div>
              ))}
            </div>

            {/* Strategic brief card */}
            <div className="bg-white border border-gray-150 p-5 rounded-3xl shadow-sm flex flex-col gap-3 text-left">
              <span className="text-[10px] uppercase font-black tracking-widest text-[#0052FF] block">Oversight recommendations summary</span>
              <div className="border-l-4 border-gray-900 pl-4 py-2 bg-gray-900/5 rounded-r-xl">
                <p className="text-[11.5px] leading-relaxed text-gray-600 font-semibold">
                  "Longitudinal analytics trace massive institution efficiency increments due to AIOS deployment. Faculty assessment compilation prep labor has dropped by 80%, corresponding to 10+ saved educator prep hours class-wide."
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. ACADEMIC INTELLIGENCE */}
        {activeMenu === "intelligence" && (
          <div className="flex flex-col gap-6 text-left">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Department Performance intelligence</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Cross-department syllabus aggregates and growth curves</p>
            </div>

            <div className="bg-white border border-gray-150 rounded-3xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Department Name</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Students Assigned</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Weekly Growth</th>
                      <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Mastery Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {departmentAverages.map((dept, i) => (
                      <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 text-[11px] font-extrabold uppercase text-gray-900">{dept.name}</td>
                        <td className="p-4 text-[11px] text-gray-600">{dept.students} Pupils</td>
                        <td className="p-4 text-[11px] text-gray-600">{dept.trend}</td>
                        <td className="p-4 text-[11px] font-black text-[#0052FF]">{dept.avg}% Mastery</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. COMPARATIVE ANALYTICS */}
        {activeMenu === "comparative" && (
          <div className="flex flex-col gap-8 text-left">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Multi-Term comparative grids</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Longitudinal review contrasting class term scores across consecutive years</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Term comparison list */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm flex flex-col justify-between min-h-[300px]">
                <div>
                  <span className="text-[10px] uppercase font-black text-gray-400 block mb-3">Historical Averages comparison</span>
                </div>

                <div className="flex flex-col gap-4">
                  {termsComparison.map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-1">
                      <div className="flex justify-between items-center text-[10.5px] font-bold text-gray-700">
                        <span>{item.term}</span>
                        <span className="text-[#0052FF]">{item.avg}% ({item.activeExams} Exams)</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#0052FF]" style={{ width: `${item.avg}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Institution performance curve SVG */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm min-h-[300px] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-black text-gray-400 block mb-3">Overall performance trends</span>
                </div>
                
                <div className="h-44 w-full flex items-end">
                  <svg viewBox="0 0 100 45" className="w-full h-full overflow-visible">
                    <line x1="0" y1="10" x2="100" y2="10" stroke="#F1F5F9" strokeWidth="0.5" />
                    <line x1="0" y1="20" x2="100" y2="20" stroke="#F1F5F9" strokeWidth="0.5" />
                    <line x1="0" y1="35" x2="100" y2="35" stroke="#F1F5F9" strokeWidth="0.5" />
                    <path d="M 5,38 L 45,28 L 95,8" fill="none" stroke="#0052FF" strokeWidth="2" strokeLinecap="round" />
                    <text x="5" y="44" fontSize="3" fontWeight="bold" textAnchor="middle" fill="#9CA3AF">2024-25</text>
                    <text x="45" y="44" fontSize="3" fontWeight="bold" textAnchor="middle" fill="#9CA3AF">2025-26</text>
                    <text x="95" y="44" fontSize="3" fontWeight="bold" textAnchor="middle" fill="#9CA3AF">2026-27</text>
                  </svg>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 4. STRATEGIC REPORTS */}
        {activeMenu === "reports" && !selectedReport && (
          <ReportCenter 
            role="management"
            title="Board Strategic Reports"
            subtitle="Review, preview, and download institutional growth briefings"
            reports={assessments.filter(a => a.status !== "Draft").map((a) => ({
              id: a.id,
              name: a.title,
              date: new Date(a.dateAssigned).toLocaleDateString(),
              author: "System Engine",
              type: "academic" as const,
              status: "ready" as const
            }))}
            onPreview={(id) => setSelectedReport(id)}
            onDownload={(_id) => triggerPDFExport("AIOS Executive Board Report")}
          />
        )}

        {activeMenu === "reports" && selectedReport && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
              <button onClick={() => setSelectedReport(null)} className="text-gray-500 hover:text-gray-900 text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors">
                &larr; Back to Report Center
              </button>
              <button onClick={() => triggerPDFExport("AIOS Executive Board Report")} className="bg-[#0052FF] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#0040D0] transition-colors cursor-pointer flex items-center gap-2 shadow-sm">
                <Printer className="w-3.5 h-3.5" />
                Export PDF
              </button>
            </div>
            
            <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-sm">
              <div className="border-b-2 border-gray-900 pb-4 mb-8 flex justify-between items-end">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Institution Executive Report</h1>
                  <p className="text-xs font-bold text-gray-400 mt-1 uppercase">District-Wide Operational Intelligence</p>
                </div>
                <div className="text-right">
                  <div className="bg-gray-100 text-gray-900 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider mb-1 inline-block">Management Profile</div>
                  <div className="text-sm font-black text-gray-900">{managementProf?.name}</div>
                  <div className="text-[10px] font-bold text-gray-500">{managementProf?.institution}</div>
                </div>
              </div>

              {/* KPI GRID */}
              <div className="grid grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Global Average", value: "75.2%", color: "text-gray-900" },
                  { label: "Total Schools", value: "12", color: "text-gray-900" },
                  { label: "Total Students", value: "14,500", color: "text-gray-900" },
                  { label: "YOY Growth", value: "+8.4%", color: "text-emerald-500" }
                ].map((k, i) => (
                  <div key={i} className="bg-gray-50 border border-gray-100 p-4 rounded-xl">
                    <div className="text-[9px] uppercase font-black text-gray-400 tracking-wider mb-1">{k.label}</div>
                    <div className={`text-2xl font-black ${k.color}`}>{k.value}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-8">
                <div className="col-span-2 flex flex-col gap-8">
                  {/* Heatmap (Simulated via BarChart with color cells) */}
                  <div>
                    <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-gray-900 rounded-sm"></div>Cross-Institution Performance Matrix</h3>
                    <div className="h-56 w-full border border-gray-100 rounded-xl p-4 bg-gray-50/50">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'Apex Intl', avg: 94 },
                          { name: 'Apex Global', avg: 88 },
                          { name: 'Apex North', avg: 82 },
                          { name: 'Apex South', avg: 75 },
                          { name: 'Apex East', avg: 68 }
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#6B7280', fontWeight: 700}} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#6B7280', fontWeight: 700}} dx={-10} domain={[50, 100]} />
                          <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}} />
                          <Bar dataKey="avg" radius={[4,4,0,0]}>
                            {
                              [94, 88, 82, 75, 68].map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry > 80 ? '#10B981' : entry > 70 ? '#F59E0B' : '#EF4444'} />
                              ))
                            }
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Global Trajectory */}
                    <div>
                      <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-gray-900 rounded-sm"></div>Global Trajectory</h3>
                      <div className="h-48 w-full border border-gray-100 rounded-xl p-4 bg-gray-50/50">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={[
                            { name: 'Q1', avg: 72 },
                            { name: 'Q2', avg: 73.5 },
                            { name: 'Q3', avg: 74.8 },
                            { name: 'Q4', avg: 75.2 }
                          ]}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#6B7280', fontWeight: 700}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#6B7280', fontWeight: 700}} dx={-10} domain={[60, 80]} />
                            <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}} />
                            <Area type="monotone" dataKey="avg" stroke="#111827" strokeWidth={3} fillOpacity={0.05} fill="#111827" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Health Doughnut */}
                    <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl text-center flex flex-col items-center">
                      <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-wider mb-2">Health Index</h3>
                      <div className="h-32 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={[ {name: 'Optimal', value: 85}, {name: 'Warning', value: 15} ]} cx="50%" cy="50%" innerRadius={35} outerRadius={50} paddingAngle={0} dataKey="value" stroke="none">
                              <Cell fill="#0052FF" />
                              <Cell fill="#F3F4F6" />
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-2xl font-black text-gray-900">
                          85%
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  {/* AI Strategic Intelligence */}
                  <div className="bg-gray-900 text-white p-6 rounded-2xl flex-1 flex flex-col shadow-lg border border-gray-800">
                    <h3 className="text-[11px] font-black text-white uppercase tracking-wider mb-6 flex items-center gap-2"><Sparkles className="w-3.5 h-3.5 text-amber-400" /> Board Intelligence</h3>
                    <div className="flex flex-col gap-5">
                      <div>
                        <div className="text-[9px] uppercase font-black text-emerald-400 mb-1.5 tracking-wider">Strategic Insights</div>
                        <ul className="text-[11px] text-gray-300 font-medium leading-relaxed list-disc pl-3 flex flex-col gap-1">
                          <li>Apex International Campus continues to outperform the district average by 12%.</li>
                          <li>STEM subjects show consistent upward mobility across 80% of institutions.</li>
                        </ul>
                      </div>
                      <div>
                        <div className="text-[9px] uppercase font-black text-red-400 mb-1.5 tracking-wider">Systemic Risks</div>
                        <ul className="text-[11px] text-gray-300 font-medium leading-relaxed list-disc pl-3 flex flex-col gap-1">
                          <li>Apex East Valley campus showing severe decline in humanities scores.</li>
                          <li>District-wide weakness identified in advanced physics modules.</li>
                        </ul>
                      </div>
                      <div className="mt-auto pt-5 border-t border-gray-800">
                        <div className="text-[9px] uppercase font-black text-blue-400 mb-1.5 tracking-wider">Recommendations</div>
                        <p className="text-[11px] text-gray-300 font-medium leading-relaxed">Transfer successful STEM curriculum methodologies from Apex International to Apex East Valley. Invest in specialized physics training workshops for district educators. Consider expanding the advanced mathematics program.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. AI RECOMMENDATIONS */}
        {activeMenu === "recommendations" && (
          <div className="flex flex-col gap-6 text-left">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Board Strategic AI Recommendations</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Multi-school insights dynamically generated from student performance curves</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Mathematics Intervention required", desc: "Grade 7 and 8 Algebra scores fall below target board thresholds (61%). Suggest launching dynamic diagnostic recover blocks immediately.", icon: Sparkles },
                { title: "Science Performance curves excel", desc: "Physics and Chemistry performance exceeds expectation across all sections. Suggest syncing board competencies keys to next term syllabus plans.", icon: CheckCircle }
              ].map((rec, i) => (
                <div key={i} className="p-5 border border-[#0052FF]/20 bg-[#0052FF]/5 rounded-3xl flex flex-col gap-3 justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#0052FF] shrink-0" />
                    <strong className="text-xs font-black text-gray-900 uppercase">{rec.title}</strong>
                  </div>
                  <p className="text-[11px] leading-relaxed text-gray-600 font-semibold">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. PROFILE */}
        {activeMenu === "profile" && (
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Board Registry Settings</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Configure profile details and login board configurations</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
              
              {/* Photo Card */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm text-center flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/20 flex items-center justify-center text-xl font-black text-[#0052FF]">
                  AB
                </div>
                <div>
                  <h4 className="text-sm font-black text-gray-900 uppercase">{managementProf?.name}</h4>
                  <span className="text-[10px] text-gray-550 font-semibold block">{managementProf?.institution}</span>
                </div>

                <div className="w-full border-t border-gray-100 pt-4 text-left flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10.5px]">
                    <span className="text-gray-400 font-bold uppercase">System Auth Role:</span>
                    <span className="font-extrabold text-[#0052FF] uppercase">Management</span>
                  </div>
                  <div className="flex justify-between items-center text-[10.5px]">
                    <span className="text-gray-400 font-bold uppercase">Login Email:</span>
                    <span className="font-semibold text-gray-800">{managementProf?.email}</span>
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
                      <Edit className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  )}
                </div>

                {editMode ? (
                  <form onSubmit={handleProfileSave} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-500">Board Representative Name</label>
                        <input 
                          type="text" 
                          required
                          value={profileForm.name}
                          onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                          className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0052FF] text-xs font-bold bg-[#FFFFFF]/50"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-550">Group Affiliation</label>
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
                      <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Apex Group Affiliation</span>
                      <strong className="text-sm font-black text-gray-900 uppercase">{managementProf?.institution}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Active school units</span>
                      <strong className="text-sm font-black text-gray-900">{managementProf?.totalSchools} Districts Synced</strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Database Auth</span>
                      <strong className="text-sm font-black text-[#0052FF]">Granted (Global Board level)</strong>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* SCHOOL SETUP WIZARD */}
        {activeMenu === "onboarding" && (
          <div className="flex flex-col gap-8">
            <PortalHeader title="School Onboarding Wizard" subtitle="Configure a new school unit in 5 easy steps" />
            <div className="bg-white border border-gray-150 p-8 rounded-3xl shadow-sm">
              <div className="flex items-center justify-between mb-8 relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 -z-10"></div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-1 bg-[#0052FF] -z-10"></div>
                
                {[
                  { step: 1, name: "Institution", active: false, done: true },
                  { step: 2, name: "Curriculum", active: true, done: false },
                  { step: 3, name: "Staff Import", active: false, done: false },
                  { step: 4, name: "Student Roster", active: false, done: false },
                  { step: 5, name: "Go Live", active: false, done: false },
                ].map((s, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 bg-white px-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm border-2 ${s.done ? 'bg-[#0052FF] border-[#0052FF] text-white' : s.active ? 'border-[#0052FF] text-[#0052FF] bg-white' : 'border-gray-200 text-gray-400 bg-gray-50'}`}>
                      {s.done ? <CheckCircle className="w-5 h-5" /> : s.step}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${s.active ? 'text-[#0052FF]' : s.done ? 'text-gray-900' : 'text-gray-400'}`}>{s.name}</span>
                  </div>
                ))}
              </div>

              <div className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50">
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-wide mb-4">Step 2: Define Curriculum Map</h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-white border border-[#0052FF]/30 rounded-xl cursor-pointer ring-1 ring-[#0052FF] shadow-sm">
                    <h4 className="font-bold text-gray-900">Standard K-12 Setup</h4>
                    <p className="text-[11px] text-gray-500 mt-1">Pre-loads standard subjects (Math, Science, English) across 12 grades.</p>
                  </div>
                  <div className="p-4 bg-white border border-gray-200 rounded-xl cursor-pointer hover:border-gray-300">
                    <h4 className="font-bold text-gray-900">Custom IB/IGCSE Map</h4>
                    <p className="text-[11px] text-gray-500 mt-1">Start with a blank slate to define custom curriculum pathways.</p>
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <button className="bg-white border border-gray-200 text-gray-600 px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-gray-50 cursor-pointer">Back</button>
                  <button className="bg-[#0052FF] text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-[#0040D0] cursor-pointer shadow-sm">Continue to Staff Import</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LEARNING VELOCITY */}
        {activeMenu === "velocity" && (
          <div className="flex flex-col gap-8">
            <PortalHeader title="Learning Velocity Dashboard" subtitle="Analyze student improvement curves over time" />
            <div className="bg-white border border-gray-150 p-8 rounded-3xl shadow-sm">
               <div className="flex justify-between items-end mb-8">
                 <div>
                   <h3 className="text-3xl font-black text-emerald-500">+14.2%</h3>
                   <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Average Cohort Velocity (30 Days)</span>
                 </div>
                 <div className="flex gap-2">
                   <span className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border border-emerald-100">Apex High School</span>
                   <span className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border border-gray-200">Grade 10</span>
                 </div>
               </div>
               
               {/* Dummy Chart Area */}
               <div className="h-64 w-full bg-gray-50 border border-gray-100 rounded-2xl relative overflow-hidden flex items-end px-4 pb-4 gap-2 pt-10">
                 {/* Grid lines */}
                 <div className="absolute w-full h-px bg-gray-200 bottom-1/4 left-0"></div>
                 <div className="absolute w-full h-px bg-gray-200 bottom-2/4 left-0"></div>
                 <div className="absolute w-full h-px bg-gray-200 bottom-3/4 left-0"></div>
                 
                 {/* Bars */}
                 {[40, 45, 52, 48, 60, 68, 72, 70, 75, 82, 85, 88].map((h, i) => (
                   <div key={i} className="flex-1 bg-[#0052FF]/20 hover:bg-[#0052FF]/40 rounded-t-sm transition-all relative group cursor-pointer" style={{ height: `${h}%` }}>
                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">Week {i+1}: {h}%</div>
                     <div className="w-full h-1 bg-[#0052FF] absolute top-0 left-0 rounded-t-sm"></div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        )}

        {/* WEAK TOPIC INTELLIGENCE */}
        {activeMenu === "weak-topics" && (
          <div className="flex flex-col gap-8">
            <PortalHeader title="Weak Topic Intelligence Center" subtitle="Granular drill-down into most failed concepts across districts" />
            <div className="bg-white border border-gray-150 p-8 rounded-3xl shadow-sm">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-wide mb-6">District-wide Conceptual Deficits</h3>
              <div className="flex flex-col gap-5">
                {[
                  { topic: "Calculus (Integration Limits)", failRate: 52, school: "Apex High", impacted: 145 },
                  { topic: "Physics (Thermodynamics)", failRate: 48, school: "Apex North", impacted: 112 },
                  { topic: "Chemistry (Organic Nomenclature)", failRate: 41, school: "Apex Global", impacted: 89 }
                ].map((topic, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between items-end mb-1">
                        <span className="text-xs font-bold text-gray-800">{topic.topic} <span className="text-gray-400 font-normal">({topic.school})</span></span>
                        <span className="text-[10px] text-gray-500 font-semibold">{topic.impacted} students struggling</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-red-500 h-2.5 rounded-full" style={{ width: `${topic.failRate}%` }}></div>
                      </div>
                    </div>
                    <div className="w-16 text-right">
                      <span className="text-xs font-black text-red-600">{topic.failRate}%</span>
                      <span className="text-[9px] block text-gray-400 uppercase">Fail Rate</span>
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
            <PortalHeader title="Academic Health Center" subtitle="Real-time macro performance health scores" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Apex Global School", score: 88, status: "Healthy", trend: "+1.2%" },
                { name: "Apex North Campus", score: 82, status: "Healthy", trend: "+0.5%" },
                { name: "Apex East Valley", score: 68, status: "Warning", trend: "-3.4%" },
                { name: "Apex International", score: 94, status: "Excellent", trend: "+2.1%" }
              ].map((school, idx) => (
                <div key={idx} className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm text-center flex flex-col items-center hover:-translate-y-1 transition-transform cursor-pointer">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2">{school.name}</span>
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 ${school.score >= 80 ? 'border-emerald-400 text-emerald-500' : school.score >= 70 ? 'border-amber-400 text-amber-500' : 'border-red-400 text-red-500'} mb-3 bg-gray-50`}>
                    <span className="text-2xl font-black">{school.score}</span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">{school.status}</h4>
                  <span className={`text-[10px] font-black uppercase tracking-wider ${school.trend.startsWith('+') ? 'text-emerald-500' : 'text-red-500'} mt-1`}>{school.trend} M/M</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ACTIVITY TIMELINE */}
        {activeMenu === "timeline" && (
          <div className="flex flex-col gap-8">
            <PortalHeader title="Global Activity Timeline" subtitle="Live feed of platform-wide academic events" />
            <div className="bg-white border border-gray-150 p-8 rounded-3xl shadow-sm relative">
              <div className="absolute left-[52px] top-10 bottom-10 w-0.5 bg-gray-100"></div>
              
              <div className="flex flex-col gap-8 relative z-10">
                {[
                  { time: "10 mins ago", title: "Assessment Published", desc: "Grade 10 Mid-Term Math Exam published by Thomas Smith.", type: "exam" },
                  { time: "1 hour ago", title: "Intervention Triggered", desc: "Automatic remedial plan generated for 12 students in Physics.", type: "alert" },
                  { time: "3 hours ago", title: "Marks Uploaded", desc: "Term 1 Science practical marks synced from CSV by Admin.", type: "system" },
                  { time: "Yesterday", title: "School Unit Onboarded", desc: "Apex East Valley curriculum map successfully imported.", type: "success" }
                ].map((act, idx) => (
                  <div key={idx} className="flex gap-6 items-start">
                    <div className={`w-5 h-5 rounded-full border-4 border-white shadow-sm shrink-0 mt-1 ${act.type === 'exam' ? 'bg-[#0052FF]' : act.type === 'alert' ? 'bg-amber-500' : act.type === 'success' ? 'bg-emerald-500' : 'bg-gray-400'}`}></div>
                    <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl flex-1 hover:bg-white transition-colors cursor-pointer">
                      <span className="text-[10px] uppercase font-black tracking-widest text-gray-400 block mb-1">{act.time}</span>
                      <h3 className="text-sm font-bold text-gray-900">{act.title}</h3>
                      <p className="text-[11px] text-gray-500 font-semibold mt-1">{act.desc}</p>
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
