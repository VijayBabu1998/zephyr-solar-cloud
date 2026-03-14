import React from 'react';
import { Navigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ProtectedRoute({ role, children }) {
  const currentRole = 'member';

  if (role && role !== currentRole) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen flex items-center justify-center bg-[#F9F8F6] font-['Playfair_Display']"
      >
        <div className="text-center max-w-md mx-auto px-6">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-[#F5C242]/20 to-[#B784E3]/20 rounded-xl flex items-center justify-center"
          >
            <Icon name="Lock" className="w-12 h-12 text-[#B784E3]" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-[#333333] mb-4"
          >
            Access Restricted
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg text-[#333333]/80 mb-8 leading-relaxed"
          >
            This area requires {role} privileges. Please contact your administrator for access.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="space-y-4"
          >
            <button
              onClick={() => window.history.back()}
              className="w-full px-8 py-4 bg-[#F5C242] text-white font-medium rounded-xl hover:bg-[#F5C242]/90 hover:shadow-[0_8px_32px_rgba(245,194,66,0.3)] active:scale-95 transition-all duration-300"
            >
              Go Back
            </button>
            
            <button
              onClick={() => window.location.href = '/'}
              className="w-full px-8 py-4 bg-white text-[#333333] font-medium rounded-xl border-2 border-[#B784E3]/20 hover:border-[#B784E3] hover:text-[#B784E3] active:scale-95 transition-all duration-300"
            >
              Return Home
            </button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return children;
}