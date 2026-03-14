import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ServicePlanTable({ services = [] }) {
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sortKey, setSortKey] = useState('date');
  const [sortDir, setSortDir] = useState('desc');

  const toggleExpand = id => setExpanded(prev => (prev === id ? null : id));

  const filtered = services.filter(s => {
    if (filter === 'all') return true;
    return s.status === filter;
  });

  const sorted = [...filtered].sort((a, b) => {
    const valA = a[sortKey];
    const valB = b[sortKey];
    if (sortDir === 'asc') return valA > valB ? 1 : -1;
    return valA < valB ? 1 : -1;
  });

  const handleSort = key => {
    if (sortKey === key) setSortDir(prev => (prev === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('asc'); }
  };

  const statusBadge = status => {
    const base = 'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full';
    if (status === 'upcoming') return `${base} bg-[#F5C242]/10 text-[#F5C242] border border-[#F5C242]/20`;
    if (status === 'completed') return `${base} bg-green-100 text-green-700 border border-green-200`;
    return `${base} bg-gray-100 text-gray-700 border border-gray-200`;
  };

  return (
    <div className="w-full bg-[#F9F8F6] text-[#333333] font-['Playfair_Display']">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="container mx-auto px-4 md:px-6 py-12 md:py-24"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Service Plans</h2>
            <p className="mt-2 text-gray-600">Browse, search and archive worship service outlines.</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#B784E3] transition"
            >
              <option value="all">All Status</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
            </select>
            <button
              onClick={() => handleSort('date')}
              className="px-3 py-2 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 active:scale-95 transition flex items-center gap-2"
            >
              <Icon name="ArrowUpDown" className="w-4 h-4" />
              <span className="hidden sm:inline">Date</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {sorted.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <Icon name="CalendarX" className="w-12 h-12 mx-auto text-gray-400" />
              <p className="mt-4 text-gray-600">No service plans found.</p>
            </motion.div>
          )}

          <div className="grid gap-6">
            {sorted.map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-gray-100 overflow-hidden"
              >
                <div className="flex items-start justify-between p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 flex items-center justify-center bg-[#B784E3]/10 rounded-xl">
                      <Icon name="Cross" className="w-6 h-6 text-[#B784E3]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#333333]">{srv.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {format(new Date(srv.date), 'EEEE, MMMM d, yyyy')} • {srv.time}
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <span className={statusBadge(srv.status)}>{srv.status}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm text-gray-600">{srv.sermon.title}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleExpand(srv.id)}
                    className="p-2 rounded-lg hover:bg-gray-50 active:scale-95 transition"
                  >
                    <Icon
                      name={expanded === srv.id ? 'ChevronUp' : 'ChevronDown'}
                      className="w-5 h-5 text-gray-500"
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {expanded === srv.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="border-t border-gray-100"
                    >
                      <div className="p-6 grid md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-3">Sermon Details</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-start gap-2">
                              <Icon name="User" className="w-4 h-4 text-gray-400 mt-0.5" />
                              <div>
                                <span className="text-gray-600">Preacher:</span>
                                <span className="ml-2 text-gray-800">{srv.sermon.preacher}</span>
                              </div>
                            </div>
                            <div className="flex items-start gap-2">
                              <Icon name="BookOpen" className="w-4 h-4 text-gray-400 mt-0.5" />
                              <div>
                                <span className="text-gray-600">Scripture:</span>
                                <span className="ml-2 text-gray-800">{srv.sermon.scripture}</span>
                              </div>
                            </div>
                            <div className="flex items-start gap-2">
                              <Icon name="Clock" className="w-4 h-4 text-gray-400 mt-0.5" />
                              <div>
                                <span className="text-gray-600">Duration:</span>
                                <span className="ml-2 text-gray-800">{srv.sermon.duration}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-gray-800 mb-3">Worship Songs</h4>
                          <ul className="space-y-2">
                            {srv.songs.map((song, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                                <Icon name="Music" className="w-4 h-4 text-gray-400" />
                                {song}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="px-6 pb-6 flex items-center justify-between">
                        <div className="text-xs text-gray-500">
                          Last updated {format(new Date(srv.updatedAt), 'MMM d, yyyy h:mm a')}
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 active:scale-95 transition">
                            Edit
                          </button>
                          <button className="px-3 py-1.5 text-sm bg-[#F5C242] text-white rounded-lg hover:bg-[#F5C242]/90 active:scale-95 transition shadow-sm">
                            Duplicate
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}