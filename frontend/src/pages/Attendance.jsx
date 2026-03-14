import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AttendanceQr from '../components/AttendanceQr';
import AttendanceTable from '../components/AttendanceTable';
import ProtectedRoute from '../components/ProtectedRoute';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  date: () => faker.date?.recent?.(30)?.toISOString?.() || new Date().toISOString(),
  boolean: () => faker.datatype?.boolean?.() || Math.random() > 0.5,
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  ministry: () => ['Worship', 'Youth', 'Children', 'Elderly', 'Community'][Math.floor(Math.random() * 5)] || 'Worship',
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const generateMockEvents = (count = 5) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.ministry() + ' Service',
    date: fake.date(),
  }));
};

export default function Attendance() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [selectedEvent, setSelectedEvent] = useState('');
  const [serviceDate, setServiceDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [events] = useState(() => generateMockEvents());
  const [searchTerm, setSearchTerm] = useState('');
  const [manualCheckIn, setManualCheckIn] = useState('');

  const handleCheckIn = () => {
    if (manualCheckIn.trim()) {
      setManualCheckIn('');
    }
  };

  return (
    <ProtectedRoute role="member">
      <div className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display']">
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
            className="max-w-7xl mx-auto space-y-12"
          >
            <div className="text-center">
              <h1 className="text-5xl md:text-7xl font-bold text-[#333333] mb-4">Attendance</h1>
              <p className="text-xl text-gray-600">Track participation across services and events</p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              <div className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
                <h2 className="text-2xl font-bold text-[#333333] mb-6 flex items-center gap-3">
                  <Icon name="QrCode" className="w-6 h-6 text-[#F5C242]" />
                  QR Check-In
                </h2>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-2">Select Event</label>
                    <select
                      value={selectedEvent}
                      onChange={(e) => setSelectedEvent(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                    >
                      <option value="">Choose an event</option>
                      {events.map(event => (
                        <option key={event.id} value={event.id}>{event.title} - {format(new Date(event.date), 'dd MMM')}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-2">Service Date</label>
                    <input
                      type="date"
                      value={serviceDate}
                      onChange={(e) => setServiceDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                    />
                  </div>
                </div>

                {selectedEvent && (
                  <AttendanceQr eventId={selectedEvent} serviceDate={serviceDate} />
                )}
              </div>

              <div className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
                <h2 className="text-2xl font-bold text-[#333333] mb-6 flex items-center gap-3">
                  <Icon name="UserCheck" className="w-6 h-6 text-[#B784E3]" />
                  Manual Check-In
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-2">Member Name or ID</label>
                    <input
                      type="text"
                      placeholder="Enter name or member ID"
                      value={manualCheckIn}
                      onChange={(e) => setManualCheckIn(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#B784E3] transition"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCheckIn}
                    className="w-full bg-[#B784E3] text-white py-3 rounded-xl hover:bg-[#B784E3]/90 active:scale-95 transition-all duration-300 shadow-soft flex items-center justify-center gap-2"
                  >
                    <Icon name="CheckCircle" className="w-5 h-5" />
                    Check In Member
                  </motion.button>
                </div>

                <div className="mt-6 p-4 bg-[#F9F8F6] rounded-xl border border-gray-200">
                  <p className="text-sm text-gray-600 flex items-center gap-2">
                    <Icon name="Info" className="w-4 h-4 text-[#B784E3]" />
                    Search for members by name or enter their unique member ID
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <AttendanceTable />
            </motion.div>
          </motion.div>
        </main>

        <Footer
          currentLanguage={currentLanguage}
          onLanguageChange={setCurrentLanguage}
        />
      </div>
    </ProtectedRoute>
  );
}