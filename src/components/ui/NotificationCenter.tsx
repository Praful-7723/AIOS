import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCircle2, AlertCircle, FileText, Sparkles } from 'lucide-react';

export default function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'Assessment Published', desc: 'Grade 8 Mid-Term has been published to all divisions.', type: 'success', time: '2m ago', read: false },
    { id: '2', title: 'Weak Topic Alert', desc: 'Algebra quadratic accuracy dropped below 60%.', type: 'alert', time: '1h ago', read: false },
    { id: '3', title: 'AI Report Generated', desc: 'Monthly cross-category performance report is ready.', type: 'info', time: '3h ago', read: true },
    { id: '4', title: 'Practice Assigned', desc: 'New remedial optics practice assigned to 12 students.', type: 'action', time: '1d ago', read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors relative cursor-pointer shadow-sm hover:shadow-md"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-12 right-0 w-[350px] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 text-left"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">Notifications</h3>
              <button onClick={markAllRead} className="text-[10px] font-bold text-[#0052FF] hover:underline cursor-pointer">
                Mark all read
              </button>
            </div>
            
            <div className="max-h-[400px] overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-xs text-gray-500 font-medium">No new notifications</div>
              ) : (
                notifications.map((n) => (
                  <div 
                    key={n.id} 
                    className={`flex items-start gap-3 p-4 border-b border-gray-50 transition-colors ${!n.read ? 'bg-blue-50/30' : 'hover:bg-gray-50/50'}`}
                  >
                    <div className="shrink-0 mt-1">
                      {n.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                      {n.type === 'alert' && <AlertCircle className="w-4 h-4 text-amber-500" />}
                      {n.type === 'info' && <FileText className="w-4 h-4 text-[#0052FF]" />}
                      {n.type === 'action' && <Sparkles className="w-4 h-4 text-purple-500" />}
                    </div>
                    <div className="flex-1">
                      <p className={`text-[11.5px] mb-0.5 ${!n.read ? 'font-bold text-gray-900' : 'font-semibold text-gray-700'}`}>
                        {n.title}
                      </p>
                      <p className="text-[10px] text-gray-500 font-medium leading-relaxed mb-1">{n.desc}</p>
                      <span className="text-[9px] text-gray-400 font-bold uppercase">{n.time}</span>
                    </div>
                    {!n.read && (
                      <div className="w-2 h-2 rounded-full bg-[#0052FF] shrink-0 mt-1"></div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="p-3 border-t border-gray-100 bg-gray-50/50 text-center">
              <button className="text-[10px] font-bold text-gray-500 hover:text-gray-900 uppercase tracking-widest cursor-pointer transition-colors">
                View History
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
