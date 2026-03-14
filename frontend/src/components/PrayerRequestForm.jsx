import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function PrayerRequestForm({ memberId, onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    language: 'english',
    request: '',
    isAnonymous: false,
    urgency: 'medium'
  });

  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      onSubmit({ ...form, memberId });
      setStatus('sent');
      setTimeout(() => {
        setForm({
          name: '',
          email: '',
          phone: '',
          language: 'english',
          request: '',
          isAnonymous: false,
          urgency: 'medium'
        });
        setStatus('idle');
      }, 1200);
    }, 800);
  };

  const languages = [
    { code: 'english', label: 'English' },
    { code: 'hindi', label: 'हिंदी' },
    { code: 'tamil', label: 'தமிழ்' },
    { code: 'telugu', label: 'తెలుగు' },
    { code: 'malayalam', label: 'മലയാളം' },
    { code: 'kannada', label: 'ಕನ್ನಡ' },
    { code: 'bengali', label: 'বাংলা' },
    { code: 'gujarati', label: 'ગુજરાતી' },
    { code: 'punjabi', label: 'ਪੰਜਾਬੀ' },
    { code: 'marathi', label: 'मराठी' }
  ];

  const urgencyOptions = [
    { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800' },
    { value: 'medium', label: 'Medium', color: 'bg-amber-100 text-amber-800' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-800' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="max-w-3xl mx-auto bg-[#F9F8F6] rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] p-8 md:p-12"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl text-[#333333] font-bold tracking-tight mb-2">
          Submit Your Prayer Request
        </h2>
        <p className="text-lg text-[#555555] max-w-xl mx-auto">
          Share your burdens with the community. All requests are held in confidence and lifted in prayer.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex items-center justify-between"
        >
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="isAnonymous"
              checked={form.isAnonymous}
              onChange={handleChange}
              className="w-5 h-5 accent-[#B784E3]"
            />
            <span className="text-[#333333] font-medium">Submit anonymously</span>
          </label>
        </motion.div>

        {!form.isAnonymous && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-6"
          >
            <div>
              <label className="block text-[#333333] font-semibold mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#333333] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#B784E3] transition duration-300"
              />
            </div>
            <div>
              <label className="block text-[#333333] font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#333333] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#B784E3] transition duration-300"
              />
            </div>
            <div>
              <label className="block text-[#333333] font-semibold mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 00000 00000"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#333333] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#B784E3] transition duration-300"
              />
            </div>
            <div>
              <label className="block text-[#333333] font-semibold mb-2">Language</label>
              <select
                name="language"
                value={form.language}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#B784E3] transition duration-300"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.label}</option>
                ))}
              </select>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <label className="block text-[#333333] font-semibold mb-2">Prayer Request</label>
          <textarea
            name="request"
            value={form.request}
            onChange={handleChange}
            rows={6}
            placeholder="Share your prayer needs in detail..."
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#333333] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#B784E3] transition duration-300 resize-none"
            required
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <label className="block text-[#333333] font-semibold mb-3">Urgency Level</label>
          <div className="flex flex-wrap gap-3">
            {urgencyOptions.map(opt => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="urgency"
                  value={opt.value}
                  checked={form.urgency === opt.value}
                  onChange={handleChange}
                  className="accent-[#B784E3]"
                />
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${opt.color}`}>
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex items-center gap-3 text-sm text-[#555555]"
        >
          <Icon name="Lock" className="w-4 h-4 text-[#B784E3]" />
          <span>Your request is confidential and will be shared only with prayer team members.</span>
        </motion.div>

        <motion.button
          type="submit"
          disabled={status !== 'idle'}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
            status === 'sent'
              ? 'bg-green-600 text-white'
              : 'bg-[#F5C242] text-[#333333] hover:bg-[#e6b339] shadow-lg hover:shadow-xl'
          }`}
        >
          {status === 'idle' && (
            <span className="flex items-center justify-center gap-2">
              <Icon name="Send" className="w-5 h-5" />
              Send Prayer Request
            </span>
          )}
          {status === 'submitting' && (
            <span className="flex items-center justify-center gap-2">
              <Icon name="Loader2" className="w-5 h-5 animate-spin" />
              Sending...
            </span>
          )}
          {status === 'sent' && (
            <span className="flex items-center justify-center gap-2">
              <Icon name="CheckCircle" className="w-5 h-5" />
              Request Sent
            </span>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
}

export default PrayerRequestForm;