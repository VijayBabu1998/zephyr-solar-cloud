import React, { useState, useEffect, lazy, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProtectedRoute from '../components/ProtectedRoute';
import UserRoleSelector from '../components/UserRoleSelector';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.() || '+91 00000 00000',
  city: () => faker.location?.city?.() || 'Mumbai',
  street: () => faker.location?.streetAddress?.() || '123 Main St',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  boolean: () => faker.datatype?.boolean?.() || false,
  avatar: () => 'https://placehold.co/150x150/F9F8F6/333333?text=User'
};

const generateMockMembers = (count = 15) => {
  const roles = ['member', 'admin', 'pastor'];
  return Array.from({ length: count }, () => ({
    member_id: fake.uuid(),
    first_name: faker.person?.firstName?.() || 'John',
    last_name: faker.person?.lastName?.() || 'Doe',
    family_id: fake.uuid(),
    status: ['active', 'inactive', 'visitor'][Math.floor(Math.random() * 3)],
    role: roles[Math.floor(Math.random() * roles.length)],
    languages: ['en', 'hi', 'ta'],
    avatar: fake.avatar(),
    email: fake.email(),
    phone: fake.phone(),
    city: fake.city(),
    joinedAt: fake.recentDate()
  }));
};

const generateMockChurchProfile = () => ({
  church_name: 'Indian Church Plus',
  address: fake.street() + ', ' + fake.city(),
  contact: fake.phone(),
  supported_languages: ['en', 'hi', 'ta', 'te', 'ml', 'kn'],
  timezone: 'Asia/Kolkata'
});

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AdminSettings() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [members, setMembers] = useState(() => generateMockMembers());
  const [churchProfile, setChurchProfile] = useState(() => generateMockChurchProfile());
  const [formData, setFormData] = useState(churchProfile);
  const [saving, setSaving] = useState(false);

  const handleProfileSave = () => {
    setSaving(true);
    setTimeout(() => {
      setChurchProfile(formData);
      setSaving(false);
    }, 1000);
  };

  const handleRoleChange = (memberId, newRole) => {
    setMembers(prev => prev.map(m => 
      m.member_id === memberId ? { ...m, role: newRole } : m
    ));
  };

  const handleLanguageToggle = (lang) => {
    setFormData(prev => ({
      ...prev,
      supported_languages: prev.supported_languages.includes(lang)
        ? prev.supported_languages.filter(l => l !== lang)
        : [...prev.supported_languages, lang]
    }));
  };

  const languageOptions = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
    { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' }
  ];

  return (
    <ProtectedRoute role="admin">
      <div className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display'] text-[#333333]">
        <Header 
          currentLanguage={currentLanguage} 
          onLanguageChange={setCurrentLanguage}
          isAuthenticated={true}
          userRole="admin"
        />
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="container mx-auto px-4 md:px-6 py-12 md:py-24"
        >
          <div className="max-w-6xl mx-auto space-y-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-center mb-12"
            >
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">Admin Settings</h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Configure church profile, manage languages, and assign user roles</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8 md:p-12"
            >
              <h2 className="text-3xl font-bold mb-8">Church Profile</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Church Name</label>
                  <input
                    type="text"
                    value={formData.church_name}
                    onChange={(e) => setFormData({...formData, church_name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Contact Phone</label>
                  <input
                    type="tel"
                    value={formData.contact}
                    onChange={(e) => setFormData({...formData, contact: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Address</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Timezone</label>
                  <select
                    value={formData.timezone}
                    onChange={(e) => setFormData({...formData, timezone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                  >
                    <option value="Asia/Kolkata">Asia/Kolkata</option>
                    <option value="Asia/Dubai">Asia/Dubai</option>
                    <option value="Europe/London">Europe/London</option>
                    <option value="America/New_York">America/New_York</option>
                  </select>
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleProfileSave}
                  disabled={saving}
                  className="px-6 py-3 bg-[#F5C242] text-white rounded-xl font-semibold hover:bg-[#e6b339] active:scale-95 transition-all duration-300 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8 md:p-12"
            >
              <h2 className="text-3xl font-bold mb-8">Supported Languages</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {languageOptions.map((lang) => (
                  <motion.label
                    key={lang.code}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-[#F5C242] transition"
                  >
                    <input
                      type="checkbox"
                      checked={formData.supported_languages.includes(lang.code)}
                      onChange={() => handleLanguageToggle(lang.code)}
                      className="accent-[#F5C242]"
                    />
                    <span className="text-lg">{lang.flag}</span>
                    <span className="font-medium">{lang.name}</span>
                  </motion.label>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8 md:p-12"
            >
              <h2 className="text-3xl font-bold mb-8">User Roles</h2>
              <div className="space-y-6">
                {members.map((member) => (
                  <motion.div
                    key={member.member_id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center justify-between p-4 bg-[#F9F8F6] rounded-xl border border-gray-100"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={member.avatar}
                        alt={member.first_name}
                        className="w-12 h-12 rounded-full object-cover"
                        onError={(e) => (e.target.src = 'https://placehold.co/150x150/F9F8F6/333333?text=User')}
                      />
                      <div>
                        <div className="font-semibold text-[#333333]">{member.first_name} {member.last_name}</div>
                        <div className="text-sm text-gray-500">{member.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        member.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {member.status}
                      </span>
                      <UserRoleSelector
                        member={member}
                        onChange={(role) => handleRoleChange(member.member_id, role)}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        <Footer 
          currentLanguage={currentLanguage} 
          onLanguageChange={setCurrentLanguage}
        />
      </div>
    </ProtectedRoute>
  );
}