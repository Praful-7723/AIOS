
import { motion } from 'framer-motion';

export default function LoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="w-full flex flex-col gap-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="w-full flex items-center gap-4">
          <motion.div 
            className="h-12 w-12 rounded-xl bg-gray-200/50"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
          />
          <div className="flex-1 flex flex-col gap-2">
            <motion.div 
              className="h-4 bg-gray-200/50 rounded-md w-3/4"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
            />
            <motion.div 
              className="h-3 bg-gray-100/50 rounded-md w-1/2"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
