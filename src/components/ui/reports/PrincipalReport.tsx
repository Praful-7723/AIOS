import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell, AreaChart, Area
} from "recharts";
import {
  Building, TrendingUp, AlertCircle, BookOpen, UserCheck
} from "lucide-react";

const deptHealth = [
  { name: "Science", score: 88, color: "#10B981" },
  { name: "Math", score: 72, color: "#FBBF24" },
  { name: "English", score: 85, color: "#34D399" },
  { name: "History", score: 65, color: "#F87171" },
];

const gradeTrend = [
  { grade: "Grade 6", avg: 82 },
  { grade: "Grade 7", avg: 79 },
  { grade: "Grade 8", avg: 74 },
  { grade: "Grade 9", avg: 88 },
  { grade: "Grade 10", avg: 91 },
];

const educatorPerformance = [
  { name: "Dr. Sunita Rao", subject: "Chemistry", rating: "94%", status: "Excellent" },
  { name: "Ms. Anjali Sen", subject: "Physics", rating: "88%", status: "Strong" },
  { name: "Mr. Rajiv Verma", subject: "Math", rating: "72%", status: "Needs Support" },
];

export default function PrincipalReport() {
  return (
    <div className="flex flex-col gap-8 items-center py-8 bg-gray-100 min-h-screen">
      <div className="w-[800px] min-h-[1130px] bg-white shadow-xl rounded-sm overflow-hidden flex flex-col relative text-gray-800">
        
        {/* Header */}
        <header className="px-10 pt-10 pb-4 flex justify-between items-end border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 uppercase tracking-wide">Principal Strategic Brief</h1>
              <p className="text-[12px] text-gray-500 font-medium mt-1">Apex Academy - Academic Health Overview</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Generated For</span>
            <span className="text-sm font-black text-slate-900">Dr. Raj Mehta</span>
          </div>
        </header>

        {/* KPIs */}
        <div className="px-10 py-6 grid grid-cols-4 gap-4 border-b border-gray-50">
          {[
            { label: "School Index", value: "81.4", sub: "+2.1 vs last month", color: "text-slate-900", bg: "bg-slate-50" },
            { label: "Top Dept", value: "Science", sub: "88% Avg", color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "Weakest Dept", value: "History", sub: "65% Avg", color: "text-red-600", bg: "bg-red-50" },
            { label: "At-Risk Classes", value: "2", sub: "Grade 8 Math, Gr 7 Hist", color: "text-amber-600", bg: "bg-amber-50" },
          ].map((k, i) => (
            <div key={i} className={`p-4 rounded-xl border border-gray-100 ${k.bg} flex flex-col items-center text-center shadow-sm`}>
              <span className="text-[9px] uppercase font-bold text-gray-500 mb-1.5 tracking-wider">{k.label}</span>
              <span className={`text-xl font-black ${k.color} mb-1`}>{k.value}</span>
              <span className="text-[8.5px] font-bold text-gray-400">{k.sub}</span>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="px-10 py-6 grid grid-cols-[1fr_1.5fr] gap-8 border-b border-gray-50">
          
          {/* Department Health */}
          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-gray-500 mb-4 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-slate-500" /> Department Health Scores
            </h4>
            <div className="border border-gray-100 rounded-xl p-4 shadow-sm bg-white h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptHealth} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }} barSize={12}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F3F4F6" />
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#4B5563', fontWeight: 600 }} width={60} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                    {deptHealth.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Grade Performance Trend */}
          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-gray-500 mb-4 flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-slate-500" /> Grade-wise Performance Profile
            </h4>
            <div className="h-[220px] w-full border border-gray-100 rounded-xl p-4 shadow-sm bg-white">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={gradeTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorGrade" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0F172A" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0F172A" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="grade" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#9CA3AF' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#9CA3AF' }} domain={[40, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="avg" stroke="#0F172A" strokeWidth={3} fillOpacity={1} fill="url(#colorGrade)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Educator Performance & Strategic Actions */}
        <div className="px-10 py-6 grid grid-cols-[1.5fr_1fr] gap-8">
          
          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-slate-700 mb-4 flex items-center gap-2">
              <UserCheck className="w-3.5 h-3.5" /> Educator Performance Index
            </h4>
            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
              <div className="grid grid-cols-[2fr_1.5fr_1fr_1.5fr] bg-slate-50 p-3 text-[9px] uppercase font-black text-slate-500 border-b border-gray-200">
                <span>Educator</span>
                <span>Department</span>
                <span className="text-center">Rating</span>
                <span className="text-center">Status</span>
              </div>
              <div className="flex flex-col divide-y divide-gray-100">
                {educatorPerformance.map((ed, i) => (
                  <div key={i} className="grid grid-cols-[2fr_1.5fr_1fr_1.5fr] items-center p-3 text-[11px]">
                    <span className="font-bold text-gray-900">{ed.name}</span>
                    <span className="font-semibold text-gray-600">{ed.subject}</span>
                    <span className="font-black text-center text-slate-700">{ed.rating}</span>
                    <div className="flex justify-center">
                      <span className={`text-[9px] uppercase font-black px-2 py-0.5 rounded ${
                        ed.status === 'Excellent' ? 'bg-emerald-100 text-emerald-700' :
                        ed.status === 'Strong' ? 'bg-emerald-50 text-emerald-600' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {ed.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-amber-600 mb-4 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5" /> Strategic Administrative Alerts
            </h4>
            <div className="flex flex-col gap-3">
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl shadow-sm">
                <span className="text-[10px] font-bold text-amber-800 uppercase block mb-1 tracking-wide">Intervention Required</span>
                <p className="text-[10.5px] font-medium text-amber-900/80 leading-relaxed">
                  Grade 8 Mathematics is underperforming compared to historical data. Schedule curriculum review with Mr. Rajiv Verma to identify learning bottlenecks.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm">
                <span className="text-[10px] font-bold text-slate-700 uppercase block mb-1 tracking-wide">Resource Allocation</span>
                <p className="text-[10.5px] font-medium text-slate-600 leading-relaxed">
                  Science department shows 88% overall health. Consider allocating surplus budget to History department to upgrade learning materials.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto px-10 py-4 border-t border-gray-100 flex justify-between items-center text-[9px] text-gray-400 font-bold uppercase">
          <span>AIOS Academy | Leadership Console</span>
          <span>Confidential</span>
        </div>

      </div>
    </div>
  );
}
