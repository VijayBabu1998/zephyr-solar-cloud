import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function MinistryGroupCard({ group }) {
  const [isJoined, setIsJoined] = useState(group?.isJoined || false);
  const [memberCount, setMemberCount] = useState(group?.memberCount || 0);

  const handleToggleJoin = () => {
    setIsJoined(!isJoined);
    setMemberCount(prev => isJoined ? prev - 1 : prev + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="bg-[#F9F8F6] rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] overflow-hidden group hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-300"
    >
      <div className="relative h-48 bg-gradient-to-br from-[#B784E3]/20 to-[#F5C242]/20">
        <img
          src={group?.coverImage || "https://images.pexels.com/photos/30477453/pexels-photo-30477453.jpeg"}
          alt={group?.name || "Ministry Group"}
          className="w-full h-full object-cover mix-blend-overlay opacity-60"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/800x600/B784E3/FFFFFF?text=Ministry+Group';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F9F8F6] via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl font-['Playfair_Display'] text-[#333333] mb-2">
            {group?.name || "Worship Team"}
          </h3>
          <p className="text-sm text-[#333333]/70 font-sans">
            {group?.description || "Leading the congregation in heartfelt worship and praise"}
          </p>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="Users" className="w-4 h-4 text-[#B784E3]" />
            <span className="text-sm text-[#333333]/80 font-sans">
              {memberCount} {memberCount === 1 ? 'Member' : 'Members'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Calendar" className="w-4 h-4 text-[#B784E3]" />
            <span className="text-sm text-[#333333]/80 font-sans">
              {group?.upcomingEvents || 0} Upcoming
            </span>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-sm text-[#333333]/70 font-sans">
            <Icon name="MapPin" className="w-4 h-4 text-[#B784E3]" />
            <span>{group?.location || "Main Sanctuary"}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#333333]/70 font-sans">
            <Icon name="Clock" className="w-4 h-4 text-[#B784E3]" />
            <span>{group?.schedule || "Every Sunday 8:00 AM"}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#333333]/70 font-sans">
            <Icon name="User" className="w-4 h-4 text-[#B784E3]" />
            <span>Led by {group?.leader || "Pastor David"}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleToggleJoin}
            className={`
              flex-1 py-3 px-4 rounded-xl font-sans font-medium text-sm
              transition-all duration-300 transform active:scale-95
              ${isJoined
                ? 'bg-[#B784E3] text-white hover:bg-[#B784E3]/90'
                : 'bg-[#F5C242] text-[#333333] hover:bg-[#F5C242]/90'
              }
            `}
          >
            {isJoined ? (
              <span className="flex items-center justify-center gap-2">
                <Icon name="Check" className="w-4 h-4" />
                Joined
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Icon name="Plus" className="w-4 h-4" />
                Join Group
              </span>
            )}
          </button>
          <button className="px-4 py-3 rounded-xl border border-[#B784E3]/30 text-[#B784E3] hover:bg-[#B784E3]/10 hover:border-[#B784E3]/50 transition-all duration-300 transform active:scale-95">
            <Icon name="MessageCircle" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}