import { lazy, Suspense, useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProtectedRoute from '../components/ProtectedRoute';
import DashboardStats from '../components/DashboardStats';
import AttendanceTable from '../components/AttendanceTable';
import DonationsTable from '../components/DonationsTable';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (options = { min: 1, max: 1000 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 1000),
  amount: () => parseFloat(faker.finance?.amount?.({ min: 1000, max: 50000 }) || '15000'),
  recentDate: () => faker.date?.recent?.(30)?.toISOString?.() || new Date().toISOString(),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  ministry: () => ['Worship', 'Youth', 'Children', 'Community'][Math.floor(Math.random() * 4)] || 'Worship',
  type: () => ['tithe', 'offering', 'expense'][Math.floor(Math.random() * 3)] || 'offering',
};

const generateMockAnalytics = () => ({
  memberStats: {
    total: fake.int({ min: 200, max: 500 }),
    growth: fake.int({ min: 5, max: 15 }),
  },
  attendanceData: {
    rate: fake.int({ min: 70, max: 95 }),
    weekly: Array.from({ length: 7 }, (_, i) => ({
      day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i],
      count: fake.int({ min: 80, max: 200 }),
    })),
  },
  financeData: {
    monthly: fake.amount(),
    change: fake.int({ min: -10, max: 20 }),
    monthlyBreakdown: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map(m => ({
      month: m,
      amount: fake.amount(),
    })),
  },
  groupStats: {
    active: fake.int({ min: 8, max: 15 }),
    total: fake.int({ min: 12, max: 20 }),
    distribution: [
      { name: 'Worship', value: fake.int({ min: 30, max: 50 }) },
      { name: 'Youth', value: fake.int({ min: 20, max: 40 }) },
      { name: 'Children', value: fake.int({ min: 15, max: 30 }) },
      { name: 'Community', value: fake.int({ min: 10, max: 25 }) },
    ],
  },
});

const generateMockAttendance = () => Array.from({ length: 60 }, () => ({
  id: fake.uuid(),
  name: fake.fullName(),
  ministry: fake.ministry(),
  date: fake.recentDate(),
  present: Math.random() > 0.3,
}));

const generateMockDonations = () => Array.from({ length: 40 }, () => ({
  id: fake.uuid(),
  donor: fake.fullName(),
  type: fake.type(),
  amount: fake.amount(),
  date: fake.recentDate(),
  receiptNumber: `RCP${fake.int({ min: 1000, max: 9999 })}`,
}));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function ReportsDashboard() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [analytics, setAnalytics] = useState(() => generateMockAnalytics());
  const [attendanceData, setAttendanceData] = useState(() => generateMockAttendance());
  const [donationData, setDonationData] = useState(() => generateMockDonations());
  const [activeTab, setActiveTab] = useState('overview');

  const exportCSV = (data, filename) => {
    const headers = Object.keys(data[0] || {});
    const rows = data.map(d => headers.map(h => d[h]));
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'attendance', label: 'Attendance', icon: 'Users' },
    { id: 'finance', label: 'Finance', icon: 'IndianRupee' },
  ];

  return (
    <ProtectedRoute role="admin">
      <div className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display'] text-[#333333]">
        <Header
          currentLanguage={currentLanguage}
          onLanguageChange={setCurrentLanguage}
          isAuthenticated={true}
          userRole="admin"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 md:px-6 py-12 md:py-24"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Reports Dashboard</h1>
              <p className="text-lg text-gray-600 mt-2">Comprehensive analytics and insights for church leadership</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => exportCSV(attendanceData, 'attendance')}
                className="px-4 py-2 bg-[#F5C242] text-white rounded-xl hover:bg-[#e0b13a] active:scale-95 transition-all duration-300 flex items-center gap-2"
              >
                <Icon name="Download" className="w-4 h-4" />
                Export Attendance
              </button>
              <button
                onClick={() => exportCSV(donationData, 'donations')}
                className="px-4 py-2 bg-[#B784E3] text-white rounded-xl hover:bg-[#9a6bc9] active:scale-95 transition-all duration-300 flex items-center gap-2"
              >
                <Icon name="Download" className="w-4 h-4" />
                Export Finance
              </button>
            </div>
          </div>

          <div className="flex gap-2 mb-8">
            {tabs.map((tab, idx) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-[#F5C242] text-white shadow-lg'
                    : 'bg-white text-[#333333] hover:bg-[#F5C242]/20'
                }`}
              >
                <Icon name={tab.icon} className="w-4 h-4" />
                {tab.label}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <DashboardStats analytics={analytics} />
              </motion.div>
            )}

            {activeTab === 'attendance' && (
              <motion.div
                key="attendance"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <AttendanceTable attendanceData={attendanceData} />
              </motion.div>
            )}

            {activeTab === 'finance' && (
              <motion.div
                key="finance"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <DonationsTable donationData={donationData} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
          <Footer currentLanguage={currentLanguage} onLanguageChange={setCurrentLanguage} />
        </Suspense>
      </div>
    </ProtectedRoute>
  );
}

export default ReportsDashboard;