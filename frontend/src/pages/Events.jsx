import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EventCalendar from '../components/EventCalendar';
import EventCard from '../components/EventCard';
import ProtectedRoute from '../components/ProtectedRoute';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  sentence: () => faker.lorem?.sentence?.() || 'Event Title',
  paragraph: () => faker.lorem?.paragraph?.() || 'Event description',
  pastDate: () => faker.date?.past?.(30)?.toISOString?.() || new Date().toISOString(),
  futureDate: () => faker.date?.future?.(30)?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 10, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 90) + 10,
  city: () => faker.location?.city?.() || 'Mumbai',
  fullName: () => faker.person?.fullName?.() || 'John Doe',
};

const generateMockEvents = (count = 12) => {
  const types = ['worship', 'fellowship', 'ministry', 'community'];
  const locations = ['Main Sanctuary', 'Fellowship Hall', 'Youth Room', 'Community Center', 'Online'];
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.sentence(),
    description: fake.paragraph(),
    date: fake.futureDate(),
    time: format(new Date(), 'HH:mm'),
    type: types[Math.floor(Math.random() * types.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    registeredCount: fake.int({ min: 5, max: 80 }),
    capacity: fake.int({ min: 50, max: 200 }),
    volunteerSlots: fake.int({ min: 5, max: 20 }),
    image: 'https://images.pexels.com/photos/29422234/pexels-photo-29422234.jpeg',
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const RegisterModal = ({ event, onClose, onRegister }) => {
  const [role, setRole] = useState('attendee');
  const [status, setStatus] = useState('idle');

  const handleRegister = () => {
    setStatus('submitting');
    setTimeout(() => {
      onRegister(event.id, role);
      setStatus('success');
      setTimeout(onClose, 1200);
    }, 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="bg-[#F9F8F6] rounded-xl shadow-2xl max-w-md w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-[#333333]">Register for Event</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
            <Icon name="X" className="w-5 h-5" />
          </button>
        </div>
        <div className="mb-4">
          <h4 className="font-semibold text-[#333333]">{event.title}</h4>
          <p className="text-sm text-gray-600">{format(new Date(event.date), 'dd MMM yyyy')} at {event.time}</p>
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium text-[#333333] mb-2">I want to attend as:</label>
          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 cursor-pointer hover:bg-white">
              <input
                type="radio"
                name="role"
                value="attendee"
                checked={role === 'attendee'}
                onChange={(e) => setRole(e.target.value)}
                className="accent-[#F5C242]"
              />
              <div>
                <div className="font-medium text-[#333333]">Attendee</div>
                <div className="text-xs text-gray-500">Join as a participant</div>
              </div>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 cursor-pointer hover:bg-white">
              <input
                type="radio"
                name="role"
                value="volunteer"
                checked={role === 'volunteer'}
                onChange={(e) => setRole(e.target.value)}
                className="accent-[#F5C242]"
              />
              <div>
                <div className="font-medium text-[#333333]">Volunteer</div>
                <div className="text-xs text-gray-500">Help organize and serve</div>
              </div>
            </label>
          </div>
        </div>
        <button
          onClick={handleRegister}
          disabled={status !== 'idle'}
          className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
            status === 'success'
              ? 'bg-green-600 text-white'
              : 'bg-[#F5C242] text-[#333333] hover:bg-[#e6b43a]'
          }`}
        >
          {status === 'idle' && 'Register Now'}
          {status === 'submitting' && (
            <span className="flex items-center justify-center gap-2">
              <Icon name="Loader2" className="w-4 h-4 animate-spin" />
              Registering...
            </span>
          )}
          {status === 'success' && (
            <span className="flex items-center justify-center gap-2">
              <Icon name="CheckCircle" className="w-4 h-4" />
              Registered!
            </span>
          )}
        </button>
      </motion.div>
    </motion.div>
  );
};

export default function Events() {
  const [events, setEvents] = useState(() => generateMockEvents());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [userRole, setUserRole] = useState('member');

  const handleRegister = (eventId, role) => {
    setEvents(prev => prev.map(ev => ev.id === eventId ? { ...ev, isRegistered: true, registeredCount: ev.registeredCount + 1 } : ev));
  };

  return (
    <ProtectedRoute role="member">
      <div className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display'] text-[#333333]">
        <Header
          currentLanguage={currentLanguage}
          onLanguageChange={setCurrentLanguage}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
        <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">Church Events</h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Join us for worship, fellowship, and community activities. All are welcome!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-16"
          >
            <EventCalendar events={events} onEventClick={setSelectedEvent} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Upcoming Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event, idx) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1, duration: 0.6 }}
                >
                  <EventCard
                    event={event}
                    onRegister={() => setSelectedEvent(event)}
                    isRegistered={event.isRegistered}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </main>
        <Footer currentLanguage={currentLanguage} onLanguageChange={setCurrentLanguage} />
        <AnimatePresence>
          {selectedEvent && (
            <RegisterModal
              event={selectedEvent}
              onClose={() => setSelectedEvent(null)}
              onRegister={handleRegister}
            />
          )}
        </AnimatePresence>
      </div>
    </ProtectedRoute>
  );
}
export default Events;