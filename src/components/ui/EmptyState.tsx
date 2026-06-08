
import { motion } from 'framer-motion';
import { Inbox, FileText, Search } from 'lucide-react';

interface EmptyStateProps {
  icon?: 'inbox' | 'file' | 'search';
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({ icon = 'inbox', title, description, actionLabel, onAction }: EmptyStateProps) {
  const IconComponent = icon === 'inbox' ? Inbox : icon === 'search' ? Search : FileText;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-16 px-6 text-center bg-[#FFFFFF]/30 rounded-3xl border border-gray-100/50"
    >
      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-400">
        <IconComponent className="w-8 h-8" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 max-w-[300px] font-medium leading-relaxed mb-6">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="bg-[#0052FF] hover:bg-[#0040D0] text-white px-6 py-2.5 rounded-full text-xs font-bold transition-all shadow-sm hover:shadow-md cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
}
