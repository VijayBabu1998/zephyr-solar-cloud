import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  firstName: () => faker.person?.firstName?.() || 'John',
  lastName: () => faker.person?.lastName?.() || 'Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.('+91 #### ######') || '+91 00000 00000',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  street: () => faker.location?.streetAddress?.() || '123 Main Street',
  city: () => faker.location?.city?.() || 'Mumbai',
  state: () => faker.location?.state?.() || 'Maharashtra',
  zip: () => faker.location?.zipCode?.() || '400001',
  jobTitle: () => faker.person?.jobTitle?.() || 'Member',
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧', native: 'English' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳', native: 'हिन्दी' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳', native: 'தமிழ்' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳', native: 'తెలుగు' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳', native: 'മലയാളം' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳', native: 'ಕನ್ನಡ' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳', native: 'বাংলা' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳', native: 'ગુજરાતી' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳', native: 'ਪੰਜਾਬੀ' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳', native: 'मराठी' }
];

const familyGroups = [
  { id: fake.uuid(), name: 'Abraham Family' },
  { id: fake.uuid(), name: 'David Family' },
  { id: fake.uuid(), name: 'Joseph Family' },
  { id: fake.uuid(), name: 'New Family' }
];

const ministries = [
  'Worship Team',
  'Youth Ministry',
  'Children Ministry',
  'Elderly Care',
  'Community Outreach',
  'Prayer Group',
  'Media Team',
  'Hospitality'
];

const guidanceText = {
  en: {
    title: 'Join Our Church Family',
    subtitle: 'Register to become part of our spiritual community',
    personal: 'Personal Information',
    contact: 'Contact Details',
    family: 'Family & Ministry',
    language: 'Preferred Language',
    ministry: 'Ministry Interests',
    submit: 'Register',
    success: 'Welcome to our church family!',
    onboarding: 'Let us guide you through your first steps'
  },
  hi: {
    title: 'हमारे चर्च परिवार से जुड़ें',
    subtitle: 'हमारी आध्यात्मिक समुदाय का हिस्सा बनने के लिए पंजीकरण करें',
    personal: 'व्यक्तिगत जानकारी',
    contact: 'संपर्क विवरण',
    family: 'परिवार और सेवा',
    language: 'पसंदीदा भाषा',
    ministry: 'सेवा रुचियाँ',
    submit: 'पंजीकरण करें',
    success: 'हमारे चर्च परिवार में आपका स्वागत है!',
    onboarding: 'आइए हम आपको आपके पहले कदमों के माध्यम से मार्गदर्शन करें'
  },
  ta: {
    title: 'எங்கள் தேவாலய குடும்பத்தில் சேருங்கள்',
    subtitle: 'எங்கள் ஆன்மீக சமூகத்தின் ஒரு பகுதியாக மாற பதிவு செய்க',
    personal: 'தனிப்பட்ட தகவல்',
    contact: 'தொடர்பு விவரங்கள்',
    family: 'குடும்பம் மற்றும் ஊழியம்',
    language: 'விருப்பமான மொழி',
    ministry: 'ஊழிய ஆர்வங்கள்',
    submit: 'பதிவு செய்க',
    success: 'எங்கள் தேவாலய குடும்பத்திற்கு வரவேற்கிறோம்!',
    onboarding: 'உங்கள் முதல் படிகளில் உங்களை வழிநடத்தட்டும்'
  },
  te: {
    title: 'మా చర్చ్ కుటుంబంలో చేరండి',
    subtitle: 'మా ఆధ్యాత్మిక సమాజంలో భాగం కావడానికి నమోదు చేయండి',
    personal: 'వ్యక్తిగత సమాచారం',
    contact: 'సంపర్క వివరాలు',
    family: 'కుటుంబం మరియు సేవ',
    language: 'ఆదర్శ భాష',
    ministry: 'సేవ ఆసక్తులు',
    submit: 'నమోదు చేయండి',
    success: 'మా చర్చ్ కుటుంబానికి స్వాగతం!',
    onboarding: 'మీ మొదటి దశల ద్వారా మేము మిమ్మల్ని మార్గనిర్దేశం చేద్దాం'
  }
};

export default function Register() {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    familyId: '',
    languages: ['en'],
    ministries: [],
    address: '',
    city: '',
    state: '',
    zipCode: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const t = guidanceText[currentLanguage] || guidanceText.en;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleMinistryToggle = (ministry) => {
    setFormData(prev => ({
      ...prev,
      ministries: prev.ministries.includes(ministry)
        ? prev.ministries.filter(m => m !== ministry)
        : [...prev.ministries, ministry]
    }));
  };

  const handleLanguageToggle = (lang) => {
    setFormData(prev => {
      const hasLang = prev.languages.includes(lang);
      if (hasLang && prev.languages.length > 1) {
        return { ...prev, languages: prev.languages.filter(l => l !== lang) };
      }
      if (!hasLang) {
        return { ...prev, languages: [...prev.languages, lang] };
      }
      return prev;
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'Required';
    if (!formData.lastName) newErrors.lastName = 'Required';
    if (!formData.email) newErrors.email = 'Required';
    if (!formData.mobile) newErrors.mobile = 'Required';
    if (!formData.password) newErrors.password = 'Required';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.familyId) newErrors.familyId = 'Please select a family group';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setShowOnboarding(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] font-['Playfair_Display'] text-[#333333]">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{t.title}</h1>
            <p className="text-lg text-gray-600">{t.subtitle}</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] p-8 md:p-12"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-6">{t.personal}</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                      placeholder="Enter first name"
                    />
                    {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                      placeholder="Enter last name"
                    />
                    {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-6">{t.contact}</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Mobile</label>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                      placeholder="+91 00000 00000"
                    />
                    {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-medium mb-2">Password</label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition pr-12"
                      placeholder="Create password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-10 text-gray-400 hover:text-[#F5C242]"
                    >
                      <Icon name={showPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
                    </button>
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                      placeholder="Confirm password"
                    />
                    {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-6">{t.family}</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Family Group</label>
                    <select
                      name="familyId"
                      value={formData.familyId}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                    >
                      <option value="">Select family group</option>
                      {familyGroups.map(group => (
                        <option key={group.id} value={group.id}>{group.name}</option>
                      ))}
                    </select>
                    {errors.familyId && <p className="text-red-500 text-sm mt-1">{errors.familyId}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.language}</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {languages.map(lang => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => handleLanguageToggle(lang.code)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition ${
                            formData.languages.includes(lang.code)
                              ? 'border-[#F5C242] bg-[#F5C242]/10 text-[#F5C242]'
                              : 'border-gray-300 hover:border-[#F5C242]'
                          }`}
                        >
                          <span>{lang.flag}</span>
                          <span className="text-sm">{lang.native}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-6">{t.ministry}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {ministries.map(ministry => (
                    <button
                      key={ministry}
                      type="button"
                      onClick={() => handleMinistryToggle(ministry)}
                      className={`px-3 py-2 rounded-xl border transition text-sm ${
                        formData.ministries.includes(ministry)
                          ? 'border-[#B784E3] bg-[#B784E3]/10 text-[#B784E3]'
                          : 'border-gray-300 hover:border-[#B784E3]'
                      }`}
                    >
                      {ministry}
                    </button>
                  ))}
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={status === 'submitting'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-[#F5C242] text-[#333333] rounded-xl font-semibold text-lg hover:bg-[#e6b339] active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {status === 'submitting' ? (
                  <span className="flex items-center justify-center gap-2">
                    <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                    Registering...
                  </span>
                ) : (
                  t.submit
                )}
              </motion.button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="text-[#B784E3] hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showOnboarding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowOnboarding(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-16 h-16 bg-[#F5C242] rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Heart" className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#333333] mb-2">{t.success}</h3>
              <p className="text-gray-600 mb-6">{t.onboarding}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowOnboarding(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition"
                >
                  Skip
                </button>
                <button
                  onClick={() => {
                    setShowOnboarding(false);
                    navigate('/');
                  }}
                  className="flex-1 px-4 py-2 bg-[#F5C242] text-[#333333] rounded-xl hover:bg-[#e6b339] transition font-medium"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="py-12">
        <Footer currentLanguage={currentLanguage} onLanguageChange={setCurrentLanguage} />
      </div>
    </div>
  );
}