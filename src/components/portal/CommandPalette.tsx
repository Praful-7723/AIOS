import { useState, useEffect, useRef } from "react";
import { Search, User, FileText, Activity, LayoutTemplate, X, HelpCircle, BookOpen, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDatabase } from "../../context/DatabaseContext";

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { assessments, questions, submissions } = useDatabase();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // 1. Dynamically build search index
  const searchIndex: any[] = [];
  
  // Add static routes
  searchIndex.push({ icon: LayoutTemplate, label: "Navigate to Dashboard", type: "Navigation", url: "#dash" });
  searchIndex.push({ icon: Activity, label: "School Performance Report", type: "Report", url: "#report" });

  // Add students from submissions
  const uniqueStudents = new Set<string>();
  submissions.forEach(s => {
    if (!uniqueStudents.has(s.studentName)) {
      uniqueStudents.add(s.studentName);
      searchIndex.push({ icon: User, label: `${s.studentName} - Student Profile`, type: "Student", url: `#student-${s.studentId}` });
    }
  });

  // Add assessments
  assessments.forEach(a => {
    searchIndex.push({ icon: FileText, label: `${a.title} (${a.topic})`, type: "Assessment", url: `#assessment-${a.id}` });
  });

  // Add questions
  questions.forEach(q => {
    searchIndex.push({ icon: HelpCircle, label: q.questionText.substring(0, 50) + "...", type: "Question", url: `#question-${q.id}` });
  });

  // Add Teachers
  searchIndex.push({ icon: User, label: "Anjali Sen - Mathematics", type: "Teacher", url: "#teacher-1" });
  searchIndex.push({ icon: User, label: "Rajiv Verma - Physics", type: "Teacher", url: "#teacher-2" });

  // Add Classes
  searchIndex.push({ icon: Users, label: "Grade 8 Division A", type: "Class", url: "#class-8a" });
  searchIndex.push({ icon: Users, label: "Grade 9 Division C", type: "Class", url: "#class-9c" });

  // Add Subjects
  searchIndex.push({ icon: BookOpen, label: "Mathematics", type: "Subject", url: "#subject-math" });
  searchIndex.push({ icon: BookOpen, label: "Physics", type: "Subject", url: "#subject-physics" });
  searchIndex.push({ icon: BookOpen, label: "Chemistry", type: "Subject", url: "#subject-chemistry" });

  // Add Reports
  searchIndex.push({ icon: FileText, label: "Q1 Academic Performance Summary", type: "Report", url: "#report-q1" });
  searchIndex.push({ icon: FileText, label: "Optics Quiz Cohort Analysis", type: "Report", url: "#report-optics" });

  // 2. Filter and Cap to 8 (Edge case: overflow prevention)
  const filtered = searchIndex
    .filter((r) => r.label.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 8);

  // Keyboard navigation for up/down/enter
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        // MOCK NAVIGATION EXECUTION
        console.log("Navigating to:", filtered[selectedIndex].url);
        setIsOpen(false);
      }
    }
  };

  // Reset index when query changes
  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setSelectedIndex(0);
  };
  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9999] flex items-start justify-center pt-[10vh]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="w-full max-w-2xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Input Header */}
          <div className="flex items-center gap-3 p-4 border-b border-gray-100">
            <Search className="w-5 h-5 text-gray-400" />
            <input 
              autoFocus
              ref={inputRef}
              type="text" 
              value={query}
              onChange={handleQueryChange}
              onKeyDown={handleInputKeyDown}
              placeholder="Search students, assessments, or type a command..."
              className="flex-1 bg-transparent border-none outline-none text-sm font-semibold text-gray-800 placeholder-gray-400"
            />
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 p-1 rounded-md text-[10px] font-bold uppercase flex items-center gap-1">
              <X className="w-3 h-3" /> ESC
            </button>
          </div>

          {/* Results Area */}
          <div className="max-h-96 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-gray-400 text-xs font-semibold">
                No matching results found for "{query}".
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <div className="px-3 pt-2 pb-1 text-[9px] uppercase font-bold tracking-widest text-gray-400">Suggestions</div>
                {filtered.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button 
                      key={idx}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        console.log("Navigating to:", item.url);
                        setIsOpen(false);
                      }}
                      className={`flex items-center justify-between w-full p-3 rounded-xl text-left transition-colors cursor-pointer ${
                        selectedIndex === idx 
                          ? "bg-[#0052FF]/10 text-[#0052FF]" 
                          : "hover:bg-gray-50 text-gray-800"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${selectedIndex === idx ? "text-[#0052FF]" : "text-gray-400"}`} />
                        <span className={`text-xs font-bold ${selectedIndex === idx ? "text-[#0052FF]" : "text-gray-800"}`}>{item.label}</span>
                      </div>
                      <span className={`text-[10px] font-bold border rounded px-2 py-0.5 ${
                        selectedIndex === idx 
                          ? "text-[#0052FF] border-[#0052FF]/30 bg-white" 
                          : "text-gray-400 border-gray-200"
                      }`}>{item.type}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 p-3 bg-gray-50 flex justify-between items-center text-[10px] text-gray-500 font-semibold">
            <div className="flex gap-4">
              <span>Use <kbd className="bg-white border border-gray-200 rounded px-1.5 py-0.5 text-gray-800 font-mono shadow-sm">↑</kbd> <kbd className="bg-white border border-gray-200 rounded px-1.5 py-0.5 text-gray-800 font-mono shadow-sm">↓</kbd> to navigate</span>
              <span><kbd className="bg-white border border-gray-200 rounded px-1.5 py-0.5 text-gray-800 font-mono shadow-sm">Enter</kbd> to select</span>
            </div>
            <span>Powered by AIOS Search</span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
