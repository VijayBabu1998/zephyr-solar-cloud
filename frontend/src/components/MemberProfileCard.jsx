import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function MemberProfileCard({ member }) {
  const [expanded, setExpanded] = useState(false);

  const container = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="bg-[#F9F8F6] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] p-6 md:p-8 max-w-4xl mx-auto font-['Playfair_Display'] text-[#333333]"
    >
      <div className="flex flex-col md:flex-row gap-6 md:gap-8">
        <div className="flex-shrink-0">
          <img
            src={member.avatar || 'https://placehold.co/150x150/e2e8f0/64748b?text=User'}
            alt={member.name}
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-[#F5C242] shadow-lg"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
            }}
          />
        </div>

        <div className="flex-1">
          <div className="mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[#333333] mb-2">{member.name}</h2>
            <p className="text-lg text-[#B784E3] font-semibold">{member.role}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3">
              <Icon name="Mail" className="w-5 h-5 text-[#B784E3]" />
              <span className="text-gray-700">{member.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Icon name="Phone" className="w-5 h-5 text-[#B784E3]" />
              <span className="text-gray-700">{member.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <Icon name="MapPin" className="w-5 h-5 text-[#B784E3]" />
              <span className="text-gray-700">{member.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Icon name="Calendar" className="w-5 h-5 text-[#B784E3]" />
              <span className="text-gray-700">Member since {member.joinDate}</span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-[#333333] mb-3">Family</h3>
            <div className="flex flex-wrap gap-4">
              {member.family.map((person, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm">
                  <Icon name="User" className="w-4 h-4 text-[#B784E3]" />
                  <span className="text-gray-700">{person}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-[#333333] mb-3">Ministry Groups</h3>
            <div className="flex flex-wrap gap-2">
              {member.ministries.map((ministry, idx) => (
                <span
                  key={idx}
                  className="bg-[#B784E3] text-white px-3 py-1 rounded-full text-sm font-medium shadow-md"
                >
                  {ministry}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-[#333333] mb-3">Participation</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <div className="text-2xl font-bold text-[#F5C242]">{member.attendance}%</div>
                <div className="text-sm text-gray-600">Attendance</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <div className="text-2xl font-bold text-[#F5C242]">{member.eventsAttended}</div>
                <div className="text-sm text-gray-600">Events</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <div className="text-2xl font-bold text-[#F5C242]">₹{member.totalDonations}</div>
                <div className="text-sm text-gray-600">Donations</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <div className="text-2xl font-bold text-[#F5C242]">{member.volunteerHours}</div>
                <div className="text-sm text-gray-600">Volunteer Hrs</div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="bg-[#F5C242] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:bg-[#e6b235] active:scale-95 transition-all duration-300">
              Send Message
            </button>
            <button className="bg-white text-[#B784E3] border-2 border-[#B784E3] px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:bg-[#B784E3] hover:text-white active:scale-95 transition-all duration-300">
              View Full Profile
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}