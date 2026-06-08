
import NotificationCenter from './NotificationCenter';
import { Search } from 'lucide-react';

interface PortalHeaderProps {
  title?: string;
  subtitle?: string;
}

export default function PortalHeader({ title, subtitle }: PortalHeaderProps) {
  return (
    <div className="w-full flex justify-between items-start mb-8">
      <div>
        {title && <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wide">{title}</h1>}
        {subtitle && <p className="text-xs text-gray-400 font-semibold mt-1">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        {/* Quick Search Shortcut Hint */}
        <div className="hidden sm:flex items-center gap-2 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-full text-gray-400">
          <Search className="w-3 h-3" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Cmd + K</span>
        </div>
        <NotificationCenter />
      </div>
    </div>
  );
}
