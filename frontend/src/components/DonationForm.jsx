import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.('+91 ##########') || '+91 00000 00000',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 100, max: 9999 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 9900) + 100,
  sentence: () => faker.lorem?.sentence?.() || 'Thank you for your generous contribution.',
};

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
];

const donationTypes = [
  { id: 'tithe', label: { en: 'Tithe', hi: 'दसवां भाग', ta: 'பத்தொன்பது', te: 'పదియవ భాగం', ml: 'പത്തിലൊന്നു', kn: 'ಹತ್ತನೇ ಭಾಗ' } },
  { id: 'offering', label: { en: 'Offering', hi: 'भेंट', ta: 'காணிக்கை', te: 'ఆఫరింగ్', ml: 'ഓഫറിംഗ്', kn: 'ಆಫರಿಂಗ್' } },
  { id: 'expense', label: { en: 'Expense', hi: 'व्यय', ta: 'செலவு', te: 'వ్యయం', ml: 'ചെലവ്', kn: 'ವೆಚ್ಚ' } },
  { id: 'special', label: { en: 'Special Donation', hi: 'विशेष दान', ta: 'சிறப்பு நன்கொடை', te: 'ప్రత్యేక దానం', ml: 'പ്രത്യേക ദാനം', kn: 'ವಿಶೇಷ ದಾನ' } },
];

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function DonationForm({ memberId, onSubmit }) {
  const [lang, setLang] = useState('en');
  const [type, setType] = useState('tithe');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');
  const [receipt, setReceipt] = useState(null);
  const [showReceipt, setShowReceipt] = useState(false);

  const t = {
    en: {
      title: 'Record Donation',
      type: 'Donation Type',
      amount: 'Amount (₹)',
      date: 'Date',
      note: 'Note / Purpose',
      submit: 'Submit Donation',
      receipt: 'Receipt',
      receiptNo: 'Receipt No.',
      dateLabel: 'Date',
      typeLabel: 'Type',
      amountLabel: 'Amount',
      noteLabel: 'Note',
      thankYou: 'Thank you for your generous contribution.',
      close: 'Close',
      download: 'Download PDF',
      email: 'Email Receipt',
    },
    hi: {
      title: 'दान दर्ज करें',
      type: 'दान का प्रकार',
      amount: 'राशि (₹)',
      date: 'तिथि',
      note: 'टिप्पणी / उद्देश्य',
      submit: 'दान सबमिट करें',
      receipt: 'रसीद',
      receiptNo: 'रसीद संख्या',
      dateLabel: 'तिथि',
      typeLabel: 'प्रकार',
      amountLabel: 'राशि',
      noteLabel: 'टिप्पणी',
      thankYou: 'आपके उदार योगदान के लिए धन्यवाद।',
      close: 'बंद करें',
      download: 'पीडीएफ डाउनलोड करें',
      email: 'ईमेल रसीद',
    },
    ta: {
      title: 'நன்கொடை பதிவு',
      type: 'நன்கொடை வகை',
      amount: 'தொகை (₹)',
      date: 'தேதி',
      note: 'குறிப்பு / நோக்கம்',
      submit: 'நன்கொடை சமர்ப்பிக்கவும்',
      receipt: 'ரசீது',
      receiptNo: 'ரசீது எண்',
      dateLabel: 'தேதி',
      typeLabel: 'வகை',
      amountLabel: 'தொகை',
      noteLabel: 'குறிப்பு',
      thankYou: 'உங்கள் தாராள பங்களிப்புக்கு நன்றி.',
      close: 'மூடு',
      download: 'பிடிஎஃப் பதிவிறக்கவும்',
      email: 'மின்னஞ்சல் ரசீது',
    },
    te: {
      title: 'దానం నమోదు',
      type: 'దానం రకం',
      amount: 'మొత్తం (₹)',
      date: 'తేదీ',
      note: 'గమనిక / ఉద్దేశ్యం',
      submit: 'దానం సమర్పించండి',
      receipt: 'రసీదు',
      receiptNo: 'రసీదు నంబర్',
      dateLabel: 'తేదీ',
      typeLabel: 'రకం',
      amountLabel: 'మొత్తం',
      noteLabel: 'గమనిక',
      thankYou: 'మీ విలువైయిన సహకారానికి ధన్యవాదాలు.',
      close: 'మూసివేయి',
      download: 'పిడిఎఫ్ డౌన్‌లోడ్ చేయండి',
      email: 'ఇమెయిల్ రసీదు',
    },
    ml: {
      title: 'ദാനം രേഖപ്പെടുത്തുക',
      type: 'ദാനം തരം',
      amount: 'തുക (₹)',
      date: 'തീയതി',
      note: 'കുറിപ്പ് / ഉദ്ദേശ്യം',
      submit: 'ദാനം സമർപ്പിക്കുക',
      receipt: 'രസീത്',
      receiptNo: 'രസീത് നമ്പർ',
      dateLabel: 'തീയതി',
      typeLabel: 'തരം',
      amountLabel: 'തുക',
      noteLabel: 'കുറിപ്പ്',
      thankYou: 'നിങ്ങളുടെ ഉദാരമായ സംഭാവനയ്ക്ക് നന്ദി.',
      close: 'അടയ്ക്കുക',
      download: 'പിഡിഎഫ് ഡൗൺലോഡ് ചെയ്യുക',
      email: 'ഇമെയിൽ രസീത്',
    },
    kn: {
      title: 'ದಾನ ದಾಖಲಿಸಿ',
      type: 'ದಾನದ ಪ್ರಕಾರ',
      amount: 'ಮೊತ್ತ (₹)',
      date: 'ದಿನಾಂಕ',
      note: 'ಟಿಪ್ಪಣಿ / ಉದ್ದೇಶ',
      submit: 'ದಾನ ಸಲ್ಲಿಸಿ',
      receipt: 'ರಸೀದಿ',
      receiptNo: 'ರಸೀದಿ ಸಂಖ್ಯೆ',
      dateLabel: 'ದಿನಾಂಕ',
      typeLabel: 'ಪ್ರಕಾರ',
      amountLabel: 'ಮೊತ್ತ',
      noteLabel: 'ಟಿಪ್ಪಣಿ',
      thankYou: 'ನಿಮ್ಮ ಉದಾರ ಕೊಡುಗೆಗೆ ಧನ್ಯವಾದಗಳು.',
      close: 'ಮುಚ್ಚಿ',
      download: 'ಪಿಡಿಎಫ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      email: 'ಇಮೇಲ್ ರಸೀದಿ',
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;

    const newReceipt = {
      id: fake.uuid(),
      memberId,
      type,
      amount: parseFloat(amount),
      date,
      note,
      language: lang,
      createdAt: fake.recentDate(),
      receiptNo: `ICP${fake.int({ min: 10000, max: 99999 })}`,
    };

    setReceipt(newReceipt);
    setShowReceipt(true);
    onSubmit?.(newReceipt);
  };

  const handleDownload = () => {
    const element = document.getElementById('receipt-content');
    if (!element) return;

    const opt = {
      margin: 1,
      filename: `receipt-${receipt.receiptNo}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
    };

    window.html2pdf?.(element, opt);
  };

  const handleEmail = () => {
    alert('Email functionality will be implemented with backend integration.');
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#333333] font-['Playfair_Display']">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl mx-auto"
        >
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">Language / भाषा</label>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#B784E3] focus:border-transparent transition-all duration-300"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name} - {l.native}
                </option>
              ))}
            </select>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-white rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-[#333333]">
              {t[lang].title}
            </h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t[lang].type}
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#B784E3] focus:border-transparent transition-all duration-300"
              >
                {donationTypes.map((dt) => (
                  <option key={dt.id} value={dt.id}>
                    {dt.label[lang] || dt.label.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t[lang].amount}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#B784E3] focus:border-transparent transition-all duration-300"
                  placeholder="100.00"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t[lang].date}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#B784E3] focus:border-transparent transition-all duration-300"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t[lang].note}
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#B784E3] focus:border-transparent transition-all duration-300 resize-none"
                placeholder={t.sentence()}
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#F5C242] text-black py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-[#e6b832] transition-all duration-300"
            >
              {t[lang].submit}
            </motion.button>
          </motion.form>
        </motion.div>
      </div>

      <AnimatePresence>
        {showReceipt && receipt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowReceipt(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="bg-white rounded-xl shadow-2xl max-w-md w-full p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div id="receipt-content" className="space-y-6">
                <div className="text-center border-b border-gray-200 pb-4">
                  <h3 className="text-2xl font-bold text-[#333333]">Indian Church Plus</h3>
                  <p className="text-sm text-gray-600 mt-1">{t[lang].receipt}</p>
                  <p className="text-xs text-gray-500 mt-2">{t[lang].receiptNo}: {receipt.receiptNo}</p>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">{t[lang].dateLabel}:</span>
                    <span>{new Date(receipt.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">{t[lang].typeLabel}:</span>
                    <span className="capitalize">{receipt.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">{t[lang].amountLabel}:</span>
                    <span className="font-bold text-lg text-[#F5C242]">₹{receipt.amount.toFixed(2)}</span>
                  </div>
                  {receipt.note && (
                    <div className="flex justify-between">
                      <span className="font-medium">{t[lang].noteLabel}:</span>
                      <span className="text-right max-w-xs">{receipt.note}</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-center text-gray-600 italic">{t[lang].thankYou}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownload}
                  className="w-full bg-[#F5C242] text-black py-3 px-4 rounded-xl font-medium hover:bg-[#e6b832] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Icon name="Download" size={18} />
                  {t[lang].download}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleEmail}
                  className="w-full bg-[#B784E3] text-white py-3 px-4 rounded-xl font-medium hover:bg-[#a674d3] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Icon name="Mail" size={18} />
                  {t[lang].email}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowReceipt(false)}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 transition-all duration-300"
                >
                  {t[lang].close}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}