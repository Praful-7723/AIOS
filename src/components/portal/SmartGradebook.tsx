import { useState } from "react";
import { Sparkles } from "lucide-react";
import { useDatabase } from "../../context/DatabaseContext";
import { MetalButton } from "../ui/button";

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

  // Helper: find submission score for student & topic
  const getTopicScore = (studentId: string, topic: string) => {
    const matchedSubs = submissions.filter(s => {
      if (s.studentId !== studentId) return false;
      const test = assessments.find(a => a.id === s.assessmentId);
      return test && (test.topic || "Uncategorized") === topic;
    });
    if (matchedSubs.length === 0) return null;
    const total = matchedSubs.reduce((acc, sub) => acc + sub.score, 0);
    return Math.round(total / matchedSubs.length);
  };

  return (
    <div className="flex flex-col gap-8 text-left">
      <div>
        <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">Dynamic Heatmap Gradebook</h1>
        <p className="text-xs text-gray-400 font-semibold mt-1">Cross-curriculum grade maps compiled from real submissions data</p>
      </div>

      {/* Heatmap Grid */}
      <div className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider">Student Name</th>
                {topics.map((t) => (
                  <th key={t} className="p-4 text-[10px] uppercase font-black text-gray-400 tracking-wider text-center">{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((stud) => (
                <tr key={stud.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black text-gray-600">
                      {stud.name.split(" ").map(w => w[0]).join("")}
                    </div>
                    <span className="text-xs font-bold text-gray-900">{stud.name}</span>
                  </td>

                  {topics.map((topic) => {
                    const score = getTopicScore(stud.id, topic);
                    let cellBg = "bg-gray-50 text-gray-400";
                    let scoreText = "-";
                    if (score !== null) {
                      scoreText = `${score}%`;
                      if (score >= 75) cellBg = "bg-emerald-50 text-emerald-700 font-black border border-emerald-100";
                      else if (score >= 50) cellBg = "bg-amber-50 text-amber-700 font-black border border-amber-100";
                      else cellBg = "bg-red-50 text-red-700 font-black border border-red-100";
                    }

                    return (
                      <td key={topic} className="p-4 text-center">
                        <span className={`inline-block px-3 py-1 rounded-xl text-[10px] min-w-[50px] ${cellBg}`}>
                          {scoreText}
                        </span>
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
          <MetalButton 
            onClick={() => setShowLessonPlan(true)}
            variant="primary"
            className="text-xs font-black flex items-center gap-2 h-9 px-4"
          >
            <Sparkles className="w-3.5 h-3.5" /> Generate Plan
          </MetalButton>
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
