import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  firstName: () => faker.person?.firstName?.() || 'John',
  lastName: () => faker.person?.lastName?.() || 'Doe',
  avatar: () => 'https://placehold.co/150x150/F9F8F6/333333?text=User',
  jobTitle: () => faker.person?.jobTitle?.() || 'Member',
  phone: () => faker.phone?.number?.() || '+91 00000 00000',
  email: () => faker.internet?.email?.() || 'user@example.com',
  city: () => faker.location?.city?.() || 'Mumbai',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
};

const generateMockFamily = (familyId) => {
  const head = {
    id: fake.uuid(),
    name: fake.fullName(),
    avatar: fake.avatar(),
    role: 'Head',
    relation: 'Self',
    phone: fake.phone(),
    email: fake.email(),
    city: fake.city(),
    joinedAt: fake.recentDate(),
    generation: 1,
  };

  const spouse = {
    id: fake.uuid(),
    name: fake.fullName(),
    avatar: fake.avatar(),
    role: 'Spouse',
    relation: 'Spouse',
    phone: fake.phone(),
    email: fake.email(),
    city: fake.city(),
    joinedAt: fake.recentDate(),
    generation: 1,
  };

  const children = Array.from({ length: fake.int({ min: 1, max: 3 }) }, () => ({
    id: fake.uuid(),
    name: fake.fullName(),
    avatar: fake.avatar(),
    role: 'Child',
    relation: 'Child',
    phone: fake.phone(),
    email: fake.email(),
    city: fake.city(),
    joinedAt: fake.recentDate(),
    generation: 2,
  }));

  const grandchildren = children.flatMap(child =>
    Array.from({ length: fake.int({ min: 0, max: 2 }) }, () => ({
      id: fake.uuid(),
      name: fake.fullName(),
      avatar: fake.avatar(),
      role: 'Grandchild',
      relation: 'Grandchild',
      parentId: child.id,
      phone: fake.phone(),
      email: fake.email(),
      city: fake.city(),
      joinedAt: fake.recentDate(),
      generation: 3,
    }))
  );

  return [head, spouse, ...children, ...grandchildren];
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const MemberCard = ({ member, onSelect, isSelected }) => {
  const relationColor = {
    Self: 'border-[#F5C242] bg-[#F9F8F6]',
    Spouse: 'border-[#B784E3] bg-[#F9F8F6]',
    Child: 'border-gray-300 bg-[#F9F8F6]',
    Grandchild: 'border-gray-200 bg-[#F9F8F6]',
  }[member.relation] || 'border-gray-200 bg-[#F9F8F6]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: member.generation * 0.1 }}
      onClick={() => onSelect(member)}
      className={`relative p-4 rounded-xl shadow-soft cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] ${relationColor} ${
        isSelected ? 'ring-2 ring-[#F5C242]' : ''
      }`}
    >
      <div className="flex items-center gap-4">
        <img
          src={member.avatar}
          alt={member.name}
          className="w-16 h-16 rounded-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/150x150/F9F8F6/333333?text=User';
          }}
        />
        <div className="flex-1">
          <h3 className="font-['Playfair_Display'] text-lg text-[#333333]">{member.name}</h3>
          <p className="text-sm text-gray-600">{member.relation}</p>
          <p className="text-xs text-gray-500">{member.city}</p>
        </div>
        <Icon name="ChevronRight" className="w-5 h-5 text-gray-400" />
      </div>
    </motion.div>
  );
};

const MemberDetail = ({ member, onClose }) => {
  if (!member) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-[#F9F8F6] rounded-xl shadow-2xl max-w-md w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-['Playfair_Display'] text-2xl text-[#333333]">Member Details</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-300"
          >
            <Icon name="X" className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        
        <div className="flex items-center gap-6 mb-6">
          <img
            src={member.avatar}
            alt={member.name}
            className="w-24 h-24 rounded-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/150x150/F9F8F6/333333?text=User';
            }}
          />
          <div>
            <h3 className="font-['Playfair_Display'] text-xl text-[#333333]">{member.name}</h3>
            <p className="text-gray-600">{member.relation}</p>
            <p className="text-sm text-gray-500">{member.city}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Icon name="Phone" className="w-5 h-5 text-[#B784E3]" />
            <span className="text-gray-700">{member.phone}</span>
          </div>
          <div className="flex items-center gap-3">
            <Icon name="Mail" className="w-5 h-5 text-[#B784E3]" />
            <span className="text-gray-700">{member.email}</span>
          </div>
          <div className="flex items-center gap-3">
            <Icon name="Calendar" className="w-5 h-5 text-[#B784E3]" />
            <span className="text-gray-700">Joined {new Date(member.joinedAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button className="flex-1 bg-[#F5C242] text-white px-4 py-2 rounded-xl hover:bg-opacity-90 transition-all duration-300 active:scale-95">
            Contact
          </button>
          <button className="flex-1 border border-[#B784E3] text-[#B784E3] px-4 py-2 rounded-xl hover:bg-[#B784E3] hover:text-white transition-all duration-300 active:scale-95">
            View Profile
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function FamilyTree({ familyId }) {
  const [members, setMembers] = useState(() => generateMockFamily(familyId));
  const [selectedMember, setSelectedMember] = useState(null);

  const groupedMembers = members.reduce((acc, member) => {
    if (!acc[member.generation]) acc[member.generation] = [];
    acc[member.generation].push(member);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#F9F8F6] font-['Outfit']">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl text-[#333333] mb-4">
            Family Tree
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore the beautiful connections within our church family. Each member is a vital branch in our spiritual community.
          </p>
        </motion.div>

        <div className="space-y-12">
          {Object.entries(groupedMembers).map(([generation, members]) => (
            <motion.div
              key={generation}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: generation * 0.2 }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px bg-gradient-to-r from-transparent via-[#F5C242] to-transparent flex-1" />
                <h2 className="font-['Playfair_Display'] text-2xl text-[#333333] whitespace-nowrap">
                  {generation === '1' ? 'First Generation' : generation === '2' ? 'Second Generation' : 'Third Generation'}
                </h2>
                <div className="h-px bg-gradient-to-r from-transparent via-[#F5C242] to-transparent flex-1" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {members.map((member) => (
                  <MemberCard
                    key={member.id}
                    member={member}
                    onSelect={setSelectedMember}
                    isSelected={selectedMember?.id === member.id}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedMember && (
          <MemberDetail
            member={selectedMember}
            onClose={() => setSelectedMember(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}