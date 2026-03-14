import React, { useState, lazy, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import ProtectedRoute from '../components/ProtectedRoute';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  futureDate: () => faker.date?.future?.()?.toISOString?.() || new Date(Date.now() + 86400000).toISOString(),
  sentence: () => faker.lorem?.sentence?.() || "Lorem ipsum dolor sit amet.",
  fullName: () => faker.person?.fullName?.() || "John Doe",
  arrayElement: (arr) => arr?.[Math.floor(Math.random() * arr.length)] || arr[0],
};

const generateMockServices = (count = 12) => {
  const types = ['morning', 'evening', 'youth', 'special'];
  const statuses = ['upcoming', 'completed'];
  const preachers = ['Pastor David', 'Rev. Sarah', 'Elder James', 'Minister Mary', 'Pastor Paul'];
  const songs = ['Amazing Grace', 'How Great Thou Art', 'Great Is Thy Faithfulness', 'Holy Holy Holy', 'It Is Well', 'Blessed Assurance', 'Old Rugged Cross', 'Victory in Jesus'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: fake.uuid(),
    date: i < 6 ? fake.futureDate() : fake.recentDate(),
    time: fake.arrayElement(['8:00 AM', '10:30 AM', '6:00 PM']),
    type: fake.arrayElement(types),
    status: i < 6 ? 'upcoming' : 'completed',
    title: fake.sentence(),
    sermon: {
      title: fake.sentence(),
      preacher: fake.arrayElement(preachers),
      scripture: fake.arrayElement(['John 3:16', 'Psalm 23', 'Romans 8:28', 'Matthew 5:1-12', 'Luke 15:11-32']),
      duration: fake.arrayElement(['30 min', '45 min', '60 min']),
    },
    songs: Array.from({ length: 4 }, () => fake.arrayElement(songs)),
    updatedAt: fake.recentDate(),
  }));
};

const Footer = lazy(() => import('../components/Footer'));

export default function ServicePlanning() {
  const [language, setLanguage] = useState('en');
  const [services] = useState(() => generateMockServices(12));

  const handleLanguageChange = (code) => setLanguage(code);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display'] text-[#333333]">
        <Header 
          currentLanguage={language} 
          onLanguageChange={handleLanguageChange} 
          isAuthenticated={true} 
          userRole="member" 
        />
        
        <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">Service Planning</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Plan and manage worship services with sermon archives, song lists, and scheduling tools.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
            className="mb-16"
          >
            <div className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold">Upcoming Services</h2>
                <button className="px-6 py-3 bg-[#F5C242] text-white rounded-xl hover:bg-[#F5C242]/90 active:scale-95 transition-all duration-300 font-sans font-medium">
                  <Icon name="Plus" className="w-4 h-4 inline mr-2" />
                  New Service
                </button>
              </div>
              
              <div className="grid gap-4">
                {services.filter(s => s.status === 'upcoming').slice(0, 3).map((service, idx) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.6 }}
                    className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-[#B784E3]/30 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#B784E3]/10 rounded-xl flex items-center justify-center">
                        <Icon name="Calendar" className="w-5 h-5 text-[#B784E3]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{service.title}</h3>
                        <p className="text-sm text-gray-600">{format(new Date(service.date), 'MMM d, yyyy')} at {service.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">{service.sermon.preacher}</span>
                      <button className="px-4 py-2 border border-[#B784E3]/30 text-[#B784E3] rounded-lg hover:bg-[#B784E3]/10 active:scale-95 transition-all duration-300">
                        Edit
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
          >
            <div className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
              <h2 className="text-3xl font-bold mb-6">Service Archive</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Date</th>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Service</th>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Preacher</th>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Sermon</th>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.filter(s => s.status === 'completed').slice(0, 5).map((service, idx) => (
                      <motion.tr
                        key={service.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05, duration: 0.4 }}
                        className="border-b border-gray-50 hover:bg-gray-50 transition-colors duration-200"
                      >
                        <td className="py-4 px-4 text-sm">{format(new Date(service.date), 'MMM d, yyyy')}</td>
                        <td className="py-4 px-4">
                          <div>
                            <div className="font-medium">{service.title}</div>
                            <div className="text-sm text-gray-500">{service.time}</div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-sm">{service.sermon.preacher}</td>
                        <td className="py-4 px-4">
                          <div>
                            <div className="text-sm font-medium">{service.sermon.title}</div>
                            <div className="text-xs text-gray-500">{service.sermon.scripture}</div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <button className="p-2 text-[#B784E3] hover:bg-[#B784E3]/10 rounded-lg transition-colors duration-200">
                            <Icon name="Eye" className="w-4 h-4" />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </main>

        <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
          <Footer currentLanguage={language} onLanguageChange={handleLanguageChange} />
        </Suspense>
      </div>
    </ProtectedRoute>
  );
}