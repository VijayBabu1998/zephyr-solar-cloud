import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'Anonymous',
  sentence: () => faker.lorem?.sentence?.() || 'Prayer request',
  paragraph: () => faker.lorem?.paragraph?.() || 'Please pray for my family and friends.',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  boolean: () => faker.datatype?.boolean?.() || false,
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function PrayerRequestList({ prayerRequests = [] }) {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);

  const filtered = prayerRequests.filter(req => {
    if (filter === 'all') return true;
    if (filter === 'anonymous') return req.isAnonymous;
    if (filter === 'named') return !req.isAnonymous;
    return true;
  });

  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display']">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={variants}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl text-[#333333] mb-2">Prayer Requests</h1>
          <p className="text-lg text-[#333333] opacity-80 mb-10">Review and pray for the needs of our community.</p>

          <div className="flex gap-3 mb-10">
            <button
              onClick={() => setFilter('all')}
              className={`px-5 py-2 rounded-xl text-sm transition-all duration-300 ${filter === 'all' ? 'bg-[#F5C242] text-white shadow-[0_4px_20px_rgba(245,194,66,0.35)]' : 'bg-white text-[#333333] hover:bg-[#F5C242] hover:text-white'}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('anonymous')}
              className={`px-5 py-2 rounded-xl text-sm transition-all duration-300 ${filter === 'anonymous' ? 'bg-[#F5C242] text-white shadow-[0_4px_20px_rgba(245,194,66,0.35)]' : 'bg-white text-[#333333] hover:bg-[#F5C242] hover:text-white'}`}
            >
              Anonymous
            </button>
            <button
              onClick={() => setFilter('named')}
              className={`px-5 py-2 rounded-xl text-sm transition-all duration-300 ${filter === 'named' ? 'bg-[#F5C242] text-white shadow-[0_4px_20px_rgba(245,194,66,0.35)]' : 'bg-white text-[#333333] hover:bg-[#F5C242] hover:text-white'}`}
            >
              Named
            </button>
          </div>

          <AnimatePresence>
            <motion.div
              layout
              className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((req, idx) => (
                <motion.div
                  key={req.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-6 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-500 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#B784E3] bg-opacity-10 flex items-center justify-center">
                        <Icon name="User" className="w-5 h-5 text-[#B784E3]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#333333] font-medium">
                          {req.isAnonymous ? 'Anonymous' : req.requesterName}
                        </p>
                        <p className="text-xs text-[#333333] opacity-60">
                          {format(new Date(req.createdAt), 'MMM dd, yyyy')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {req.isUrgent && (
                        <span className="px-2 py-1 rounded-full text-xs bg-[#F5C242] bg-opacity-20 text-[#F5C242] font-semibold">
                          Urgent
                        </span>
                      )}
                      <button
                        onClick={() => setSelectedId(selectedId === req.id ? null : req.id)}
                        className="text-[#B784E3] hover:text-[#333333] transition-colors duration-300"
                      >
                        <Icon name={selectedId === req.id ? 'ChevronUp' : 'ChevronDown'} className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-lg text-[#333333] font-semibold mb-2 group-hover:text-[#B784E3] transition-colors duration-300">
                    {req.title}
                  </h3>

                  <AnimatePresence>
                    {selectedId === req.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="overflow-hidden"
                      >
                        <p className="text-[#333333] opacity-80 leading-relaxed mt-3">
                          {req.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-4 flex items-center gap-3 text-sm text-[#333333] opacity-70">
                    <div className="flex items-center gap-1">
                      <Icon name="Heart" className="w-4 h-4" />
                      <span>{req.prayerCount}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="CheckCircle" className="w-4 h-4" />
                      <span>{req.status}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Icon name="Inbox" className="w-12 h-12 mx-auto text-[#B784E3] opacity-40 mb-4" />
              <p className="text-[#333333] opacity-60">No prayer requests match the selected filter.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}