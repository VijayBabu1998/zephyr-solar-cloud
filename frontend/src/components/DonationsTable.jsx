import React, { useState, useMemo } from 'react';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function DonationsTable({ donationData = [], filterOptions = {} }) {
  const [sortKey, setSortKey] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filteredData = useMemo(() => {
    let data = [...donationData];

    if (searchTerm) {
      data = data.filter(d =>
        d.donor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (typeFilter !== 'all') {
      data = data.filter(d => d.type === typeFilter);
    }

    if (dateFrom) {
      data = data.filter(d => new Date(d.date) >= new Date(dateFrom));
    }

    if (dateTo) {
      data = data.filter(d => new Date(d.date) <= new Date(dateTo));
    }

    data.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });

    return data;
  }, [donationData, searchTerm, typeFilter, dateFrom, dateTo, sortKey, sortOrder]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const handleDownload = (receiptNumber) => {
    console.log('Downloading receipt:', receiptNumber);
  };

  const totalAmount = filteredData.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="w-full font-['Playfair_Display'] text-[#333333] bg-[#F9F8F6]">
      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Donations & Expenses</h2>
          <p className="text-lg text-gray-600">Track tithes, offerings, and church expenses</p>
        </div>

        <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search donor or receipt #"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#B784E3]"
          />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#B784E3]"
          >
            <option value="all">All Types</option>
            <option value="tithe">Tithe</option>
            <option value="offering">Offering</option>
            <option value="expense">Expense</option>
          </select>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#B784E3]"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#B784E3]"
          />
        </div>

        <div className="mb-6 text-right">
          <p className="text-xl font-semibold">Total: ₹{totalAmount.toLocaleString('en-IN')}</p>
        </div>

        <div className="overflow-x-auto shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl">
          <table className="min-w-full bg-white">
            <thead className="bg-[#F5C242] text-white">
              <tr>
                <th
                  className="px-6 py-4 text-left font-semibold cursor-pointer hover:bg-[#d9a92b] transition-colors duration-300"
                  onClick={() => handleSort('date')}
                >
                  Date {sortKey === 'date' && <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="inline ml-1" size={16} />}
                </th>
                <th
                  className="px-6 py-4 text-left font-semibold cursor-pointer hover:bg-[#d9a92b] transition-colors duration-300"
                  onClick={() => handleSort('donor')}
                >
                  Donor {sortKey === 'donor' && <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="inline ml-1" size={16} />}
                </th>
                <th
                  className="px-6 py-4 text-left font-semibold cursor-pointer hover:bg-[#d9a92b] transition-colors duration-300"
                  onClick={() => handleSort('type')}
                >
                  Type {sortKey === 'type' && <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="inline ml-1" size={16} />}
                </th>
                <th
                  className="px-6 py-4 text-left font-semibold cursor-pointer hover:bg-[#d9a92b] transition-colors duration-300"
                  onClick={() => handleSort('amount')}
                >
                  Amount {sortKey === 'amount' && <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="inline ml-1" size={16} />}
                </th>
                <th className="px-6 py-4 text-left font-semibold">Receipt #</th>
                <th className="px-6 py-4 text-left font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((d) => (
                <tr key={d.id} className="border-b hover:bg-gray-50 transition-colors duration-300">
                  <td className="px-6 py-4">{format(new Date(d.date), 'dd MMM yyyy')}</td>
                  <td className="px-6 py-4 font-medium">{d.donor}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        d.type === 'tithe'
                          ? 'bg-purple-100 text-[#B784E3]'
                          : d.type === 'offering'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {d.type.charAt(0).toUpperCase() + d.type.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold">₹{d.amount.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 text-gray-600">{d.receiptNumber}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDownload(d.receiptNumber)}
                      className="flex items-center gap-2 px-3 py-1 rounded-xl bg-[#F5C242] text-white hover:bg-[#d9a92b] active:scale-95 transition-all duration-300"
                    >
                      <Icon name="Download" size={16} />
                      Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <Icon name="Inbox" className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-600">No donations or expenses found for the selected filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}