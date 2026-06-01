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
  ShieldAlert, 
  CheckCircle,
  Edit
} from "lucide-react";

interface PrincipalPortalProps {
  onLogout: () => void;
}

export default function PrincipalPortal({ onLogout }: PrincipalPortalProps) {
  const { 
    submissions, 
    assessments, 
    profiles, 
    updateProfile 
  } = useDatabase();

  const principalProf = profiles.principal;
  const [activeMenu, setActiveMenu] = useState<
    "dashboard" | "analytics" | "monitoring" | "assessments" | "reports" | "insights" | "profile"
  >("dashboard");

  // Profile Edit State
  const [profileForm, setProfileForm] = useState({
    name: principalProf?.name || "",
    institution: principalProf?.institution || ""
  });
  const [editMode, setEditMode] = useState(false);

  // Computations based on real DB
  const totalSubmissions = submissions.length;
  const overallAvg = totalSubmissions > 0
    ? Math.round(submissions.reduce((acc, s) => acc + s.score, 0) / totalSubmissions)
    : 78;

  // Static mock arrays mapping interesting institutions analytics
  const classComparison = [
    { label: "Grade 8 - Division A", avg: overallAvg, trend: "+4.2%" },
    { label: "Grade 8 - Division B", avg: 72, trend: "-1.8%" },
    { label: "Grade 9 - Division A", avg: 85, trend: "+5.1%" },
    { label: "Grade 7 - Division C", avg: 61, trend: "-2.4%" }
  ];

  const subjectComparison = [
    { label: "Mathematics", avg: Math.round(overallAvg * 0.95), status: "Proficient" },
    { label: "Physics", avg: 72, status: "Proficient" },
    { label: "Chemistry", avg: 89, status: "Excellent" }
  ];

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile("principal", profileForm);
    setEditMode(false);
  };

  // PDF print Frame generator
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
              <div style="font-weight:800; font-size:14px;">AIOS PRINCIPAL STRATEGIC BRIEF</div>
              <div style="font-size:9px; color:#9CA3AF; margin-top:4px;">Apex Academy Group &bull; confidential</div>
            </div>
            <div class="badge">DIRECTOR LEVEL VERIFIED</div>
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
          
          {/* Logo & Workspace Selector */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#0052FF]" />
              </div>
              <span className="text-sm font-black tracking-widest uppercase">AIOS Portal</span>
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black text-gray-500 bg-white/5 border border-white/10 rounded px-2.5 py-1 text-center">
              Director Hub
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {[
              { id: "dashboard", label: "Dashboard", icon: Users },
              { id: "analytics", label: "School Analytics", icon: Layers },
              { id: "monitoring", label: "Performance Monitors", icon: TrendingUp },
              { id: "assessments", label: "Assessments Overview", icon: FileText },
              { id: "reports", label: "Strategic Reports", icon: FileText },
              { id: "insights", label: "AI Insights", icon: Sparkles },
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
              RM
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white block">{principalProf?.name}</span>
              <span className="text-[8px] text-gray-500 block">Apex Principal &bull; Active</span>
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
        
        {/* 1. PRINCIPAL DASHBOARD */}
        {activeMenu === "dashboard" && (
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Academic Director Hub</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Syllabus-level academic analytics briefings for Principal Office</p>
            </div>

            {/* Overview cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { lbl: "School Average Score", val: `${overallAvg}%`, detail: "Longitudinal aggregate", color: "text-emerald-600" },
                { lbl: "Best Performing Class", val: "Grade 9 - Div A", detail: "85% Avg Accuracy", color: "text-[#0052FF]" },
                { lbl: "Weakest Syllabus Area", val: "Grade 7 Chemistry", detail: "Algebra quadratic recovering", color: "text-red-500" },
                { lbl: "Assessments Conducted", val: assessments.length, detail: "Term evaluations synched", color: "text-gray-900" }
              ].map((card, idx) => (
                <div key={idx} className="bg-white border border-gray-150 p-5 rounded-2xl shadow-sm">
                  <span className="text-[9px] uppercase font-bold text-gray-400 block tracking-wider mb-2">{card.lbl}</span>
                  <strong className={`text-2xl font-black block leading-none ${card.color}`}>{card.val}</strong>
                  <span className="text-[8.5px] text-gray-400 font-semibold block mt-1">{card.detail}</span>
                </div>
              ))}
            </div>

            {/* AI Insights quick teaser block */}
            <div className="bg-white border border-gray-150 p-5 rounded-3xl shadow-sm flex flex-col gap-3 text-left">
              <span className="text-[10px] uppercase font-black tracking-widest text-[#0052FF] block">Auto-Generated Strategic Insights</span>
              <div className="border-l-4 border-[#0052FF] pl-4 py-2 bg-[#0052FF]/5 rounded-r-xl">
                <p className="text-[11.5px] leading-relaxed text-gray-600 font-semibold">
                  "Implementation of AIOS adaptive practice generation has successfully shortened student assessment-to-remediation cycles from 14 days down to 24 hours. Algebra conceptual mastery ratings in Grade 8A have improved to 80%."
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. SCHOOL ANALYTICS */}
        {activeMenu === "analytics" && (
          <div className="flex flex-col gap-8 text-left">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Institution Performance Comparison</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Contrast term performance metrics across subjects, grades, and chapter indicators</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Class Comparison SVG chart */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm min-h-[300px] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-black text-gray-400 block mb-3">Class Performance averages</span>
                </div>
                
                <div className="flex flex-col gap-4">
                  {classComparison.map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-1">
                      <div className="flex justify-between items-center text-[10.5px] font-bold text-gray-700">
                        <span>{item.label}</span>
                        <span className="text-[#0052FF]">{item.avg}% ({item.trend})</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#0052FF]" style={{ width: `${item.avg}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subject Comparison */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm min-h-[300px] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-black text-gray-400 block mb-3">Subject Mastery comparisons</span>
                </div>

                <div className="flex flex-col gap-4">
                  {subjectComparison.map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-1">
                      <div className="flex justify-between items-center text-[10.5px] font-bold text-gray-700">
                        <span>{item.label}</span>
                        <span className="text-emerald-600">{item.avg}% Mastery</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${item.avg}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 3. PERFORMANCE MONITORING */}
        {activeMenu === "monitoring" && (
          <div className="flex flex-col gap-6 text-left">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Longitudinal Class Rankings</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Real-time subject and cohort proficiency analytics</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Strong cohorts */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm">
                <span className="text-[10px] uppercase font-black tracking-widest text-emerald-600 mb-4 block">Top performing Cohorts</span>
                <div className="flex flex-col gap-3">
                  {[
                    { title: "Grade 9 Chemistry", score: "89% Accuracy", badge: "EXCELLENT" },
                    { title: "Grade 8 Mathematics Division A", score: `${overallAvg}% Accuracy`, badge: "STABLE" }
                  ].map((cohort, i) => (
                    <div key={i} className="flex justify-between items-center p-3.5 border border-emerald-100 bg-emerald-500/5 rounded-2xl">
                      <div>
                        <strong className="text-xs font-black text-gray-900 block uppercase">{cohort.title}</strong>
                        <span className="text-[9.5px] text-[#0052FF] font-bold block mt-0.5">{cohort.score}</span>
                      </div>
                      <span className="text-[8.5px] uppercase font-black text-white bg-emerald-500 px-2 py-0.5 rounded">{cohort.badge}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support needed cohorts */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm">
                <span className="text-[10px] uppercase font-black tracking-widest text-red-500 mb-4 block">Academic Intervention alert list</span>
                <div className="flex flex-col gap-3">
                  {[
                    { title: "Grade 7 Chemistry (Atomic Structure)", score: "61% Accuracy", badge: "SUPPORT NEEDED" },
                    { title: "Grade 8 Mathematics Division B", score: "72% Accuracy", badge: "WARN" }
                  ].map((cohort, i) => (
                    <div key={i} className="flex justify-between items-center p-3.5 border border-red-100 bg-red-500/5 rounded-2xl">
                      <div>
                        <strong className="text-xs font-black text-gray-900 block uppercase">{cohort.title}</strong>
                        <span className="text-[9.5px] text-red-600 font-bold block mt-0.5">{cohort.score}</span>
                      </div>
                      <span className="text-[8.5px] uppercase font-black text-white bg-red-500 px-2 py-0.5 rounded">{cohort.badge}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 4. ASSESSMENT OVERVIEW */}
        {activeMenu === "assessments" && (
          <div className="flex flex-col gap-6 text-left">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Assessment Quality Matrix</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Monitor participation rates, test completions, and curriculum standards alignment</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { lbl: "SSO Sync Rates", val: "100%", detail: "All nodes healthy", icon: CheckCircle },
                { lbl: "Curriculum Objective sync", val: "95%", detail: "Linked question bank", icon: CheckCircle },
                { lbl: "Average Completion Rate", val: "98%", detail: "Student consoles active", icon: CheckCircle },
                { lbl: "Test Quality Factor", val: "Excellent", detail: "Board certified blueprints", icon: CheckCircle }
              ].map((c, idx) => {
                const Icon = c.icon;
                return (
                  <div key={idx} className="bg-white border border-gray-150 p-5 rounded-2xl shadow-sm flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[8.5px] uppercase font-bold text-gray-400 block tracking-wider leading-none mb-1">{c.lbl}</span>
                      <strong className="text-base font-black text-gray-900 block mt-0.5">{c.val}</strong>
                      <span className="text-[8.5px] text-gray-400 font-semibold block mt-0.5">{c.detail}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. REPORTS */}
        {activeMenu === "reports" && (
          <div className="flex flex-col gap-6 text-left">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Principal Strategic Briefs</h1>
                <p className="text-xs text-gray-400 font-semibold mt-1">Review, preview, and download institutional academic reports</p>
              </div>

              <button
                onClick={() => triggerPDFExport("AIOS Principal Brief Report", "pdf-principal-report")}
                className="flex items-center gap-2 bg-[#0052FF] hover:bg-[#0040D0] text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Export Strategic PDF</span>
              </button>
            </div>

            {/* Printable Frame */}
            <div id="pdf-principal-report" className="bg-white border border-gray-150 p-8 rounded-3xl shadow-sm text-left">
              <div style={{ borderBottom: "2px solid #F3F4F6", paddingBottom: "15px", marginBottom: "20px" }}>
                <span style={{ fontSize: "9px", fontWeight: 800, color: "#0052FF", textTransform: "uppercase" }}>apex academy CONFIDENTIAL REPORT</span>
                <h3 style={{ fontSize: "16px", fontWeight: 900, textTransform: "uppercase", margin: "5px 0 0 0" }}>Principal Strategic Brief</h3>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginBottom: "30px" }}>
                <div style={{ border: "1px solid #E5E7EB", padding: "12px", borderRadius: "12px" }}>
                  <span style={{ fontSize: "8.5px", color: "#9CA3AF", fontWeight: 700, textTransform: "uppercase" }}>School Aggregate average</span>
                  <div style={{ fontSize: "16px", fontWeight: 900, marginTop: "4px", color: "#10B981" }}>{overallAvg}%</div>
                </div>
                <div style={{ border: "1px solid #E5E7EB", padding: "12px", borderRadius: "12px" }}>
                  <span style={{ fontSize: "8.5px", color: "#9CA3AF", fontWeight: 700, textTransform: "uppercase" }}>Best performing division</span>
                  <div style={{ fontSize: "16px", fontWeight: 900, marginTop: "4px" }}>Grade 9 Div A (85%)</div>
                </div>
                <div style={{ border: "1px solid #E5E7EB", padding: "12px", borderRadius: "12px" }}>
                  <span style={{ fontSize: "8.5px", color: "#9CA3AF", fontWeight: 700, textTransform: "uppercase" }}>Assessments Mapped</span>
                  <div style={{ fontSize: "16px", fontWeight: 900, marginTop: "4px" }}>{assessments.length} Tests</div>
                </div>
              </div>

              <h4 style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", borderBottom: "1px solid #E5E7EB", paddingBottom: "5px" }}>Institutional class standings</h4>
              <table>
                <thead>
                  <tr>
                    <th>Class Division</th>
                    <th>Aggregate Score</th>
                    <th>Weekly Trend</th>
                    <th>Mastery Status</th>
                  </tr>
                </thead>
                <tbody>
                  {classComparison.map((item, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: "bold" }}>{item.label}</td>
                      <td style={{ fontWeight: "black", color: "#0052FF" }}>{item.avg}%</td>
                      <td>{item.trend}</td>
                      <td>
                        <span style={{ fontSize: "8px", background: item.avg >= 75 ? "#D1FAE5" : "#FEF3C7", color: item.avg >= 75 ? "#065F46" : "#92400E", padding: "2px 6px", borderRadius: "4px", fontWeight: 800 }}>
                          {item.avg >= 75 ? "EXCELLENT" : "STABLE"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ border: "1px solid #E5E7EB", padding: "15px", borderRadius: "12px", backgroundColor: "#F9FAFB", marginTop: "20px" }}>
                <span style={{ fontSize: "9px", fontWeight: 900, color: "#0052FF", textTransform: "uppercase" }}>Autogen AI Executive Insights</span>
                <p style={{ fontSize: "10.5px", lineHeight: "1.5", color: "#4B5563", marginTop: "5px" }}>
                  Institutional diagnostics trace excellent performance indicators. Grade 8 mathematics averages yield {overallAvg}% accuracy. Curriculum objective tag mappings trace mild light refraction gaps (Physics Chapter 9), while chemistry remains exceptionally high at 89% accuracy. System latency logs trace 100% active synchronization ratios. We recommend prioritizing Mathematics Algebra recover sheets to maintain top regional district board rankings.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 6. AI INSIGHTS */}
        {activeMenu === "insights" && (
          <div className="flex flex-col gap-6 text-left">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Automated AI Insights Engine</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Real-time narrative recommendations parsed from student assessment matrices</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Algebra Math Gap Identified", desc: "72% of Grade 8 students require algebra factorization recovery practice. AI Practice generators activated successfully.", icon: ShieldAlert, color: "border-red-200 bg-red-500/5 text-red-800" },
                { title: "Longitudinal Science Gains", desc: "Chemistry term performance increased by 11% class-wide. Synthesized by secure organic compound MCQ evaluations.", icon: CheckCircle, color: "border-emerald-200 bg-emerald-500/5 text-emerald-800" },
                { title: "SSO Sync Rates High", desc: "Teacher labor metric tracing shows up to 10 hours saved per educator this week. System status is exceptionally healthy.", icon: Sparkles, color: "border-[#0052FF]/20 bg-[#0052FF]/5 text-[#0052FF]" }
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <div key={i} className={`p-5 border rounded-3xl flex flex-col gap-3 justify-between ${card.color}`}>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="w-4 h-4 shrink-0" />
                        <strong className="text-xs font-black uppercase tracking-wide">{card.title}</strong>
                      </div>
                      <p className="text-[11px] leading-relaxed opacity-85 font-semibold">{card.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 7. PROFILE */}
        {activeMenu === "profile" && (
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Principal Registry Settings</h1>
              <p className="text-xs text-gray-400 font-semibold mt-1">Configure profile details and institutional credentials</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
              
              {/* Photo Card */}
              <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm text-center flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/20 flex items-center justify-center text-xl font-black text-[#0052FF]">
                  RM
                </div>
                <div>
                  <h4 className="text-sm font-black text-gray-900 uppercase">{principalProf?.name}</h4>
                  <span className="text-[10px] text-gray-550 font-semibold block">{principalProf?.institution}</span>
                </div>

                <div className="w-full border-t border-gray-100 pt-4 text-left flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10.5px]">
                    <span className="text-gray-400 font-bold uppercase">System Auth Role:</span>
                    <span className="font-extrabold text-[#0052FF] uppercase">Director</span>
                  </div>
                  <div className="flex justify-between items-center text-[10.5px]">
                    <span className="text-gray-400 font-bold uppercase">Login Email:</span>
                    <span className="font-semibold text-gray-800">{principalProf?.email}</span>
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
                        <label className="text-[10px] uppercase font-bold text-gray-500">Principal Name</label>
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
                      <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">School Affiliation</span>
                      <strong className="text-sm font-black text-gray-900 uppercase">{principalProf?.institution}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">SSO Integration status</span>
                      <strong className="text-sm font-black text-emerald-600">Active synced</strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Database Auth</span>
                      <strong className="text-sm font-black text-[#0052FF]">Granted (read-only level)</strong>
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
