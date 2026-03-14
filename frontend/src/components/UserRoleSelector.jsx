import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const roleConfig = {
  admin: {
    label: 'Admin',
    description: 'Full system access and management privileges',
    icon: 'Shield',
    color: '#F5C242'
  },
  pastor: {
    label: 'Pastor',
    description: 'Spiritual leadership and ministry oversight',
    icon: 'Cross',
    color: '#B784E3'
  },
  member: {
    label: 'Member',
    description: 'Standard church member access',
    icon: 'User',
    color: '#333333'
  }
};

export default function UserRoleSelector({ member, onChange }) {
  const [selectedRole, setSelectedRole] = useState(member?.role || 'member');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (member?.role) {
      setSelectedRole(member.role);
    }
  }, [member?.role]);

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    onChange?.(role);
    setIsOpen(false);
  };

  const currentRole = roleConfig[selectedRole];

  return (
    <div className="relative font-['Playfair_Display'] bg-[#F9F8F6] text-[#333333]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md mx-auto"
      >
        <div className="bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8 border border-gray-100">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-[#333333] mb-2">User Role</h3>
            <p className="text-gray-600">Select the appropriate role for this member</p>
          </div>

          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsOpen(!isOpen)}
              className="w-full flex items-center justify-between p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-[#F5C242] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#F5C242] focus:ring-opacity-50"
            >
              <div className="flex items-center gap-3">
                <Icon 
                  name={currentRole.icon} 
                  className="w-5 h-5" 
                  style={{ color: currentRole.color }}
                />
                <div className="text-left">
                  <div className="font-semibold text-[#333333]">{currentRole.label}</div>
                  <div className="text-sm text-gray-500">{currentRole.description}</div>
                </div>
              </div>
              <Icon 
                name="ChevronDown" 
                className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
              />
            </motion.button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden"
                >
                  {Object.entries(roleConfig).map(([roleKey, roleData]) => (
                    <motion.button
                      key={roleKey}
                      whileHover={{ backgroundColor: '#F9F8F6' }}
                      onClick={() => handleRoleChange(roleKey)}
                      className="w-full flex items-center gap-3 p-4 text-left transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl hover:bg-[#F9F8F6]"
                    >
                      <Icon 
                        name={roleData.icon} 
                        className="w-5 h-5" 
                        style={{ color: roleData.color }}
                      />
                      <div>
                        <div className="font-semibold text-[#333333]">{roleData.label}</div>
                        <div className="text-sm text-gray-500">{roleData.description}</div>
                      </div>
                      {selectedRole === roleKey && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="ml-auto"
                        >
                          <Icon name="Check" className="w-5 h-5 text-[#F5C242]" />
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {member && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 p-4 bg-[#F9F8F6] rounded-xl border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <img
                  src={member.avatar || "https://placehold.co/150x150/e2e8f0/64748b?text=User"}
                  alt={member.name}
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
                  }}
                />
                <div>
                  <div className="font-semibold text-[#333333]">{member.name}</div>
                  <div className="text-sm text-gray-500">{member.email}</div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}