import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AttendanceQr({ eventId, serviceDate }) {
  const [isGenerated, setIsGenerated] = useState(false);
  const [qrUrl, setQrUrl] = useState('');

  useEffect(() => {
    if (eventId && serviceDate) {
      const url = `https://app.indianchurch.plus/checkin/${eventId}/${serviceDate}`;
      setQrUrl(url);
      setIsGenerated(true);
    }
  }, [eventId, serviceDate]);

  const handleRefresh = () => {
    const newUrl = `https://app.indianchurch.plus/checkin/${eventId}/${serviceDate}?t=${Date.now()}`;
    setQrUrl(newUrl);
  };

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 400;
    canvas.height = 400;
    ctx.fillStyle = '#F9F8F6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#111';
    ctx.font = '16px serif';
    ctx.fillText('QR Code for ' + eventId, 50, 50);
    ctx.font = '12px serif';
    ctx.fillText(serviceDate, 50, 80);
    ctx.fillStyle = '#F5C242';
    ctx.fillRect(150, 150, 100, 100);
    const link = document.createElement('a');
    link.download = `checkin-${eventId}-${serviceDate}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="max-w-xl mx-auto bg-[#F9F8F6] rounded-xl shadow-soft p-8 text-center font-['Playfair_Display']"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="mb-6"
      >
        <h2 className="text-3xl md:text-4xl text-[#333333] mb-2">Service Check-In</h2>
        <p className="text-lg text-gray-600">Scan to mark attendance</p>
      </motion.div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="relative inline-block mb-6"
      >
        <div className="bg-white rounded-xl p-6 shadow-soft border border-gray-200">
          <div className="w-64 h-64 mx-auto bg-white border-4 border-dashed border-gray-300 rounded-xl flex items-center justify-center">
            {isGenerated ? (
              <div className="w-full h-full rounded-lg flex items-center justify-center bg-gradient-to-br from-[#F5C242]/20 to-[#B784E3]/20">
                <div className="grid grid-cols-8 gap-1 p-4">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-sm ${
                        Math.random() > 0.5 ? 'bg-[#111]' : 'bg-white'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <Icon name="QrCode" className="w-24 h-24 text-gray-400" />
            )}
          </div>
        </div>
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -inset-2 bg-[#F5C242]/10 rounded-xl blur-lg"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mb-6"
      >
        <p className="text-sm text-gray-500 mb-1">Event ID</p>
        <p className="text-xl font-semibold text-[#333333]">{eventId}</p>
        <p className="text-sm text-gray-500 mt-3 mb-1">Service Date</p>
        <p className="text-lg text-[#333333]">{serviceDate}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <button
          onClick={handleRefresh}
          className="px-6 py-3 bg-[#F5C242] text-white rounded-xl shadow-soft hover:shadow-lg hover:bg-[#F5C242]/90 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Icon name="RefreshCw" className="w-4 h-4" />
          Refresh QR
        </button>
        <button
          onClick={handleDownload}
          className="px-6 py-3 bg-[#B784E3] text-white rounded-xl shadow-soft hover:shadow-lg hover:bg-[#B784E3]/90 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Icon name="Download" className="w-4 h-4" />
          Download
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 p-4 bg-white rounded-xl border border-gray-200"
      >
        <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
          <Icon name="Info" className="w-4 h-4 text-[#B784E3]" />
          Members can scan this QR at the entrance to record attendance
        </p>
      </motion.div>
    </motion.div>
  );
}