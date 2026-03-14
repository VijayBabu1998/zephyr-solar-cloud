import { lazy, Suspense, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DonationForm from '../components/DonationForm';
import DonationsTable from '../components/DonationsTable';
import ProtectedRoute from '../components/ProtectedRoute';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.('+91 ##########') || '+91 00000 00000',
  recentDate: () => faker.date?.recent?.(30)?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 100, max: 9999 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 9900) + 100,
  amount: () => parseFloat(faker.finance?.amount?.({ min: 50, max: 5000, dec: 2 }) || '100.00'),
  sentence: () => faker.lorem?.sentence?.() || 'Thank you for your generous contribution.',
};

const generateMockDonations = (count = 25) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    donor: fake.fullName(),
    email: fake.email(),
    phone: fake.phone(),
    type: ['tithe', 'offering', 'expense', 'special'][Math.floor(Math.random() * 4)],
    amount: fake.amount(),
    date: fake.recentDate(),
    receiptNumber: `ICP${fake.int({ min: 10000, max: 99999 })}`,
    description: fake.sentence(),
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Donations() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [donations, setDonations] = useState(() => generateMockDonations(25));
  const [showForm, setShowForm] = useState(false);

  const handleDonationSubmit = (donation) => {
    const newDonation = {
      ...donation,
      id: fake.uuid(),
      donor: fake.fullName(),
      email: fake.email(),
      phone: fake.phone(),
      receiptNumber: `ICP${fake.int({ min: 10000, max: 99999 })}`,
      date: new Date().toISOString(),
    };
    setDonations(prev => [newDonation, ...prev]);
    setShowForm(false);
  };

  const chartData = [
    { month: 'Jan', tithe: 12000, offering: 8000, expense: 5000 },
    { month: 'Feb', tithe: 14000, offering: 9000, expense: 6000 },
    { month: 'Mar', tithe: 11000, offering: 7500, expense: 4500 },
    { month: 'Apr', tithe: 16000, offering: 10000, expense: 7000 },
    { month: 'May', tithe: 13000, offering: 8500, expense: 5500 },
    { month: 'Jun', tithe: 15000, offering: 9500, expense: 6500 },
  ];

  const totalTithe = donations.filter(d => d.type === 'tithe').reduce((sum, d) => sum + d.amount, 0);
  const totalOffering = donations.filter(d => d.type === 'offering').reduce((sum, d) => sum + d.amount, 0);
  const totalExpense = donations.filter(d => d.type === 'expense').reduce((sum, d) => sum + d.amount, 0);
  const netIncome = totalTithe + totalOffering - totalExpense;

  return (
    <ProtectedRoute role="member">
      <div className="min-h-screen bg-[#F9F8F6] font-['Outfit'] text-[#333333]">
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
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-12"
          >
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold font-['Playfair_Display'] tracking-tight mb-4">Donations & Expenses</h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-prose mx-auto">Track tithes, offerings, and church expenses with multilingual receipts</p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-6"
            >
              <div className="bg-white rounded-xl shadow-soft p-6 text-center">
                <div className="text-3xl font-bold text-[#B784E3]">₹{totalTithe.toLocaleString('en-IN')}</div>
                <div className="text-sm text-gray-600 mt-1">Total Tithes</div>
              </div>
              <div className="bg-white rounded-xl shadow-soft p-6 text-center">
                <div className="text-3xl font-bold text-[#F5C242]">₹{totalOffering.toLocaleString('en-IN')}</div>
                <div className="text-sm text-gray-600 mt-1">Total Offerings</div>
              </div>
              <div className="bg-white rounded-xl shadow-soft p-6 text-center">
                <div className="text-3xl font-bold text-red-600">₹{totalExpense.toLocaleString('en-IN')}</div>
                <div className="text-sm text-gray-600 mt-1">Total Expenses</div>
              </div>
              <div className="bg-white rounded-xl shadow-soft p-6 text-center">
                <div className="text-3xl font-bold text-green-600">₹{netIncome.toLocaleString('en-IN')}</div>
                <div className="text-sm text-gray-600 mt-1">Net Income</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex justify-center"
            >
              <button
                onClick={() => setShowForm(true)}
                className="px-8 py-4 bg-[#F5C242] text-black rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-[#e6b832] active:scale-95 transition-all duration-300 flex items-center gap-3"
              >
                <Icon name="PlusCircle" className="w-6 h-6" />
                Record New Donation
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <DonationsTable donationData={donations} currentLanguage={currentLanguage} />
            </motion.div>
          </motion.div>
        </main>

        <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
          <Footer currentLanguage={currentLanguage} onLanguageChange={setCurrentLanguage} />
        </Suspense>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setShowForm(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 20 }}
                className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold font-['Playfair_Display'] text-[#333333]">Record Donation</h2>
                    <button
                      onClick={() => setShowForm(false)}
                      className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-300"
                    >
                      <Icon name="X" className="w-6 h-6 text-gray-500" />
                    </button>
                  </div>
                  <DonationForm memberId="mock-member-id" onSubmit={handleDonationSubmit} />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ProtectedRoute>
  );
}