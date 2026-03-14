import React, { useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import MinistryGroupCard from '../components/MinistryGroupCard';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  companyName: () => faker.company?.name?.() || 'Grace Ministries',
  sentence: () => faker.lorem?.sentence?.() || 'A vibrant community serving together.',
  paragraph: () => faker.lorem?.paragraph?.() || 'Join us in fellowship and service.',
  int: (options = { min: 5, max: 50 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 45) + 5,
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  street: () => faker.location?.streetAddress?.() || '123 Main Street',
  city: () => faker.location?.city?.() || 'Bangalore',
  state: () => faker.location?.state?.() || 'Karnataka',
  zip: () => faker.location?.zipCode?.() || '560001',
  country: () => faker.location?.country?.() || 'India',
  phone: () => faker.phone?.number?.() || '+91 98765 43210',
  email: () => faker.internet?.email?.() || 'contact@church.in',
  jobTitle: () => faker.person?.jobTitle?.() || 'Coordinator',
  catchPhrase: () => faker.company?.catchPhrase?.() || 'Unity in Diversity',
};

const groupTypes = ['youth', 'women', 'men', 'choir', 'sundayschool', 'cell'];
const groupNames = {
  youth: 'Youth Fellowship',
  women: 'Women\'s Ministry',
  men: 'Men\'s Brotherhood',
  choir: 'Worship Choir',
  sundayschool: 'Sunday School',
  cell: 'Prayer Cell'
};

const generateMinistryGroups = (count = 12) => {
  return Array.from({ length: count }, (_, i) => {
    const type = groupTypes[i % groupTypes.length];
    return {
      group_id: fake.uuid(),
      name: groupNames[type],
      type,
      description: fake.sentence(),
      members: Array.from({ length: fake.int({ min: 8, max: 35 }) }, () => fake.uuid()),
      leader: fake.fullName(),
      location: `${fake.street()}, ${fake.city()}`,
      schedule: type === 'sundayschool' ? 'Every Sunday 9:00 AM' : type === 'choir' ? 'Wednesday & Saturday 6:00 PM' : 'Every Saturday 5:00 PM',
      upcomingEvents: fake.int({ min: 1, max: 4 }),
      coverImage: `https://images.pexels.com/photos/3417667/pexels-photo-3417667.jpeg-ministry-group}`,
      isJoined: Math.random() > 0.7,
      createdAt: fake.pastDate(),
      contact: {
        email: fake.email(),
        phone: fake.phone()
      }
    };
  });
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function MinistryGroups() {
  const [groups, setGroups] = useState(() => generateMinistryGroups(12));
  const [filter, setFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: '', type: 'youth', description: '', leader: '' });
  const [isAdmin] = useState(true);

  const filteredGroups = filter === 'all' 
    ? groups 
    : groups.filter(g => g.type === filter);

  const handleJoinGroup = (groupId) => {
    setGroups(prev => prev.map(g => 
      g.group_id === groupId 
        ? { ...g, isJoined: !g.isJoined, members: g.isJoined ? g.members.slice(0, -1) : [...g.members, fake.uuid()] }
        : g
    ));
  };

  const handleAddGroup = () => {
    if (!newGroup.name || !newGroup.leader) return;
    const group = {
      group_id: fake.uuid(),
      name: newGroup.name,
      type: newGroup.type,
      description: newGroup.description || fake.sentence(),
      members: [fake.uuid()],
      leader: newGroup.leader,
      location: `${fake.street()}, ${fake.city()}`,
      schedule: 'TBD',
      upcomingEvents: 0,
      coverImage: `https://images.pexels.com/photos/1242348/pexels-photo-1242348.jpeg-ministry-group}`,
      isJoined: true,
      createdAt: new Date().toISOString(),
      contact: { email: fake.email(), phone: fake.phone() }
    };
    setGroups(prev => [group, ...prev]);
    setShowAddModal(false);
    setNewGroup({ name: '', type: 'youth', description: '', leader: '' });
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] font-sans">
      <Header 
        currentLanguage="en" 
        onLanguageChange={() => {}} 
        isAuthenticated={true} 
        userRole="admin" 
      />
      
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-['Playfair_Display'] text-[#333333] mb-6">
            Ministry Groups
          </h1>
          <p className="text-xl text-[#333333]/80 max-w-2xl mx-auto leading-relaxed">
            Discover and join our vibrant ministry groups. Each fellowship offers unique opportunities for spiritual growth, service, and community.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-12"
        >
          <div className="flex flex-wrap gap-3">
            {['all', ...groupTypes].map(type => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  filter === type
                    ? 'bg-[#F5C242] text-[#333333] shadow-lg'
                    : 'bg-white text-[#333333]/70 hover:bg-[#B784E3]/10 hover:text-[#B784E3]'
                }`}
              >
                {type === 'all' ? 'All Groups' : groupNames[type]}
              </button>
            ))}
          </div>
          
          {isAdmin && (
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 bg-[#B784E3] text-white rounded-xl font-medium hover:bg-[#B784E3]/90 hover:shadow-[0_8px_32px_rgba(183,132,227,0.3)] transition-all duration-300 transform active:scale-95 flex items-center gap-2"
            >
              <Icon name="Plus" className="w-4 h-4" />
              Add Group
            </button>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredGroups.map((group, index) => (
            <motion.div
              key={group.group_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.8 }}
            >
              <MinistryGroupCard group={group} />
            </motion.div>
          ))}
        </motion.div>

        {filteredGroups.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Icon name="Users" className="w-16 h-16 text-[#B784E3]/30 mx-auto mb-4" />
            <h3 className="text-2xl font-['Playfair_Display'] text-[#333333] mb-2">No Groups Found</h3>
            <p className="text-[#333333]/70">Try adjusting your filter or check back later for new groups.</p>
          </motion.div>
        )}
      </main>

      <Suspense fallback={<div className="h-64" />}>
        <Footer currentLanguage="en" onLanguageChange={() => {}} />
      </Suspense>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#F9F8F6] rounded-xl p-8 max-w-md w-full shadow-2xl"
          >
            <h2 className="text-2xl font-['Playfair_Display'] text-[#333333] mb-6">Add New Ministry Group</h2>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Group Name"
                value={newGroup.name}
                onChange={(e) => setNewGroup(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F5C242] bg-white"
              />
              
              <select
                value={newGroup.type}
                onChange={(e) => setNewGroup(prev => ({ ...prev, type: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F5C242] bg-white"
              >
                {groupTypes.map(type => (
                  <option key={type} value={type}>{groupNames[type]}</option>
                ))}
              </select>
              
              <input
                type="text"
                placeholder="Leader Name"
                value={newGroup.leader}
                onChange={(e) => setNewGroup(prev => ({ ...prev, leader: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F5C242] bg-white"
              />
              
              <textarea
                placeholder="Description (optional)"
                value={newGroup.description}
                onChange={(e) => setNewGroup(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F5C242] bg-white h-24 resize-none"
              />
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAddGroup}
                className="flex-1 py-3 bg-[#F5C242] text-[#333333] rounded-xl font-medium hover:bg-[#F5C242]/90 transition-all duration-300 transform active:scale-95"
              >
                Create Group
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-3 bg-white text-[#333333] rounded-xl border border-gray-300 hover:bg-gray-50 transition-all duration-300 transform active:scale-95"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}