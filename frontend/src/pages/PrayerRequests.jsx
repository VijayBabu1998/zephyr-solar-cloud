import React, { useState, lazy, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import ProtectedRoute from '../components/ProtectedRoute';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'Anonymous',
  sentence: () => faker.lorem?.sentence?.() || 'Prayer request',
  paragraph: () => faker.lorem?.paragraph?.() || 'Please pray for my family.',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  boolean: () => faker.datatype?.boolean?.() || false,
};

const PrayerRequestForm = lazy(() => import('../components/PrayerRequestForm'));
const PrayerRequestList = lazy(() => import('../components/PrayerRequestList'));

const generateMockPrayers = (count = 12) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    requesterName: fake.fullName(),
    title: fake.sentence(),
    description: fake.paragraph(),
    createdAt: fake.recentDate(),
    isAnonymous: fake.boolean(),
    isUrgent: fake.boolean(),
    prayerCount: Math.floor(Math.random() * 50) + 1,
    status: ['pending', 'prayed', 'answered'][Math.floor(Math.random() * 3)],
  }));
};

function PrayerRequests() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [prayers, setPrayers] = useState(() => generateMockPrayers(12));

  const handleSubmitPrayer = (data) => {
    const newPrayer = {
      id: fake.uuid(),
      requesterName: data.isAnonymous ? 'Anonymous' : data.name,
      title: data.request.slice(0, 50) + '...',
      description: data.request,
      createdAt: new Date().toISOString(),
      isAnonymous: data.isAnonymous,
      isUrgent: data.urgency === 'high',
      prayerCount: 0,
      status: 'pending',
    };
    setPrayers(prev => [newPrayer, ...prev]);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display']">
        <Header
          currentLanguage={currentLanguage}
          onLanguageChange={setCurrentLanguage}
          isAuthenticated={true}
          userRole="member"
        />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 md:px-6 py-12 md:py-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl text-[#333333] mb-4">Prayer Requests</h1>
            <p className="text-xl text-[#333333] opacity-80 max-w-3xl mx-auto">
              Share your burdens with our prayer community. Every request is held in confidence and lifted in prayer.
            </p>
          </motion.div>

          <Suspense fallback={<div className="flex justify-center p-8">Loading form...</div>}>
            <PrayerRequestForm memberId="current-member" onSubmit={handleSubmitPrayer} />
          </Suspense>

          <div className="mt-20">
            <Suspense fallback={<div className="flex justify-center p-8">Loading requests...</div>}>
              <PrayerRequestList prayerRequests={prayers} />
            </Suspense>
          </div>
        </motion.div>

        <Suspense fallback={<div className="h-32" />}>
          <Footer currentLanguage={currentLanguage} onLanguageChange={setCurrentLanguage} />
        </Suspense>
      </div>
    </ProtectedRoute>
  );
}

const Footer = lazy(() => import('../components/Footer'));

export default PrayerRequests;