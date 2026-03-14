import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MemberProfileCard from '../components/MemberProfileCard';
import ProtectedRoute from '../components/ProtectedRoute';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  firstName: () => faker.person?.firstName?.() || 'John',
  lastName: () => faker.person?.lastName?.() || 'Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.() || '+91 00000 00000',
  street: () => faker.location?.streetAddress?.() || '123 Main Street',
  city: () => faker.location?.city?.() || 'Mumbai',
  state: () => faker.location?.state?.() || 'Maharashtra',
  recentDate: () => faker.date?.recent?.(365)?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  boolean: () => faker.datatype?.boolean?.() || Math.random() > 0.5,
};

const generateMockMembers = (count = 50) => {
  const statuses = ['active', 'inactive', 'visitor'];
  const roles = ['member', 'admin', 'pastor'];
  const ministries = ['Worship', 'Youth', 'Children', 'Community', 'Prayer'];
  const languages = ['en', 'hi', 'ta', 'te', 'ml', 'kn'];
  
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    firstName: fake.firstName(),
    lastName: fake.lastName(),
    name: fake.fullName(),
    email: fake.email(),
    phone: fake.phone(),
    address: `${fake.street()}, ${fake.city()}, ${fake.state()}`,
    status: statuses[fake.int({ min: 0, max: 2 })],
    role: roles[fake.int({ min: 0, max: 2 })],
    languages: [languages[fake.int({ min: 0, max: 5 })]],
    joinDate: format(fake.recentDate(), 'MMM yyyy'),
    family: [fake.fullName(), fake.fullName()].slice(0, fake.int({ min: 1, max: 3 })),
    ministries: ministries.slice(0, fake.int({ min: 1, max: 3 })),
    attendance: fake.int({ min: 60, max: 100 }),
    eventsAttended: fake.int({ min: 5, max: 50 }),
    totalDonations: fake.int({ min: 1000, max: 50000 }),
    volunteerHours: fake.int({ min: 10, max: 200 }),
    avatar: 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function MembersDirectory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [languageFilter, setLanguageFilter] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);
  const [members, setMembers] = useState(() => generateMockMembers(50));

  const filteredMembers = useMemo(() => {
    return members.filter(member => {
      const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           member.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || member.status === statusFilter;
      const matchesRole = roleFilter === 'all' || member.role === roleFilter;
      const matchesLanguage = languageFilter === 'all' || member.languages.includes(languageFilter);
      
      return matchesSearch && matchesStatus && matchesRole && matchesLanguage;
    });
  }, [members, searchTerm, statusFilter, roleFilter, languageFilter]);

  const languageFlags = {
    en: '🇬🇧',
    hi: '🇮🇳',
    ta: '🇮🇳',
    te: '🇮🇳',
    ml: '🇮🇳',
    kn: '🇮🇳'
  };

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    visitor: 'bg-blue-100 text-blue-800'
  };

  const roleColors = {
    admin: 'bg-[#F5C242] text-[#333333]',
    pastor: 'bg-[#B784E3] text-white',
    member: 'bg-gray-100 text-gray-800'
  };

  return (
    <ProtectedRoute role="admin">
      <div className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display'] text-[#333333]">
        <Header currentLanguage="en" onLanguageChange={() => {}} isAuthenticated={true} userRole="admin" />
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="container mx-auto px-4 md:px-6 py-12 md:py-24"
        >
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">Members Directory</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Discover and connect with our vibrant church community</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-6 mb-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="relative">
                <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition-all duration-300"
                />
              </div>
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition-all duration-300"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="visitor">Visitor</option>
              </select>

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition-all duration-300"
              >
                <option value="all">All Roles</option>
                <option value="admin">Admin</option>
                <option value="pastor">Pastor</option>
                <option value="member">Member</option>
              </select>

              <select
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition-all duration-300"
              >
                <option value="all">All Languages</option>
                {Object.entries(languageFlags).map(([code, flag]) => (
                  <option key={code} value={code}>{flag} {code.toUpperCase()}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-gray-600">{filteredMembers.length} members found</p>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-[#F5C242] text-white rounded-xl hover:bg-[#e6b339] active:scale-95 transition-all duration-300 flex items-center gap-2">
                  <Icon name="Download" className="w-4 h-4" />
                  Export
                </button>
                <button className="px-4 py-2 bg-[#B784E3] text-white rounded-xl hover:bg-[#a673d8] active:scale-95 transition-all duration-300 flex items-center gap-2">
                  <Icon name="Plus" className="w-4 h-4" />
                  Add Member
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] p-6 cursor-pointer hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-300"
                onClick={() => setSelectedMember(member)}
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-16 h-16 rounded-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-[#333333]">{member.name}</h3>
                    <p className="text-sm text-gray-600">{member.email}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[member.status]}`}>
                      {member.status}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${roleColors[member.role]}`}>
                      {member.role}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Icon name="Phone" className="w-4 h-4" />
                    <span>{member.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Icon name="MapPin" className="w-4 h-4" />
                    <span>{member.city}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Icon name="Calendar" className="w-4 h-4" />
                    <span>Since {member.joinDate}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {member.languages.map(lang => (
                      <span key={lang} className="text-lg">{languageFlags[lang]}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Icon name="Users" className="w-4 h-4" />
                      <span>{member.family.length}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="Heart" className="w-4 h-4" />
                      <span>{member.attendance}%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <AnimatePresence>
          {selectedMember && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedMember(null)}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="bg-[#F9F8F6] rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <MemberProfileCard member={selectedMember} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <Footer currentLanguage="en" onLanguageChange={() => {}} />
      </div>
    </ProtectedRoute>
  );
}

export default MembersDirectory;