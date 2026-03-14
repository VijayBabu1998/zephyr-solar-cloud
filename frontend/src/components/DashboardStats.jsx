import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const DashboardStats = ({ analytics }) => {
  const { memberStats, attendanceData, financeData, groupStats } = analytics || {};

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.8, ease: 'easeOut' },
    }),
  };

  const COLORS = ['#F5C242', '#B784E3', '#F9F8F6', '#E5E5E5'];

  return (
    <div className="w-full font-['Outfit']">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          className="bg-[#F9F8F6] text-[#333333] p-6 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Members</p>
              <p className="text-3xl font-bold font-['Playfair_Display'] mt-1">{memberStats?.total || 0}</p>
              <p className="text-xs text-gray-500 mt-1">+{memberStats?.growth || 0}% from last month</p>
            </div>
            <div className="p-3 bg-[#F5C242]/10 rounded-full">
              <Icon name="Users" className="w-6 h-6 text-[#F5C242]" />
            </div>
          </div>
        </motion.div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          className="bg-[#F9F8F6] text-[#333333] p-6 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Attendance Rate</p>
              <p className="text-3xl font-bold font-['Playfair_Display'] mt-1">{attendanceData?.rate || 0}%</p>
              <p className="text-xs text-gray-500 mt-1">Last Sunday</p>
            </div>
            <div className="p-3 bg-[#B784E3]/10 rounded-full">
              <Icon name="TrendingUp" className="w-6 h-6 text-[#B784E3]" />
            </div>
          </div>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          className="bg-[#F9F8F6] text-[#333333] p-6 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Monthly Donations</p>
              <p className="text-3xl font-bold font-['Playfair_Display'] mt-1">₹{financeData?.monthly || 0}</p>
              <p className="text-xs text-gray-500 mt-1">{financeData?.change || 0}% vs last month</p>
            </div>
            <div className="p-3 bg-[#F5C242]/10 rounded-full">
              <Icon name="IndianRupee" className="w-6 h-6 text-[#F5C242]" />
            </div>
          </div>
        </motion.div>

        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          className="bg-[#F9F8F6] text-[#333333] p-6 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Groups</p>
              <p className="text-3xl font-bold font-['Playfair_Display'] mt-1">{groupStats?.active || 0}</p>
              <p className="text-xs text-gray-500 mt-1">{groupStats?.total || 0} total ministries</p>
            </div>
            <div className="p-3 bg-[#B784E3]/10 rounded-full">
              <Icon name="UsersRound" className="w-6 h-6 text-[#B784E3]" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
          className="bg-[#F9F8F6] text-[#333333] p-6 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
        >
          <h3 className="text-xl font-semibold font-['Playfair_Display'] mb-4">Weekly Attendance</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={attendanceData?.weekly || []}>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#F9F8F6',
                  border: '1px solid #E5E5E5',
                  borderRadius: '12px',
                  color: '#333333',
                }}
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#F5C242"
                strokeWidth={3}
                dot={{ fill: '#B784E3', r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8, ease: 'easeOut' }}
          className="bg-[#F9F8F6] text-[#333333] p-6 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
        >
          <h3 className="text-xl font-semibold font-['Playfair_Display'] mb-4">Ministry Distribution</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={groupStats?.distribution || []}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {(groupStats?.distribution || []).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#F9F8F6',
                  border: '1px solid #E5E5E5',
                  borderRadius: '12px',
                  color: '#333333',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
        className="bg-[#F9F8F6] text-[#333333] p-6 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] mt-8"
      >
        <h3 className="text-xl font-semibold font-['Playfair_Display'] mb-4">Monthly Finance Overview</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={financeData?.monthlyBreakdown || []}>
            <Tooltip
              contentStyle={{
                backgroundColor: '#F9F8F6',
                border: '1px solid #E5E5E5',
                borderRadius: '12px',
                color: '#333333',
              }}
            />
            <Bar dataKey="amount" fill="#F5C242" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default DashboardStats;