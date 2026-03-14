import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const languages = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'മലയാളം' }
];

const footerLinks = [
  { label: 'Home', route: '/' },
  { label: 'Directory', route: '/members' },
  { label: 'Attendance', route: '/attendance' },
  { label: 'Donations', route: '/donations' },
  { label: 'Events', route: '/events' },
  { label: 'Announcements', route: '/announcements' },
  { label: 'Ministry Groups', route: '/ministry-groups' },
  { label: 'Reports', route: '/reports' },
  { label: 'Admin', route: '/admin' }
];

export default function Footer({ currentLanguage, onLanguageChange }) {
  return (
    <footer className="bg-[#F9F8F6] text-[#333333] font-['Playfair_Display']">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12"
        >
          <div className="md:col-span-4">
            <Link to="/" className="inline-block mb-4">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#333333]">Indian Church Plus</h2>
            </Link>
            <p className="text-sm md:text-base text-gray-600 max-w-xs leading-relaxed">
              Empowering Indian churches with modern tools for member care, worship planning, and community growth.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="mailto:hello@indianchurch.plus" className="text-gray-500 hover:text-[#B784E3] transition-colors duration-300">
                <Icon name="Mail" className="w-5 h-5" />
              </a>
              <a href="tel:+91-00000-00000" className="text-gray-500 hover:text-[#B784E3] transition-colors duration-300">
                <Icon name="Phone" className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-[#B784E3] transition-colors duration-300">
                <Icon name="MapPin" className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-4 text-[#333333]">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.slice(0, 5).map((link) => (
                <li key={link.route}>
                  <Link
                    to={link.route}
                    className="text-sm text-gray-600 hover:text-[#B784E3] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-4 text-[#333333]">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.slice(5).map((link) => (
                <li key={link.route}>
                  <Link
                    to={link.route}
                    className="text-sm text-gray-600 hover:text-[#B784E3] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-lg font-semibold mb-4 text-[#333333]">Language</h3>
            <div className="relative">
              <select
                value={currentLanguage}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="w-full appearance-none bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#B784E3] transition-all duration-300"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
              <Icon name="ChevronDown" className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>

            <div className="mt-6 p-4 bg-white rounded-xl shadow-soft">
              <p className="text-sm italic text-gray-700 leading-relaxed">
                “For where two or three gather in my name, there am I with them.”
              </p>
              <p className="text-xs text-gray-500 mt-2">— Matthew 18:20</p>
            </div>
          </div>
        </motion.div>

        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Indian Church Plus. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-gray-500 hover:text-[#B784E3] transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-gray-500 hover:text-[#B784E3] transition-colors duration-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}