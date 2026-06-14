import { useState } from 'react';
import { Search, Filter, Download, Eye, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PortalHeader from './PortalHeader';
import StudentReport from './reports/StudentReport';
import TeacherReport from './reports/TeacherReport';
import PrincipalReport from './reports/PrincipalReport';
import ManagementReport from './reports/ManagementReport';
import { useDatabase } from '../../context/DatabaseContext';

// Import our premium button and folder components
import { Button, LiquidButton, MetalButton } from './button';
import { Folder } from './folder';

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
} from '../../utils/pdfExport';

interface ReportCenterProps {
  role: "student" | "teacher" | "principal" | "management";
  title?: string;
  subtitle?: string;
}

const subTypes = {
  student: [
    { id: "overall", label: "Overall Portfolio", desc: "Holistic academic health & XP ranking", color: "bg-blue-100 text-blue-700 border-blue-200" },
    { id: "subject", label: "Subject Diagnostic", desc: "Topic mastery radar charts & remediation", color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
    { id: "mock", label: "Mock Exam Report", desc: "Question-by-question timing and errors", color: "bg-purple-100 text-purple-700 border-purple-200" }
  ],
  teacher: [
    { id: "cohort", label: "Cohort Health", desc: "Class bell curves and standard deviations", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { id: "intervention", label: "Intervention Profile", desc: "At-risk roster and corrective actions", color: "bg-rose-100 text-rose-700 border-rose-200" },
    { id: "assessment", label: "Assessment Analysis", desc: "Test item difficulty breakdown", color: "bg-amber-100 text-amber-700 border-amber-200" }
  ],
  principal: [
    { id: "campus", label: "Campus Strategy", desc: "Department comparisons & macro alerts", color: "bg-slate-100 text-slate-700 border-slate-200" },
    { id: "educator", label: "Educator Ledger", desc: "Teacher performance ratings & YoY growth", color: "bg-sky-100 text-sky-700 border-sky-200" }
  ],
  management: [
    { id: "portfolio", label: "Global Portfolio", desc: "Cross-campus operational intelligence", color: "bg-rose-100 text-rose-800 border-rose-200" },
    { id: "roi", label: "Budget vs ROI Matrix", desc: "Financial efficiency and score impacts", color: "bg-amber-100 text-amber-800 border-amber-200" }
  ]
};

const folderColorMap: Record<string, "blue" | "black" | "grey" | "yellow" | "orange" | "red"> = {
  overall: "blue",
  subject: "yellow",
  mock: "orange",
  cohort: "blue",
  intervention: "red",
  assessment: "orange",
  campus: "black",
  educator: "blue",
  portfolio: "black",
  roi: "yellow",
};

const metalVariantMap: Record<string, "default" | "primary" | "success" | "error" | "gold" | "bronze"> = {
  overall: "primary",
  subject: "gold",
  mock: "bronze",
  cohort: "success",
  intervention: "error",
  assessment: "bronze",
  campus: "primary",
  educator: "gold",
  portfolio: "primary",
  roi: "success",
};

export default function ReportCenter({ role, title, subtitle }: ReportCenterProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const db = useDatabase();

  const handleDownload = (typeId: string) => {
    setDownloadingId(typeId);
    
    const data = {
      assessments: db?.assessments || [],
      submissions: db?.submissions || [],
      profiles: db?.profiles
    };

    if (role === "student") {
      if (typeId === "overall") generateStudentOverallPDF(data);
      if (typeId === "subject") generateStudentSubjectPDF(data);
      if (typeId === "mock") generateStudentMockPDF(data);
    } else if (role === "teacher") {
      if (typeId === "cohort") generateTeacherCohortPDF(data);
      if (typeId === "intervention") generateTeacherInterventionPDF(data);
      if (typeId === "assessment") generateTeacherAssessmentPDF(data);
    } else if (role === "principal") {
      if (typeId === "campus") generatePrincipalCampusPDF(data);
      if (typeId === "educator") generatePrincipalEducatorPDF(data);
    } else if (role === "management") {
      if (typeId === "portfolio") generateManagementPortfolioPDF(data);
      if (typeId === "roi") generateManagementROIPDF(data);
    }

    setTimeout(() => setDownloadingId(null), 800);
  };

  const reports = subTypes[role];

  return (
    <div className="flex flex-col gap-8 relative">
      <PortalHeader title={title || "Executive Report Center"} subtitle={subtitle || "Premium repository for specialized intelligence briefings"} />

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-2xl border border-gray-150 shadow-sm relative z-10">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search report templates..." 
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-4 py-2.5 text-xs font-semibold focus:outline-none focus:border-[#0052FF] focus:bg-white transition-colors"
          />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="default" className="flex items-center gap-2 text-[11px] font-black h-9 px-4 rounded-xl border border-gray-200 text-gray-700 bg-gray-50 hover:bg-gray-100">
            <Filter className="w-3.5 h-3.5" />
            <span>Filters</span>
          </Button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {reports.map((report, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={report.id} 
            className="bg-white border border-gray-150 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col group relative overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex justify-between items-start mb-4">
              <div className={`px-2.5 py-1 rounded-md border text-[9px] font-black uppercase tracking-wider ${report.color}`}>
                Template Available
              </div>
              <div className="transform scale-75 origin-top-right transition-transform group-hover:scale-90 duration-300">
                <Folder color={folderColorMap[report.id]} size="sm" label={report.label.split(" ")[0]} />
              </div>
            </div>

            {/* Content */}
            <h3 className="text-base font-black text-gray-900 mb-2 leading-snug group-hover:text-[#0052FF] transition-colors">{report.label}</h3>
            
            <div className="text-[11px] text-gray-500 font-medium mb-8 leading-relaxed">
              {report.desc}
            </div>

            {/* Actions */}
            <div className="mt-auto pt-5 border-t border-gray-100 flex items-center gap-3">
              <LiquidButton 
                onClick={() => setPreviewOpen(true)}
                variant="outline"
                size="default"
                className="flex-1 text-[11px] font-bold h-9 border border-gray-200"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Live Preview</span>
              </LiquidButton>
              <MetalButton 
                onClick={() => handleDownload(report.id)}
                disabled={downloadingId !== null}
                variant={metalVariantMap[report.id]}
                className="flex-1 text-[11px] font-bold h-9"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{downloadingId === report.id ? "Building..." : "Export PDF"}</span>
              </MetalButton>
            </div>
            
            {/* Background flourish */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gray-50 rounded-full -z-10 group-hover:bg-[#0052FF]/5 transition-colors"></div>
          </motion.div>
        ))}
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {previewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
              onClick={() => setPreviewOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-gray-100 rounded-3xl shadow-2xl overflow-y-auto custom-scrollbar flex flex-col"
            >
              <div className="sticky top-0 z-10 flex justify-between items-center bg-white/80 backdrop-blur-md px-6 py-4 border-b border-gray-200">
                <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#0052FF]" /> Layout Preview Canvas
                </h2>
                <Button variant="ghost" size="icon" onClick={() => setPreviewOpen(false)} className="rounded-full hover:bg-gray-100">
                  <X className="w-5 h-5 text-gray-500" />
                </Button>
              </div>
              <div className="p-4 sm:p-8 flex justify-center origin-top">
                <div className="shadow-lg border border-gray-200 bg-white" style={{ width: '210mm', minHeight: '297mm', transform: 'scale(0.85)', transformOrigin: 'top center' }}>
                  {role === "student" && <StudentReport />}
                  {role === "teacher" && <TeacherReport />}
                  {role === "principal" && <PrincipalReport />}
                  {role === "management" && <ManagementReport />}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

