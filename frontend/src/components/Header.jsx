import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const navLinks = [
  { label: 'Home', route: '/', roles: ['member', 'admin'] },
  { label: 'Members', route: '/members', roles: ['member', 'admin'] },
  { label: 'Attendance', route: '/attendance', roles: ['member', 'admin'] },
  { label: 'Donations', route: '/donations', roles: ['member', 'admin'] },
  { label: 'Events', route: '/events', roles: ['member', 'admin'] },
  { label: 'Announcements', route: '/announcements', roles: ['member', 'admin'] },
  { label: 'Ministry Groups', route: '/ministry-groups', roles: ['member', 'admin'] },
  { label: 'Reports', route: '/reports', roles: ['admin'] },
  { label: 'Admin', route: '/admin', roles: ['admin'] }
];

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' }
];

export default function Header({ currentLanguage, onLanguageChange, isAuthenticated, userRole }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredLinks = navLinks.filter(link => 
    link.roles.includes(userRole || 'member')
  );

  const currentLang = languages.find(l => l.code === currentLanguage) || languages[0];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#F9F8F6]/95 backdrop-blur-md shadow-lg' 
          : 'bg-[#F9F8F6]'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <nav className="flex items-center justify-between h-20">
          <Link 
            to="/" 
            className="text-3xl font-bold text-[#333333] font-['Playfair_Display'] tracking-tight hover:text-[#F5C242] transition-colors duration-300"
          >
            Indian Church Plus
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            {filteredLinks.map((link, index) => (
              <motion.div
                key={link.route}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <NavLink
                  to={link.route}
                  className={({ isActive }) => `
                    font-medium text-[#333333] hover:text-[#F5C242] 
                    transition-all duration-300 relative group
                    ${isActive ? 'text-[#F5C242]' : ''}
                  `}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#F5C242] group-hover:w-full transition-all duration-300" />
                </NavLink>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-white border border-gray-200 hover:border-[#F5C242] hover:shadow-lg transition-all duration-300"
              >
                <span className="text-lg">{currentLang.flag}</span>
                <span className="text-sm font-medium text-[#333333]">{currentLang.code.toUpperCase()}</span>
                <Icon name="ChevronDown" className="w-4 h-4 text-gray-500" />
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                  >
                    {languages.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          onLanguageChange(lang.code);
                          setIsLangOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left hover:bg-[#F9F8F6] transition-colors duration-200 flex items-center space-x-3 ${
                          currentLanguage === lang.code ? 'bg-[#F5C242]/10 text-[#F5C242]' : 'text-[#333333]'
                        }`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <span className="font-medium">{lang.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserOpen(!isUserOpen)}
                  className="flex items-center space-x-3 px-4 py-2 rounded-xl bg-[#F5C242] hover:bg-[#F5C242]/90 hover:shadow-lg transition-all duration-300 active:scale-95"
                >
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                    <Icon name="User" className="w-4 h-4 text-[#F5C242]" />
                  </div>
                  <span className="text-sm font-medium text-white">Profile</span>
                  <Icon name="ChevronDown" className="w-4 h-4 text-white" />
                </button>

                <AnimatePresence>
                  {isUserOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                    >
                      <Link
                        to="/profile"
                        className="block px-4 py-3 text-[#333333] hover:bg-[#F9F8F6] hover:text-[#F5C242] transition-colors duration-200"
                      >
                        My Profile
                      </Link>
                      <Link
                        to="/settings"
                        className="block px-4 py-3 text-[#333333] hover:bg-[#F9F8F6] hover:text-[#F5C242] transition-colors duration-200"
                      >
                        Settings
                      </Link>
                      <button className="w-full px-4 py-3 text-left text-red-600 hover:bg-red-50 transition-colors duration-200">
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-[#333333] hover:text-[#F5C242] font-medium transition-colors duration-300"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2 rounded-xl bg-[#B784E3] hover:bg-[#B784E3]/90 text-white font-medium transition-all duration-300 hover:shadow-lg active:scale-95"
                >
                  Join Us
                </Link>
              </div>
            )}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-[#F9F8F6] transition-colors duration-300"
            >
              <Icon name={isMenuOpen ? "X" : "Menu"} className="w-6 h-6 text-[#333333]" />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#F9F8F6] border-t border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 space-y-2">
              {filteredLinks.map((link, index) => (
                <motion.div
                  key={link.route}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <NavLink
                    to={link.route}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) => `
                      block px-4 py-3 rounded-xl text-lg font-medium transition-all duration-300
                      ${isActive 
                        ? 'bg-[#F5C242]/10 text-[#F5C242]' 
                        : 'text-[#333333] hover:bg-[#F9F8F6] hover:text-[#F5C242]'
                      }
                    `}
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}