import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';
import { faker } from '@faker-js/faker';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  date: () => faker.date?.recent?.(30)?.toISOString?.() || new Date().toISOString(),
  boolean: () => faker.datatype?.boolean?.() || Math.random() > 0.5,
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  ministry: () => ['Worship', 'Youth', 'Children', 'Elderly', 'Community'][Math.floor(Math.random() * 5)] || 'Worship',
};

const generateMockAttendance = (count = 50) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    name: fake.fullName(),
    ministry: fake.ministry(),
    date: fake.date(),
    present: fake.boolean(),
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AttendanceTable({ attendanceData: propData, filterOptions: propFilters }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [ministryFilter, setMinistryFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [sortKey, setSortKey] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const mockData = useMemo(() => generateMockAttendance(60), []);
  const data = propData || mockData;

  const ministries = useMemo(() => {
    const unique = [...new Set(data.map(d => d.ministry))];
    return unique.sort();
  }, [data]);

  const filteredData = useMemo(() => {
    let filtered = data;

    if (searchTerm) {
      filtered = filtered.filter(d =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (ministryFilter !== 'all') {
      filtered = filtered.filter(d => d.ministry === ministryFilter);
    }

    if (dateFilter) {
      const target = new Date(dateFilter);
      filtered = filtered.filter(d => {
        const dDate = new Date(d.date);
        return dDate.toDateString() === target.toDateString();
      });
    }

    filtered.sort((a, b) => {
      let aVal = a[sortKey];
      let bVal = b[sortKey];
      if (sortKey === 'date') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [data, searchTerm, ministryFilter, dateFilter, sortKey, sortOrder]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const exportCSV = () => {
    const headers = ['Name', 'Ministry', 'Date', 'Status'];
    const rows = filteredData.map(d => [
      d.name,
      d.ministry,
      format(new Date(d.date), 'dd MMM yyyy'),
      d.present ? 'Present' : 'Absent'
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const presentCount = filteredData.filter(d => d.present).length;
  const absentCount = filteredData.length - presentCount;
  const attendanceRate = filteredData.length
    ? Math.round((presentCount / filteredData.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#333333] font-['Playfair_Display']">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-10"
        >
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Attendance Records</h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-prose mx-auto">Track member participation across ministries and events.</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-white rounded-xl shadow-soft p-6 text-center">
              <div className="text-3xl font-bold text-[#F5C242]">{presentCount}</div>
              <div className="text-sm text-gray-600 mt-1">Present</div>
            </div>
            <div className="bg-white rounded-xl shadow-soft p-6 text-center">
              <div className="text-3xl font-bold text-[#B784E3]">{absentCount}</div>
              <div className="text-sm text-gray-600 mt-1">Absent</div>
            </div>
            <div className="bg-white rounded-xl shadow-soft p-6 text-center">
              <div className="text-3xl font-bold text-[#333333]">{attendanceRate}%</div>
              <div className="text-sm text-gray-600 mt-1">Attendance Rate</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="bg-white rounded-xl shadow-soft p-6"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div className="flex flex-col md:flex-row gap-4 flex-1">
                <div className="relative flex-1">
                  <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                  />
                </div>
                <select
                  value={ministryFilter}
                  onChange={(e) => setMinistryFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                >
                  <option value="all">All Ministries</option>
                  {ministries.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5C242] transition"
                />
              </div>
              <button
                onClick={exportCSV}
                className="px-4 py-2 bg-[#F5C242] text-white rounded-xl hover:bg-[#e0b13a] active:scale-95 transition duration-300 shadow-soft flex items-center gap-2"
              >
                <Icon name="Download" className="w-4 h-4" />
                Export CSV
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th
                      className="text-left py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:text-[#F5C242] transition"
                      onClick={() => handleSort('name')}
                    >
                      <div className="flex items-center gap-2">
                        Name
                        {sortKey === 'name' && (
                          <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                        )}
                      </div>
                    </th>
                    <th
                      className="text-left py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:text-[#F5C242] transition"
                      onClick={() => handleSort('ministry')}
                    >
                      <div className="flex items-center gap-2">
                        Ministry
                        {sortKey === 'ministry' && (
                          <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                        )}
                      </div>
                    </th>
                    <th
                      className="text-left py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:text-[#F5C242] transition"
                      onClick={() => handleSort('date')}
                    >
                      <div className="flex items-center gap-2">
                        Date
                        {sortKey === 'date' && (
                          <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                        )}
                      </div>
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((d, idx) => (
                    <motion.tr
                      key={d.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03, duration: 0.4 }}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="py-3 px-4 font-medium">{d.name}</td>
                      <td className="py-3 px-4 text-gray-600">{d.ministry}</td>
                      <td className="py-3 px-4 text-gray-600">{format(new Date(d.date), 'dd MMM yyyy')}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                            d.present
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          <Icon name={d.present ? 'CheckCircle' : 'XCircle'} className="w-4 h-4" />
                          {d.present ? 'Present' : 'Absent'}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredData.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <Icon name="Users" className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <div className="text-lg font-medium">No attendance records found</div>
                <div className="text-sm">Try adjusting your filters</div>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}