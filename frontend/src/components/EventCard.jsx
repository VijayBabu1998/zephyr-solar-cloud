import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function EventCard({ event, onRegister, isRegistered }) {
  const formattedDate = event.date ? format(new Date(event.date), 'dd MMM yyyy') : '';
  const formattedTime = event.time || '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-[#F9F8F6] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] overflow-hidden font-['Playfair_Display'] text-[#333333]"
    >
      <div className="relative h-48">
        <img
          src={event.image || 'https://images.pexels.com/photos/29422234/pexels-photo-29422234.jpeg'}
          alt={event.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/800x400/f9f8f6/333333?text=Event';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl md:text-3xl font-bold text-white drop-shadow-md">
            {event.title}
          </h3>
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-lg font-medium mb-2">{event.description}</p>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Icon name="Calendar" className="w-4 h-4" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="Clock" className="w-4 h-4" />
                <span>{formattedTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="MapPin" className="w-4 h-4" />
                <span>{event.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white/60 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#B784E3]">{event.registeredCount || 0}</div>
            <div className="text-xs uppercase tracking-wide text-gray-500">Registered</div>
          </div>
          <div className="bg-white/60 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#B784E3]">{event.capacity || 0}</div>
            <div className="text-xs uppercase tracking-wide text-gray-500">Capacity</div>
          </div>
          <div className="bg-white/60 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#B784E3]">{event.volunteerSlots || 0}</div>
            <div className="text-xs uppercase tracking-wide text-gray-500">Volunteers</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRegister}
            disabled={isRegistered}
            className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              isRegistered
                ? 'bg-gray-300 text-gray-700 cursor-not-allowed'
                : 'bg-[#F5C242] text-white hover:bg-[#e6b43a] hover:shadow-[0_4px_20px_rgba(245,194,66,0.3)]'
            }`}
          >
            {isRegistered ? (
              <span className="flex items-center justify-center gap-2">
                <Icon name="CheckCircle" className="w-5 h-5" />
                Registered
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Icon name="UserPlus" className="w-5 h-5" />
                Register Now
              </span>
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 rounded-xl border-2 border-[#B784E3] text-[#B784E3] font-semibold hover:bg-[#B784E3] hover:text-white transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              <Icon name="Heart" className="w-5 h-5" />
              Volunteer
            </span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}