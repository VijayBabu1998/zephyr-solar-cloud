import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FamilyTree from '../components/FamilyTree';
import ProtectedRoute from '../components/ProtectedRoute';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  firstName: () => faker.person?.firstName?.() || 'John',
  lastName: () => faker.person?.lastName?.() || 'Doe',
  avatar: () => 'https://placehold.co/150x150/F9F8F6/333333?text=User',
  phone: () => faker.phone?.number?.() || '+91 00000 00000',
  email: () => faker.internet?.email?.() || 'user@example.com',
  street: () => faker.location?.streetAddress?.() || '123 Main Street',
  city: () => faker.location?.city?.() || 'Mumbai',
  state: () => faker.location?.state?.() || 'Maharashtra',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 10 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 10),
  arrayElement: (arr) => faker.helpers?.arrayElement?.(arr) || arr[0],
};

const generateMockFamilies = (count = 8) => {
  const statuses = ['active', 'inactive', 'visitor'];
  const roles = ['Head', 'Spouse', 'Child', 'Grandparent'];
  const languages = ['English', 'Hindi', 'Tamil', 'Telugu', 'Malayalam', 'Kannada'];
  
  return Array.from({ length: count }, () => {
    const familyId = fake.uuid();
    const familyName = fake.lastName() + ' Family';
    const memberCount = fake.int({ min: 2, max: 8 });
    
    const members = Array.from({ length: memberCount }, () => ({
      member_id: fake.uuid(),
      first_name: fake.firstName(),
      last_name: fake.lastName(),
      family_id: familyId,
      status: fake.arrayElement(statuses),
      role: fake.arrayElement(roles),
      languages: [fake.arrayElement(languages)],
      avatar: fake.avatar(),
      phone: fake.phone(),
      email: fake.email(),
      address: fake.street() + ', ' + fake.city() + ', ' + fake.state(),
      joined_at: fake.pastDate(),
    }));
    
    return {
      family_id: familyId,
      name: familyName,
      members,
      member_count: memberCount,
      head_name: members.find(m => m.role === 'Head')?.first_name + ' ' + members.find(m => m.role === 'Head')?.last_name || fake.fullName(),
      primary_contact: members.find(m => m.role === 'Head')?.phone || fake.phone(),
      created_at: fake.pastDate(),
    };
  });
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const FamilyListSidebar = ({ families, selectedFamily, onSelectFamily }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full lg:w-80 bg-[#F9F8F6] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-6 font-['Playfair_Display'] text-[#333333]"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Families</h2>
        <div className="bg-[#F5C242] text-white px-3 py-1 rounded-full text-sm font-medium">
          {families.length}
        </div>
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {families.map((family) => (
          <motion.div
            key={family.family_id}
            onClick={() => onSelectFamily(family)}
            whileHover={{ scale: 1.02 }}
            className={`p-4 rounded-xl cursor-pointer transition-all duration-300 ${
              selectedFamily?.family_id === family.family_id
                ? 'bg-[#F5C242]/10 border-2 border-[#F5C242]'
                : 'bg-white border border-gray-200 hover:border-[#B784E3] hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-lg text-[#333333]">{family.name}</h3>
              <div className="bg-[#B784E3] text-white px-2 py-1 rounded-full text-xs">
                {family.member_count}
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-1">Head: {family.head_name}</p>
            <p className="text-sm text-gray-500">{family.primary_contact}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const FamilyTreeSection = ({ selectedFamily }) => {
  if (!selectedFamily) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex items-center justify-center bg-[#F9F8F6] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-12"
      >
        <div className="text-center">
          <Icon name="Users" className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-[#333333] mb-2">Select a Family</h3>
          <p className="text-gray-600">Choose a family from the sidebar to view their tree</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex-1 bg-[#F9F8F6] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-6"
    >
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-[#333333] font-['Playfair_Display'] mb-2">
          {selectedFamily.name}
        </h2>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>{selectedFamily.member_count} members</span>
          <span>•</span>
          <span>Head: {selectedFamily.head_name}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {selectedFamily.members.map((member) => (
          <motion.div
            key={member.member_id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: selectedFamily.members.indexOf(member) * 0.1 }}
            className="bg-white rounded-xl p-4 shadow-soft hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-3">
              <img
                src={member.avatar}
                alt={member.first_name}
                className="w-12 h-12 rounded-full object-cover"
                onError={(e) => (e.target.src = 'https://placehold.co/150x150/F9F8F6/333333?text=User')}
              />
              <div>
                <h3 className="font-semibold text-[#333333]">
                  {member.first_name} {member.last_name}
                </h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Icon name="Phone" className="w-4 h-4 text-[#B784E3]" />
                <span className="text-gray-700">{member.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Mail" className="w-4 h-4 text-[#B784E3]" />
                <span className="text-gray-700">{member.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="MapPin" className="w-4 h-4 text-[#B784E3]" />
                <span className="text-gray-700">{member.city}</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-100">
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                member.status === 'active' ? 'bg-green-100 text-green-700' :
                member.status === 'visitor' ? 'bg-yellow-100 text-yellow-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                <Icon name="User" className="w-3 h-3" />
                {member.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default function FamilyGroups() {
  const [families, setFamilies] = useState(() => generateMockFamilies(12));
  const [selectedFamily, setSelectedFamily] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');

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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-[#333333] mb-4">
              Family Groups
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover the beautiful tapestry of families that make up our church community. Each family is a unique thread woven together in faith and love.
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            <FamilyListSidebar
              families={families}
              selectedFamily={selectedFamily}
              onSelectFamily={setSelectedFamily}
            />
            <FamilyTreeSection selectedFamily={selectedFamily} />
          </div>
        </main>

        <Footer
          currentLanguage={currentLanguage}
          onLanguageChange={setCurrentLanguage}
        />
      </div>
    </ProtectedRoute>
  );
}