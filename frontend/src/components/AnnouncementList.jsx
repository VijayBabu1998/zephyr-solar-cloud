import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AnnouncementList({ announcements = [] }) {
  const [showInactive, setShowInactive] = useState(false);

  const displayed = announcements.filter(a => showInactive ? true : a.isActive);

  const langLabel = (lang) => {
    switch (lang) {
      case 'hi': return 'हिन्दी';
      case 'ta': return 'தமிழ்';
      case 'te': return 'తెలుగు';
      case 'ml': return 'മലയാളം';
      case 'kn': return 'ಕನ್ನಡ';
      default: return 'English';
    }
  };

  const priorityColor = (p) => {
    switch (p) {
      case 'urgent': return 'border-l-[#F5C242]';
      case 'high': return 'border-l-[#B784E3]';
      default: return 'border-l-transparent';
    }
  };

  return (
    <div className="w-full font-['Outfit']">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl text-[#333333] font-['Playfair_Display']">Announcements</h2>
        <button
          onClick={() => setShowInactive(s => !s)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#333333] shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_28px_rgba(0,0,0,0.08)] active:scale-95 transition-all duration-300"
        >
          <Icon name={showInactive ? 'EyeOff' : 'Eye'} size={16} />
          {showInactive ? 'Hide Inactive' : 'Show Inactive'}
        </button>
      </div>

      <AnimatePresence>
        {displayed.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center py-16 text-[#333333]/60"
          >
            <Icon name="VolumeX" size={48} className="mx-auto mb-4" />
            <p className="text-lg">No announcements at the moment.</p>
          </motion.div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayed.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className={`bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-6 border-l-4 ${priorityColor(item.priority)}`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs uppercase tracking-widest text-[#333333]/50">{item.category}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${item.isActive ? 'bg-[#F5C242]/10 text-[#333333]' : 'bg-gray-100 text-gray-500'}`}>
                  {item.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>

              <h3 className="text-xl text-[#333333] font-semibold mb-2">{item.title}</h3>
              <p className="text-[#333333]/80 mb-4 line-clamp-3">{item.body}</p>

              <div className="flex items-center justify-between text-sm text-[#333333]/60">
                <div className="flex items-center gap-2">
                  <Icon name="Calendar" size={14} />
                  <span>{format(new Date(item.publishedAt), 'dd MMM yyyy')}</span>
                </div>
                <span className="px-2 py-1 rounded-md bg-[#B784E3]/10 text-[#333333]">{langLabel(item.language)}</span>
              </div>

              {item.priority === 'urgent' && (
                <div className="mt-4 flex items-center gap-2 text-[#F5C242]">
                  <Icon name="AlertTriangle" size={16} />
                  <span className="text-sm font-medium">Urgent</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
}