import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FileText, User, Users, GraduationCap, Building, Check } from "lucide-react";
import StudentReport from "./ui/reports/StudentReport";
import TeacherReport from "./ui/reports/TeacherReport";
import PrincipalReport from "./ui/reports/PrincipalReport";
import ManagementReport from "./ui/reports/ManagementReport";
import { useDatabase } from "../context/DatabaseContext";

// Import all 10 distinct PDF generation engines
import {
  generateStudentOverallPDF,
  generateStudentSubjectPDF,
  generateStudentMockPDF,
  generateTeacherCohortPDF,
  generateTeacherInterventionPDF,
  generateTeacherAssessmentPDF,
  generatePrincipalCampusPDF,
  generatePrincipalEducatorPDF,
  generateManagementPortfolioPDF,
  generateManagementROIPDF
} from "../utils/pdfExport";

const reportSubTypes = {
  student: [
    { id: "overall", label: "Overall Portfolio" },
    { id: "subject", label: "Subject Diagnostic" },
    { id: "mock", label: "Mock Exam Report" }
  ],
  teacher: [
    { id: "cohort", label: "Cohort Health" },
    { id: "intervention", label: "Intervention Profile" },
    { id: "assessment", label: "Assessment Analysis" }
  ],
  principal: [
    { id: "campus", label: "Campus Strategy" },
    { id: "educator", label: "Educator Ledger" }
  ],
  management: [
    { id: "portfolio", label: "Global Portfolio" },
    { id: "roi", label: "Budget vs ROI Matrix" }
  ]
};

export default function ReportPDFPreview() {
  const [activeReport, setActiveReport] = useState<"student" | "teacher" | "principal" | "management">("student");
  const [activeReportType, setActiveReportType] = useState<string>("overall");
  const [downloading, setDownloading] = useState(false);
  const db = useDatabase();

  const handleRoleChange = (role: any) => {
    setActiveReport(role);
    // Reset to the first subtype of the new role
    setActiveReportType(reportSubTypes[role as keyof typeof reportSubTypes][0].id);
  };

  const triggerDownload = () => {
    setDownloading(true);
    
    const data = {
      assessments: db?.assessments || [],
      submissions: db?.submissions || [],
      profiles: db?.profiles
    };

    // Route to the extremely specific, 100% efficient generation function
    if (activeReport === "student") {
      if (activeReportType === "overall") generateStudentOverallPDF(data);
      if (activeReportType === "subject") generateStudentSubjectPDF(data);
      if (activeReportType === "mock") generateStudentMockPDF(data);
    } else if (activeReport === "teacher") {
      if (activeReportType === "cohort") generateTeacherCohortPDF(data);
      if (activeReportType === "intervention") generateTeacherInterventionPDF(data);
      if (activeReportType === "assessment") generateTeacherAssessmentPDF(data);
    } else if (activeReport === "principal") {
      if (activeReportType === "campus") generatePrincipalCampusPDF(data);
      if (activeReportType === "educator") generatePrincipalEducatorPDF(data);
    } else if (activeReport === "management") {
      if (activeReportType === "portfolio") generateManagementPortfolioPDF(data);
      if (activeReportType === "roi") generateManagementROIPDF(data);
    }

    setTimeout(() => setDownloading(false), 800);
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto p-4 sm:p-6 bg-white/40 border border-white/60 rounded-3xl shadow-lg backdrop-blur-md">
      
      {/* Upper Navigation Selector */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between border-b border-gray-100 pb-5 mb-6 gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#0052FF] tracking-wider">Report Hub</span>
          <h3 className="text-xl font-bold text-gray-900 leading-tight">Stakeholder Report Previews</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Main Role Selection */}
          {[
            { id: "student", label: "Student", icon: User },
            { id: "teacher", label: "Teacher", icon: Users },
            { id: "principal", label: "Principal", icon: GraduationCap },
            { id: "management", label: "Management", icon: Building },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = activeReport === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleRoleChange(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                  isSelected 
                    ? "bg-[#121214] text-white shadow-sm" 
                    : "bg-white text-gray-600 hover:text-gray-900 border border-gray-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="w-px h-6 bg-gray-300 mx-2 hidden sm:block" />

          {/* Sub-type Selection & Download */}
          <div className="flex items-center gap-2 bg-gray-100/50 p-1 rounded-full border border-gray-200">
            <select 
              value={activeReportType}
              onChange={(e) => setActiveReportType(e.target.value)}
              className="bg-transparent text-xs font-bold text-gray-700 outline-none px-3 py-1 cursor-pointer"
            >
              {reportSubTypes[activeReport].map(type => (
                <option key={type.id} value={type.id}>{type.label}</option>
              ))}
            </select>

            {/* Download Button */}
            <button 
              onClick={triggerDownload}
              disabled={downloading}
              className="flex items-center gap-2 bg-[#0052FF] hover:bg-[#0040D0] text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-sm transition-colors shrink-0 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {downloading ? (
                <>
                  <Check className="w-3.5 h-3.5 animate-bounce" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Main Preview Container */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-8 items-stretch">
        
        {/* A4 Paper Canvas representation */}
        <div className={`bg-[#E5E7EB] p-6 rounded-2xl flex justify-center items-start overflow-x-auto overflow-y-auto max-h-[800px] custom-scrollbar`}>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReport}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2 }}
              className="origin-top transform xl:scale-90 2xl:scale-100 transition-transform"
            >
              <div id="pdf-export-container">
                {activeReport === "student" && <StudentReport />}
                {activeReport === "teacher" && <TeacherReport />}
                {activeReport === "principal" && <PrincipalReport />}
                {activeReport === "management" && <ManagementReport />}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Informational Context (Right Panel) */}
        <div className="flex flex-col justify-between py-2 text-left">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-gray-900 tracking-wide flex items-center gap-1.5 uppercase">
              <FileText className="w-4 h-4 text-[#0052FF]" /> 10-Tiered PDF Engine
            </span>

            <p className="text-[11.5px] leading-relaxed text-gray-500 font-semibold">
              The AIOS reporting engine now contains 10 totally distinct HTML/CSS structural templates.
            </p>

            <div className="flex flex-col gap-2 bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-emerald-600 block mb-1">Selected Format:</span>
              <span className="text-[12px] font-black text-emerald-900">
                {reportSubTypes[activeReport].find(t => t.id === activeReportType)?.label}
              </span>
              <span className="text-[10px] font-medium text-emerald-700 leading-relaxed mt-1">
                Zero shared templates. Each PDF generates a completely bespoke UI tailored strictly for this specific use case.
              </span>
            </div>
          </div>

          <div className="bg-gray-900 text-white rounded-xl p-4 mt-6 border border-white/5">
            <span className="text-[9px] uppercase tracking-widest text-[#0052FF] font-bold">Generator Ready</span>
            <p className="text-[10px] text-gray-300 leading-relaxed font-semibold mt-1">
              Select a sub-report from the dropdown above and click download to compile the unique document instance.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
