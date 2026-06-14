import {
  XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, AreaChart, Area
} from "recharts";
import {
  Users, Activity, TrendingUp, AlertTriangle, BrainCircuit, Target
} from "lucide-react";

const trendData = [
  { month: "Jan", avg: 62 },
  { month: "Feb", avg: 65 },
  { month: "Mar", avg: 70 },
  { month: "Apr", avg: 68 },
  { month: "May", avg: 75 },
  { month: "Jun", avg: 82 },
];

const topicMastery = [
  { topic: "Thermodynamics", score: 88, status: "Strong", color: "bg-emerald-500" },
  { topic: "Kinematics", score: 82, status: "Strong", color: "bg-emerald-400" },
  { topic: "Electromagnetism", score: 68, status: "Developing", color: "bg-amber-400" },
  { topic: "Optics", score: 55, status: "At Risk", color: "bg-red-500" },
];

const studentRisk = [
  { name: "Rohan Patel", score: 42, issue: "Struggling with Optics equations", status: "Critical" },
  { name: "Sneha Reddy", score: 50, issue: "Low engagement in recent assignments", status: "Warning" },
  { name: "Amit Patel", score: 57, issue: "Inconsistent quiz performance", status: "Warning" },
  { name: "Kunal Ghosh", score: 71, issue: "Borderline in Electromagnetism", status: "Monitor" },
];

export default function TeacherReport() {
  return (
    <div className="flex flex-col gap-8 items-center py-8 bg-gray-100 min-h-screen">
      <div className="w-[800px] min-h-[1130px] bg-white shadow-xl rounded-sm overflow-hidden flex flex-col relative text-gray-800">
        
        {/* Header */}
        <header className="px-10 pt-10 pb-4 flex justify-between items-end border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Class Action Report</h1>
              <p className="text-[12px] text-gray-500 font-medium mt-1">Physics Grade 8 (Division A & B)</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Educator</span>
            <span className="text-sm font-black text-indigo-600">Ms. Anjali Sen</span>
          </div>
        </header>

        {/* KPIs */}
        <div className="px-10 py-6 grid grid-cols-4 gap-4 border-b border-gray-50">
          {[
            { label: "Class Health", value: "82/100", color: "text-indigo-600", bg: "bg-indigo-50" },
            { label: "Avg Score", value: "75%", color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "At-Risk", value: "3", color: "text-red-600", bg: "bg-red-50" },
            { label: "Top Performers", value: "5", color: "text-amber-600", bg: "bg-amber-50" },
          ].map((k, i) => (
            <div key={i} className={`p-4 rounded-xl border border-gray-100 ${k.bg} flex flex-col items-center text-center shadow-sm`}>
              <span className="text-[9px] uppercase font-bold text-gray-500 mb-2 tracking-wider">{k.label}</span>
              <span className={`text-2xl font-black ${k.color}`}>{k.value}</span>
            </div>
          ))}
        </div>

        {/* Two Column Layout */}
        <div className="px-10 py-6 grid grid-cols-[3fr_2fr] gap-8 border-b border-gray-50">
          {/* Trend Chart */}
          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-gray-500 mb-4 flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-indigo-500" /> Class Performance Trend
            </h4>
            <div className="h-[200px] w-full border border-gray-100 rounded-xl p-4 shadow-sm bg-white">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#9CA3AF' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#9CA3AF' }} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="avg" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorAvg)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Topic Mastery */}
          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-gray-500 mb-4 flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-indigo-500" /> Curriculum Mastery
            </h4>
            <div className="border border-gray-100 rounded-xl p-4 shadow-sm bg-white flex-1 flex flex-col justify-center gap-3">
              {topicMastery.map((item, i) => (
                <div key={i} className="flex flex-col gap-1 text-sm">
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-gray-700 text-[11px]">{item.topic}</span>
                    <span className="font-black text-[11px] text-gray-900">{item.score}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* At-Risk Students & Actions */}
        <div className="px-10 py-6 grid grid-cols-[2fr_3fr] gap-8">
          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-red-500 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5" /> Intervention Required
            </h4>
            <div className="flex flex-col gap-3">
              {studentRisk.map((s, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-3 bg-white shadow-sm flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[12px] text-gray-900">{s.name}</span>
                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${s.status === 'Critical' ? 'bg-red-100 text-red-700' : s.status === 'Warning' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'}`}>
                      {s.score}%
                    </span>
                  </div>
                  <span className="text-[10px] font-medium text-gray-500">{s.issue}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[10px] uppercase font-bold text-indigo-600 mb-4 flex items-center gap-2">
              <BrainCircuit className="w-3.5 h-3.5" /> AI Lesson Plan Recommendations
            </h4>
            <div className="border border-indigo-100 rounded-xl p-5 bg-indigo-50/50 shadow-sm flex-1 flex flex-col gap-4">
              
              <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm flex gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                  <Target className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <h5 className="text-[11px] font-bold text-indigo-900 mb-1">Focus on Optics Revision</h5>
                  <p className="text-[10px] font-medium text-gray-600 leading-relaxed">
                    Class average for Optics is currently 55%. Generate a diagnostic worksheet targeting convex lens formulations before the next major assessment.
                  </p>
                </div>
              </div>

              <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm flex gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h5 className="text-[11px] font-bold text-emerald-900 mb-1">Peer Learning Groups</h5>
                  <p className="text-[10px] font-medium text-gray-600 leading-relaxed">
                    Pair Aarav Sharma and Meera Nair with struggling students (Rohan, Amit) for Electromagnetism group activities to boost engagement.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto px-10 py-4 border-t border-gray-100 flex justify-between items-center text-[9px] text-gray-400 font-bold uppercase">
          <span>AIOS Academy | Educator Dashboard</span>
          <span>Confidential</span>
        </div>

      </div>
    </div>
  );
}
