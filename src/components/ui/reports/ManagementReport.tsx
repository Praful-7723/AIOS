import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, LineChart, Line
} from "recharts";
import {
  Globe, Briefcase, TrendingUp, AlertOctagon, Activity, Users, ShieldCheck, Database
} from "lucide-react";

const schoolComparison = [
  { name: "Apex North", score: 88, budget: 95 },
  { name: "Apex South", score: 92, budget: 85 },
  { name: "Apex East", score: 76, budget: 70 },
  { name: "Apex West", score: 81, budget: 80 },
];

const performanceVsEngagement = [
  { month: "Q1", perf: 78, eng: 82 },
  { month: "Q2", perf: 81, eng: 85 },
  { month: "Q3", perf: 79, eng: 88 },
  { month: "Q4", perf: 86, eng: 92 },
];

const resourceUtilization = [
  { category: "Digital Curriculum", utilization: "94%", roi: "High", color: "bg-emerald-500" },
  { category: "Smart Classrooms", utilization: "88%", roi: "Medium", color: "bg-indigo-500" },
  { category: "Extracurriculars", utilization: "62%", roi: "Low", color: "bg-amber-500" },
  { category: "Teacher Training", utilization: "45%", roi: "Needs Review", color: "bg-red-500" },
];

export default function ManagementReport() {
  return (
    <div className="flex flex-col gap-8 items-center py-8 bg-gray-100 min-h-screen">
      <div className="w-[800px] min-h-[1130px] bg-white shadow-2xl rounded-sm overflow-hidden flex flex-col relative text-gray-800">
        
        {/* Header */}
        <header className="px-10 pt-10 pb-4 flex justify-between items-end border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-rose-700 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-rose-950 uppercase tracking-wide">Executive Management Report</h1>
              <p className="text-[12px] text-gray-500 font-medium mt-1">Apex Academy Group - Multi-Campus Analytics</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Board Review</span>
            <span className="text-sm font-black text-rose-700">Q2 2026</span>
          </div>
        </header>

        {/* Global KPIs */}
        <div className="px-10 py-6 grid grid-cols-4 gap-4 border-b border-gray-50">
          {[
            { label: "Global Academic Index", value: "84.2", sub: "Target: 85.0", icon: Activity, color: "text-rose-700", bg: "bg-rose-50" },
            { label: "Total Active Cohorts", value: "142", sub: "Across 4 Campuses", icon: Users, color: "text-indigo-600", bg: "bg-indigo-50" },
            { label: "Digital Engagement", value: "88%", sub: "+12% YoY", icon: Database, color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "Compliance Risk", value: "Low", sub: "All standards met", icon: ShieldCheck, color: "text-slate-600", bg: "bg-slate-50" },
          ].map((k, i) => {
            const Icon = k.icon;
            return (
              <div key={i} className={`p-4 rounded-xl border border-gray-100 ${k.bg} flex flex-col text-left shadow-sm relative overflow-hidden`}>
                <Icon className={`absolute -bottom-2 -right-2 w-12 h-12 opacity-10 ${k.color}`} />
                <span className="text-[9px] uppercase font-bold text-gray-500 mb-2 tracking-wider z-10">{k.label}</span>
                <span className={`text-2xl font-black ${k.color} mb-0.5 z-10`}>{k.value}</span>
                <span className="text-[8.5px] font-bold text-gray-400 z-10">{k.sub}</span>
              </div>
            );
          })}
        </div>

        {/* Charts: Multi-Campus & Performance */}
        <div className="px-10 py-6 grid grid-cols-[1fr_1fr] gap-8 border-b border-gray-50">
          
          {/* Campus Comparison */}
          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-gray-500 mb-4 flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-rose-500" /> Campus Performance vs Budget
            </h4>
            <div className="border border-gray-100 rounded-xl p-4 shadow-sm bg-white h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={schoolComparison} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#6B7280' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#6B7280' }} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="score" name="Performance" fill="#BE123C" radius={[4, 4, 0, 0]} barSize={15} />
                  <Bar dataKey="budget" name="Budget Efficiency" fill="#E11D48" fillOpacity={0.3} radius={[4, 4, 0, 0]} barSize={15} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[9px] text-gray-400 mt-3 font-semibold text-center">Apex East shows lowest ROI. Deep-dive recommended.</p>
          </div>

          {/* Performance vs Engagement */}
          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-gray-500 mb-4 flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-rose-500" /> Performance vs Engagement Matrix
            </h4>
            <div className="h-[200px] w-full border border-gray-100 rounded-xl p-4 shadow-sm bg-white">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceVsEngagement} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#6B7280' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#6B7280' }} domain={[60, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Line type="monotone" dataKey="perf" name="Performance" stroke="#BE123C" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="eng" name="Engagement" stroke="#6366F1" strokeWidth={3} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[9px] text-gray-400 mt-3 font-semibold text-center">Digital engagement drives late-stage performance gains.</p>
          </div>

        </div>

        {/* Resource Allocation & Executive Actions */}
        <div className="px-10 py-6 grid grid-cols-[1.2fr_1fr] gap-8">
          
          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-gray-700 mb-4 flex items-center gap-2">
              <Database className="w-3.5 h-3.5" /> Capital Resource Utilization
            </h4>
            <div className="flex flex-col gap-3">
              {resourceUtilization.map((res, i) => (
                <div key={i} className="flex flex-col text-[11px]">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-800">{res.category}</span>
                    <span className="font-black text-gray-900">{res.utilization}</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden mb-1">
                    <div className={`h-full rounded-full ${res.color}`} style={{ width: res.utilization }} />
                  </div>
                  <span className="text-[8.5px] uppercase font-bold text-gray-400 text-right">ROI: {res.roi}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col border border-rose-100 rounded-xl p-5 bg-rose-50/50 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500 rounded-bl-full opacity-5 pointer-events-none" />
            <h4 className="text-[10px] uppercase font-bold text-rose-700 mb-4 flex items-center gap-2 z-10">
              <AlertOctagon className="w-3.5 h-3.5" /> Executive Directives
            </h4>
            
            <div className="flex flex-col gap-4 z-10">
              <div className="border-l-2 border-rose-500 pl-3">
                <h5 className="text-[10px] uppercase font-black text-rose-900 tracking-wider mb-1">Reallocate Training Budgets</h5>
                <p className="text-[10px] text-gray-600 font-medium leading-relaxed">
                  Teacher training utilization is critically low at 45%. Mandate AI-assisted grading modules across Apex East to improve ROI.
                </p>
              </div>
              <div className="border-l-2 border-indigo-500 pl-3">
                <h5 className="text-[10px] uppercase font-black text-indigo-900 tracking-wider mb-1">Audit Apex East Operations</h5>
                <p className="text-[10px] text-gray-600 font-medium leading-relaxed">
                  Performance-to-budget efficiency is below acceptable thresholds. Initiate a cross-campus principal exchange program next quarter.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto px-10 py-4 border-t border-gray-100 flex justify-between items-center text-[9px] text-gray-400 font-bold uppercase">
          <span>AIOS Academy | Executive Board Report</span>
          <span>Strictly Confidential</span>
        </div>

      </div>
    </div>
  );
}
