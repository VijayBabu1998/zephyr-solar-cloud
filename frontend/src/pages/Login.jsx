import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { faker } from '@faker-js/faker'
import * as Icons from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  email: () => faker.internet?.email?.() || 'user@example.com',
  fullName: () => faker.person?.fullName?.() || 'John Doe',
}

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle
  return <LucideIcon {...props} />
}

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' }
]

const t = {
  en: {
    title: 'Welcome Back',
    subtitle: 'Sign in to continue your journey with us',
    email: 'Email Address',
    password: 'Password',
    signIn: 'Sign In',
    forgot: 'Forgot Password?',
    noAccount: "Don't have an account?",
    signUp: 'Sign Up',
    error: 'Invalid email or password'
  },
  hi: {
    title: 'वापसी पर स्वागत है',
    subtitle: 'हमारे साथ अपनी यात्रा जारी रखने के लिए साइन इन करें',
    email: 'ईमेल पता',
    password: 'पासवर्ड',
    signIn: 'साइन इन करें',
    forgot: 'पासवर्ड भूल गए?',
    noAccount: 'क्या आपके पास खाता नहीं है?',
    signUp: 'साइन अप करें',
    error: 'अवैध ईमेल या पासवर्ड'
  },
  ta: {
    title: 'மீண்டும் வரவேற்கிறோம்',
    subtitle: 'எங்களுடன் உங்கள் பயணத்தைத் தொடர உள்நுழைக',
    email: 'மின்னஞ்சல் முகவரி',
    password: 'கடவுச்சொல்',
    signIn: 'உள்நுழைக',
    forgot: 'கடவுச்சொல் மறந்துவிட்டதா?',
    noAccount: 'கணக்கு இல்லையா?',
    signUp: 'பதிவு செய்க',
    error: 'தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்'
  },
  te: {
    title: 'తిరిగి స్వాగతం',
    subtitle: 'మీ ప్రయాణాన్ని కొనసాగించడానికి సైన్ ఇన్ చేయండి',
    email: 'ఇమెయిల్ చిరునామా',
    password: 'పాస్వర్డ్',
    signIn: 'సైన్ ఇన్',
    forgot: 'పాస్వర్డ్ మర్చిపోయారా?',
    noAccount: 'ఖాతా లేదా?',
    signUp: 'సైన్ అప్',
    error: 'చెల్లని ఇమెయిల్ లేదా పాస్వర్డ్'
  },
  ml: {
    title: 'തിരിച്ചെത്തിയതില്‍ സ്വാഗതം',
    subtitle: 'ഞങ്ങളോടൊപ്പമുള്ള നിങ്ങളുടെ യാത്ര തുടരാൻ സൈൻ ഇൻ ചെയ്യുക',
    email: 'ഇമെയിൽ വിലാസം',
    password: 'പാസ്സ്വേഡ്',
    signIn: 'സൈൻ ഇൻ',
    forgot: 'പാസ്സ്വേഡ് മറന്നോ?',
    noAccount: 'അക്കൗണ്ട് ഇല്ലേ?',
    signUp: 'സൈൻ അപ്പ്',
    error: 'അസാധുവായ ഇമെയിലോ പാസ്സ്വേഡോ'
  },
  kn: {
    title: 'ತಿರುಗಿ ಬಂದಿದ್ದಕ್ಕೆ ಸ್ವಾಗತ',
    subtitle: 'ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಮುಂದುವರಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ',
    email: 'ಇಮೇಲ್ ವಿಳಾಸ',
    password: 'ಪಾಸ್ವರ್ಡ್',
    signIn: 'ಸೈನ್ ಇನ್',
    forgot: 'ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರುವಿರಾ?',
    noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?',
    signUp: 'ಸೈನ್ ಅಪ್',
    error: 'ಅಮಾನ್ಯವಾದ ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್ವರ್ಡ್'
  }
}

export default function Login() {
  const [lang, setLang] = useState('en')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    setTimeout(() => {
      const mockUser = {
        id: fake.uuid(),
        name: fake.fullName(),
        email: email,
        role: 'member'
      }
      
      localStorage.setItem('user', JSON.stringify(mockUser))
      localStorage.setItem('token', fake.uuid())
      
      setLoading(false)
      navigate('/')
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9F8F6] via-white to-[#F9F8F6] font-['Playfair_Display']">
      <Header currentLanguage={lang} onLanguageChange={setLang} isAuthenticated={false} />
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="container mx-auto px-4 md:px-6 py-20 md:py-32"
      >
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] p-8 md:p-10"
          >
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: 'spring', damping: 15 }}
                className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#F5C242]/20 to-[#B784E3]/20 rounded-2xl flex items-center justify-center"
              >
                <Icon name="Cross" className="w-10 h-10 text-[#B784E3]" />
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-3xl md:text-4xl font-bold text-[#333333] mb-2"
              >
                {t[lang].title}
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-gray-600"
              >
                {t[lang].subtitle}
              </motion.p>
            </div>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t[lang].email}
                </label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#F5C242] focus:border-transparent transition-all duration-300"
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t[lang].password}
                </label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#F5C242] focus:border-transparent transition-all duration-300"
                  placeholder="••••••••"
                  required
                />
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-600 text-sm bg-red-50 p-3 rounded-xl"
                >
                  {t[lang].error}
                </motion.div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full bg-[#F5C242] text-black py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-[#e6b832] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                    Signing In...
                  </span>
                ) : (
                  t[lang].signIn
                )}
              </motion.button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-6 text-center"
            >
              <Link
                to="/forgot-password"
                className="text-sm text-[#B784E3] hover:text-[#333333] transition-colors duration-300"
              >
                {t[lang].forgot}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 pt-6 border-t border-gray-200 text-center"
            >
              <p className="text-gray-600 mb-2">{t[lang].noAccount}</p>
              <Link
                to="/register"
                className="text-[#B784E3] hover:text-[#333333] font-medium transition-colors duration-300"
              >
                {t[lang].signUp}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
      
      <Footer currentLanguage={lang} onLanguageChange={setLang} />
    </div>
  )
}

export default Login