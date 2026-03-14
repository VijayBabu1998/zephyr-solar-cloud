import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AnnouncementList from '../components/AnnouncementList';
import ProtectedRoute from '../components/ProtectedRoute';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  sentence: () => faker.lorem?.sentence?.() || 'Important announcement',
  paragraph: () => faker.lorem?.paragraph?.() || 'Please read this important message from the church leadership.',
  recentDate: () => faker.date?.recent?.(30)?.toISOString?.() || new Date().toISOString(),
  boolean: () => faker.datatype?.boolean?.() || false,
  arrayElement: (arr) => arr[Math.floor(Math.random() * arr.length)] || arr[0],
  int: (options = { min: 1, max: 10 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 10) + 1,
};

const generateMockAnnouncements = (count = 12) => {
  const languages = ['en', 'hi', 'ta', 'te', 'ml', 'kn'];
  const categories = ['General', 'Worship', 'Events', 'Prayer', 'Community', 'Youth'];
  const priorities = ['normal', 'high', 'urgent'];
  
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.sentence(),
    body: fake.paragraph(),
    category: fake.arrayElement(categories),
    priority: fake.arrayElement(priorities),
    language: fake.arrayElement(languages),
    isActive: fake.boolean(),
    publishedAt: fake.recentDate(),
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Announcements() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [announcements] = useState(() => generateMockAnnouncements(12));
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const filtered = announcements
    .filter(a => 
      (filterCategory === 'all' || a.category === filterCategory) &&
      (a.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
       a.body.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.publishedAt) - new Date(a.publishedAt);
      if (sortBy === 'priority') return b.priority === 'urgent' ? 1 : -1;
      return a.title.localeCompare(b.title);
    });

  const categories = [...new Set(announcements.map(a => a.category))];

  return (
    <ProtectedRoute role="member">
      <div className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display'] text-[#333333]">
        <Header 
          currentLanguage={currentLanguage} 
          onLanguageChange={setCurrentLanguage}
          isAuthenticated={true}
          userRole="member"
        />
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 md:px-6 py-12 md:py-24"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Announcements</h1>
              <p className="text-lg text-[#333333]/80 max-w-2xl mx-auto">
                Stay informed with the latest news and updates from our church community
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-6 md:p-8 mb-8">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search announcements..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                  />
                </div>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                >
                  <option value="all">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                >
                  <option value="date">Sort by Date</option>
                  <option value="priority">Sort by Priority</option>
                  <option value="title">Sort by Title</option>
                </select>
              </div>

              <div className="flex items-center gap-4 text-sm text-[#333333]/60">
                <Icon name="Info" className="w-4 h-4" />
                <span>Showing {filtered.length} of {announcements.length} announcements</span>
              </div>
            </div>

            <AnnouncementList announcements={filtered} />
          </div>
        </motion.div>

        <Footer 
          currentLanguage={currentLanguage} 
          onLanguageChange={setCurrentLanguage}
        />
      </div>
    </ProtectedRoute>
  );
}