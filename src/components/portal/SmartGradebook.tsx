import { useState } from "react";
import { Sparkles, User } from "lucide-react";
import { useDatabase } from "../../context/DatabaseContext";

export default function SmartGradebook() {
  const { submissions, assessments } = useDatabase();
  const [showLessonPlan, setShowLessonPlan] = useState(false);

  // Derive unique students
  const studentsMap = new Map<string, { id: string; name: string }>();
  submissions.forEach((s) => {
    studentsMap.set(s.studentId, { id: s.studentId, name: s.studentName });
  });
  const students = Array.from(studentsMap.values());

  // Derive all unique topics from assessments
  const topicsSet = new Set<string>();
  assessments.forEach(a => {
    topicsSet.add(a.topic || "Uncategorized");
  });
  const topics = Array.from(topicsSet);

  // Map Assessment ID -> Topic for easy lookup
  const assessmentTopics = new Map<string, string>();
  assessments.forEach(a => {
    assessmentTopics.set(a.id, a.topic || "Uncategorized");
  });

  // Calculate scores per student per topic
  const getStudentScore = (studentId: string, topic: string) => {
    const studentSubmissions = submissions.filter(s => s.studentId === studentId);
    const topicSubmissions = studentSubmissions.filter(s => assessmentTopics.get(s.assessmentId) === topic);
    
    if (topicSubmissions.length === 0) return null;
    
    const avg = topicSubmissions.reduce((acc, sub) => acc + sub.score, 0) / topicSubmissions.length;
    return Math.round(avg);
  };

  // Helper to color cells based on score
  const getScoreColor = (score: number | null) => {
    if (score === null) return "bg-gray-100 text-gray-400"; // Edge case: N/A
    if (score >= 80) return "bg-emerald-500 text-white";
    if (score >= 60) return "bg-amber-400 text-white";
    return "bg-red-500 text-white";
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Smart Gradebook Matrix</h1>
        <p className="text-xs text-gray-400 font-semibold mt-1">Heatmap view of student topic masteries</p>
      </div>

      <div className="bg-white border border-gray-150 rounded-3xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-max text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Student Name</th>
                {topics.map((t) => (
                  <th key={t} className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider text-center w-32">{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#0052FF]/10 text-[#0052FF] flex items-center justify-center">
                        <User className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-gray-900">{student.name}</span>
                    </div>
                  </td>
                  {topics.map((t, idx) => {
                    const score = getStudentScore(student.id, t);
                    return (
                      <td key={idx} className="p-4 text-center">
                        <div className={`mx-auto w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black shadow-sm ${getScoreColor(score)}`}>
                          {score === null ? "N/A" : `${score}%`}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Lesson Planner Generator */}
      <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
          <div>
            <h4 className="text-sm font-black text-gray-900 uppercase">AI Remediation Planner</h4>
            <span className="text-[10px] font-bold text-gray-400">Generate lesson plans targeting heatmap gaps</span>
          </div>
          <button 
            onClick={() => setShowLessonPlan(true)}
            className="bg-[#0052FF] hover:bg-[#0040D0] text-white px-5 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 shadow-sm transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" /> Generate Plan
          </button>
        </div>

        {showLessonPlan && (
          <div className="mt-2 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-2">
            <div className="p-5 border border-amber-200 bg-amber-50 rounded-2xl text-[11px] text-amber-800 font-semibold leading-relaxed">
              <strong className="block uppercase text-[10px] font-black text-amber-600 mb-1">Observation:</strong>
              42% of the class is struggling with "Algebra" based on the recent Gradebook heatmap.
            </div>
            
            <div className="flex gap-4 items-stretch relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
              
              <div className="flex flex-col gap-6 relative z-10 w-full pl-10">
                <div className="relative">
                  <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-[#0052FF] border-2 border-white shadow-sm" />
                  <h5 className="text-xs font-black text-gray-900 uppercase">Day 1: Conceptual Recovery</h5>
                  <p className="text-[11px] text-gray-500 font-medium mt-1">Review quadratic formulas with visual area models instead of pure symbolic math.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-gray-300 border-2 border-white shadow-sm" />
                  <h5 className="text-xs font-black text-gray-900 uppercase">Day 2: Group Problem Solving</h5>
                  <p className="text-[11px] text-gray-500 font-medium mt-1">Assign students to peer-programming groups where high-scorers mentor the struggling quadrant.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-gray-300 border-2 border-white shadow-sm" />
                  <h5 className="text-xs font-black text-gray-900 uppercase">Day 3: Re-Assessment</h5>
                  <p className="text-[11px] text-gray-500 font-medium mt-1">Deploy an AI generated 10-question micro-quiz strictly focused on factorization.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
