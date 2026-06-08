import { Search, Filter, Download, Eye, Clock, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import PortalHeader from './PortalHeader';

interface ReportCard {
  id: string;
  name: string;
  date: string;
  author: string;
  type: "academic" | "strategic" | "diagnostic" | "health";
  status: "ready" | "processing" | "archived";
}

interface ReportCenterProps {
  role: "student" | "teacher" | "principal" | "management";
  onPreview: (id: string) => void;
  onDownload: (id: string) => void;
  reports: ReportCard[];
  title?: string;
  subtitle?: string;
}

const typeColors = {
  academic: "bg-blue-100 text-blue-700 border-blue-200",
  strategic: "bg-purple-100 text-purple-700 border-purple-200",
  diagnostic: "bg-amber-100 text-amber-700 border-amber-200",
  health: "bg-emerald-100 text-emerald-700 border-emerald-200"
};

export default function ReportCenter({ onPreview, onDownload, reports, title, subtitle }: ReportCenterProps) {
  const defaultTitle = "Executive Report Center";
  const defaultSubtitle = "Premium repository for specialized intelligence briefings";

  return (
    <div className="flex flex-col gap-8">
      <PortalHeader title={title || defaultTitle} subtitle={subtitle || defaultSubtitle} />

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-2xl border border-gray-150 shadow-sm relative z-10">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search reports, topics, or dates..." 
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-4 py-2.5 text-xs font-semibold focus:outline-none focus:border-[#0052FF] focus:bg-white transition-colors"
          />
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-gray-50 border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl text-[11px] font-bold hover:bg-gray-100 transition-colors cursor-pointer">
            <Filter className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>
          <select className="bg-gray-50 border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl text-[11px] font-bold focus:outline-none focus:border-[#0052FF] cursor-pointer appearance-none pr-8 relative">
            <option>Recent Reports</option>
            <option>Favorites</option>
            <option>Archived</option>
          </select>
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
              <div className={`px-2.5 py-1 rounded-md border text-[9px] font-black uppercase tracking-wider ${typeColors[report.type]}`}>
                {report.type}
              </div>
              <button className="text-gray-300 hover:text-amber-400 transition-colors cursor-pointer">
                <Star className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <h3 className="text-sm font-bold text-gray-900 mb-1 leading-snug group-hover:text-[#0052FF] transition-colors">{report.name}</h3>
            
            <div className="flex items-center gap-2 text-[10px] text-gray-500 font-semibold mb-6">
              <Clock className="w-3 h-3" />
              <span>{report.date}</span>
              <span>•</span>
              <span>{report.author}</span>
            </div>

            {/* Actions */}
            <div className="mt-auto pt-5 border-t border-gray-100 flex gap-2">
              <button 
                onClick={() => onPreview(report.id)}
                className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 px-3 py-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-gray-200"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview</span>
              </button>
              <button 
                onClick={() => onDownload(report.id)}
                className="flex-1 bg-[#0052FF] hover:bg-[#0040D0] text-white px-3 py-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export PDF</span>
              </button>
            </div>
            
            {/* Background flourish */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gray-50 rounded-full -z-10 group-hover:bg-[#0052FF]/5 transition-colors"></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
