import React, { useState } from "react";
import { useDatabase } from "../../context/DatabaseContext";
import { 
  Users, 
  TrendingUp, 
  Layers, 
  FileText, 
  Sparkles, 
  User, 
  LogOut, 
  Printer, 
  CheckCircle,
  Edit
} from "lucide-react";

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
    "dashboard" | "intelligence" | "comparative" | "reports" | "recommendations" | "profile"
  >("dashboard");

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

  // PDF Export Frame generator
  const triggerPDFExport = (title: string, contentId: string) => {
    const printWindow = window.open("", "_blank", "width=800,height=900");
    if (!printWindow) {
      alert("Popup blocked! Please allow popups to export PDFs.");
      return;
    }
    const element = document.getElementById(contentId);
    const htmlContent = element ? element.innerHTML : "<p>No content found</p>";

    printWindow.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: 'Plus Jakarta Sans', sans-serif; color: #121214; padding: 40px; }
            .header { border-bottom: 2px solid #E5E7EB; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; }
            .badge { border: 2px solid #0052FF; color: #0052FF; font-weight: 900; font-size: 9px; padding: 5px 10px; border-radius: 6px; }
            .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin: 30px 0; }
            .box { border: 1px solid #E5E7EB; padding: 15px; border-radius: 12px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background-color: #F9FAFB; text-align: left; padding: 12px; font-size: 10px; border-bottom: 1px solid #E5E7EB; }
            td { padding: 12px; font-size: 11px; border-bottom: 1px solid #F3F4F6; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div style="font-weight:800; font-size:14px;">AIOS BOARD STRATEGIC BRIEF</div>
              <div style="font-size:9px; color:#9CA3AF; margin-top:4px;">Apex Academy Group &bull; confidential</div>
            </div>
            <div class="badge">MANAGEMENT LEVEL VERIFIED</div>
          </div>
          ${htmlContent}
        </body>
      </html>
    `);
    printWindow.document.close();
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
              { id: "dashboard", label: "Dashboard", icon: Users },
              { id: "intelligence", label: "Academic Intelligence", icon: Layers },
              { id: "comparative", label: "Comparative Analytics", icon: TrendingUp },
              { id: "reports", label: "Strategic Reports", icon: FileText },
              { id: "recommendations", label: "AI Recommendations", icon: Sparkles },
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
        
        {/* 1. MANAGEMENT DASHBOARD */}
        {activeMenu === "dashboard" && (
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Board Strategic command</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Multi-school academic intelligence briefings for Board Registry</p>
            </div>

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
                <table className="w-full">
                  <thead>
                    <tr>
                      <th>Department Name</th>
                      <th>Students Assigned</th>
                      <th>Weekly Growth</th>
                      <th>Mastery Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {departmentAverages.map((dept, i) => (
                      <tr key={i}>
                        <td className="font-extrabold uppercase text-gray-900">{dept.name}</td>
                        <td>{dept.students} Pupils</td>
                        <td>{dept.trend}</td>
                        <td className="font-black text-[#0052FF]">{dept.avg}% Mastery</td>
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
        {activeMenu === "reports" && (
          <div className="flex flex-col gap-6 text-left">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Board Strategic Reports</h1>
                <p className="text-xs text-gray-400 font-semibold mt-1">Review, preview, and download institutional growth briefings</p>
              </div>

              <button
                onClick={() => triggerPDFExport("AIOS Executive Board Report", "pdf-board-report")}
                className="flex items-center gap-2 bg-[#0052FF] hover:bg-[#0040D0] text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Export Strategic PDF</span>
              </button>
            </div>

            {/* Printable Frame */}
            <div id="pdf-board-report" className="bg-white border border-gray-150 p-8 rounded-3xl shadow-sm text-left">
              <div style={{ borderBottom: "2px solid #F3F4F6", paddingBottom: "15px", marginBottom: "20px" }}>
                <span style={{ fontSize: "9px", fontWeight: 800, color: "#0052FF", textTransform: "uppercase" }}>BOARD CONFIDENTIAL DOCUMENT</span>
                <h3 style={{ fontSize: "16px", fontWeight: 900, textTransform: "uppercase", margin: "5px 0 0 0" }}>Apex Board Executive briefing</h3>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginBottom: "30px" }}>
                <div style={{ border: "1px solid #E5E7EB", padding: "12px", borderRadius: "12px" }}>
                  <span style={{ fontSize: "8.5px", color: "#9CA3AF", fontWeight: 700, textTransform: "uppercase" }}>Global Academic average</span>
                  <div style={{ fontSize: "16px", fontWeight: 900, marginTop: "4px", color: "#10B981" }}>{overallAvg}%</div>
                </div>
                <div style={{ border: "1px solid #E5E7EB", padding: "12px", borderRadius: "12px" }}>
                  <span style={{ fontSize: "8.5px", color: "#9CA3AF", fontWeight: 700, textTransform: "uppercase" }}>Longitudinal growth velocity</span>
                  <div style={{ fontSize: "16px", fontWeight: 900, marginTop: "4px", color: "#0052FF" }}>{managementProf?.overallRating}</div>
                </div>
                <div style={{ border: "1px solid #E5E7EB", padding: "12px", borderRadius: "12px" }}>
                  <span style={{ fontSize: "8.5px", color: "#9CA3AF", fontWeight: 700, textTransform: "uppercase" }}>Active Schools Sync</span>
                  <div style={{ fontSize: "16px", fontWeight: 900, marginTop: "4px" }}>4 Districts synced</div>
                </div>
              </div>

              <h4 style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", borderBottom: "1px solid #E5E7EB", paddingBottom: "5px" }}>Department performance rankings</h4>
              <table>
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Average Score</th>
                    <th>Completions</th>
                    <th>Strategic Growth</th>
                  </tr>
                </thead>
                <tbody>
                  {departmentAverages.map((dept, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: "bold" }}>{dept.name}</td>
                      <td style={{ fontWeight: "black", color: "#0052FF" }}>{dept.avg}%</td>
                      <td>{dept.students} Pupils</td>
                      <td style={{ color: "#10B981", fontWeight: "bold" }}>{dept.trend}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ border: "1px solid #E5E7EB", padding: "15px", borderRadius: "12px", backgroundColor: "#F9FAFB", marginTop: "20px" }}>
                <span style={{ fontSize: "9px", fontWeight: 900, color: "#0052FF", textTransform: "uppercase" }}>Strategic Board Recommendations</span>
                <p style={{ fontSize: "10.5px", lineHeight: "1.5", color: "#4B5563", marginTop: "5px" }}>
                  The Executive Board traces positive longitudinal statistics. Active school groups averages yield {overallAvg}% accuracy. Integration of dynamic assessment consoles is locked at 98% completion metrics. AI-driven recommendations advise focusing remedial math interventions across Grade 7 and 8 cohorts to optimize regional standing indicators.
                </p>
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

      </main>

    </div>
  );
}
