import { lazy, Suspense, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProtectedRoute from '../components/ProtectedRoute';
import AnnouncementList from '../components/AnnouncementList';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  sentence: () => faker.lorem?.sentence?.() || 'Announcement',
  paragraph: () => faker.lorem?.paragraph?.() || 'Details here',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  amount: () => faker.finance?.amount?.() || '1000',
};

const generateMockData = () => ({
  stats: {
    members: fake.int({ min: 200, max: 500 }),
    attendance: fake.int({ min: 75, max: 95 }),
    donations: parseInt(fake.amount()),
    events: fake.int({ min: 5, max: 15 })
  },
  announcements: Array.from({ length: 3 }, () => ({
    id: fake.uuid(),
    title: fake.sentence(),
    body: fake.paragraph(),
    publishedAt: fake.recentDate(),
    language: 'en',
    isActive: true,
    priority: 'normal',
    category: 'General'
  })),
  events: Array.from({ length: 4 }, () => ({
    id: fake.uuid(),
    title: fake.sentence(),
    date: fake.recentDate(),
    type: 'worship',
    description: fake.paragraph(),
    time: '10:00 AM',
    location: 'Main Sanctuary',
    registeredCount: fake.int({ min: 20, max: 80 }),
    capacity: 100,
    volunteerSlots: fake.int({ min: 5, max: 15 })
  }))
});

const DashboardStats = ({ stats }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
  >
    {[
      { label: 'Members', value: stats.members, icon: 'Users', color: 'bg-gradient-to-br from-[#F5C242]/20 to-[#F5C242]/10' },
      { label: 'Attendance', value: `${stats.attendance}%`, icon: 'TrendingUp', color: 'bg-gradient-to-br from-[#B784E3]/20 to-[#B784E3]/10' },
      { label: 'Donations', value: `₹${stats.donations}`, icon: 'IndianRupee', color: 'bg-gradient-to-br from-[#F5C242]/20 to-[#F5C242]/10' },
      { label: 'Events', value: stats.events, icon: 'Calendar', color: 'bg-gradient-to-br from-[#B784E3]/20 to-[#B784E3]/10' }
    ].map((item, idx) => (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 + idx * 0.1, duration: 0.6 }}
        className={`${item.color} rounded-xl p-6 text-center shadow-[0_8px_24px_rgba(0,0,0,0.06)]`}
      >
        <Icon name={item.icon} className="w-8 h-8 mx-auto mb-3 text-[#333333]" />
        <div className="text-3xl font-bold text-[#333333] font-['Playfair_Display']">{item.value}</div>
        <div className="text-sm text-[#333333]/70">{item.label}</div>
      </motion.div>
    ))}
  </motion.div>
);

const QuickLinksGrid = () => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.4 }}
    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12"
  >
    {[
      { label: 'Directory', icon: 'Users', path: '/members', color: 'bg-[#F5C242]' },
      { label: 'Attendance', icon: 'CheckCircle', path: '/attendance', color: 'bg-[#B784E3]' },
      { label: 'Donations', icon: 'Heart', path: '/donations', color: 'bg-[#F5C242]' },
      { label: 'Events', icon: 'Calendar', path: '/events', color: 'bg-[#B784E3]' },
      { label: 'Ministry', icon: 'People', path: '/ministry-groups', color: 'bg-[#F5C242]' },
      { label: 'Reports', icon: 'BarChart', path: '/reports', color: 'bg-[#B784E3]' }
    ].map((link, idx) => (
      <motion.div
        key={idx}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 + idx * 0.1, duration: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`${link.color} text-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer`}
      >
        <Icon name={link.icon} className="w-10 h-10 mx-auto mb-3" />
        <div className="text-lg font-semibold">{link.label}</div>
      </motion.div>
    ))}
  </motion.div>
);

const UpcomingEvents = ({ events }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.6 }}
    className="bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] p-8"
  >
    <h3 className="text-2xl font-bold text-[#333333] font-['Playfair_Display'] mb-6">Upcoming Events</h3>
    <div className="space-y-4">
      {events.map((event, idx) => (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 + idx * 0.1, duration: 0.6 }}
          className="flex items-center justify-between p-4 bg-[#F9F8F6] rounded-xl hover:bg-[#F5C242]/10 transition-colors duration-300"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#F5C242]/20 to-[#B784E3]/20 rounded-full flex items-center justify-center">
              <Icon name="Calendar" className="w-6 h-6 text-[#333333]" />
            </div>
            <div>
              <div className="font-semibold text-[#333333]">{event.title}</div>
              <div className="text-sm text-[#333333]/70">{format(new Date(event.date), 'dd MMM yyyy')} at {event.time}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-[#333333]/70">{event.registeredCount} registered</div>
            <div className="text-xs text-[#B784E3]">{event.location}</div>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default function Home() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [data] = useState(() => generateMockData());

  const greetings = {
    en: 'Welcome back',
    hi: 'वापसी पर स्वागत है',
    ta: 'மீண்டும் வரவேற்கிறோம்',
    te: 'తిరిగి స్వాగతం',
    ml: 'തിരിച്ചെത്തിയതിൽ സന്തോഷം',
    kn: 'ತಿರುಗಿ ಬಂದಿದಕ್ಕೆ ಸ್ವಾಗತ'
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display'] text-[#333333]">
        <Header
          currentLanguage={currentLanguage}
          onLanguageChange={setCurrentLanguage}
          isAuthenticated={true}
          userRole="member"
        />

        <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-[#F5C242] to-[#B784E3] bg-clip-text text-transparent">
              {greetings[currentLanguage] || greetings.en}
            </h1>
            <p className="text-xl md:text-2xl text-[#333333]/80 max-w-2xl mx-auto">
              Your spiritual journey continues here. Let's grow together in faith and community.
            </p>
          </motion.div>

          <DashboardStats stats={data.stats} />
          <QuickLinksGrid />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <AnnouncementList announcements={data.announcements} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <UpcomingEvents events={data.events} />
            </motion.div>
          </div>
        </main>

        <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
          <Footer
            currentLanguage={currentLanguage}
            onLanguageChange={setCurrentLanguage}
          />
        </Suspense>
      </div>
    </ProtectedRoute>
  );
}