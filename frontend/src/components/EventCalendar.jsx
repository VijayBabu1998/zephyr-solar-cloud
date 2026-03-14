import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';

const EventCalendar = ({ events = [], onEventClick }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const eventsByDate = useMemo(() => {
    const map = {};
    events.forEach(event => {
      const dayKey = format(new Date(event.date), 'yyyy-MM-dd');
      if (!map[dayKey]) map[dayKey] = [];
      map[dayKey].push(event);
    });
    return map;
  }, [events]);

  const handlePrev = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNext = () => setCurrentMonth(addMonths(currentMonth, 1));

  const handleDayClick = (day) => {
    setSelectedDate(day);
    const dayEvents = eventsByDate[format(day, 'yyyy-MM-dd')] || [];
    if (dayEvents.length === 1 && onEventClick) {
      onEventClick(dayEvents[0]);
    }
  };

  const getEventDotColor = (type) => {
    switch (type) {
      case 'worship': return 'bg-[#F5C242]';
      case 'fellowship': return 'bg-[#B784E3]';
      case 'ministry': return 'bg-[#333333]';
      case 'community': return 'bg-[#F5C242]/70';
      default: return 'bg-[#B784E3]/60';
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-[#F9F8F6] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-6 md:p-10 font-['Playfair_Display'] text-[#333333]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {format(currentMonth, 'MMMM yyyy')}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 active:scale-95"
              aria-label="Previous month"
            >
              <svg className="w-5 h-5 text-[#B784E3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 active:scale-95"
              aria-label="Next month"
            >
              <svg className="w-5 h-5 text-[#B784E3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-semibold uppercase tracking-wider text-[#B784E3]">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day, idx) => {
            const dayKey = format(day, 'yyyy-MM-dd');
            const dayEvents = eventsByDate[dayKey] || [];
            const isToday = isSameDay(day, new Date());
            const isSelected = selectedDate && isSameDay(day, selectedDate);

            return (
              <motion.div
                key={dayKey}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.02, duration: 0.4 }}
                onClick={() => handleDayClick(day)}
                className={[
                  'relative p-3 rounded-xl cursor-pointer transition-all duration-300',
                  'hover:bg-white hover:shadow-md active:scale-95',
                  isToday ? 'ring-2 ring-[#F5C242]' : '',
                  isSelected ? 'bg-white shadow-lg' : 'bg-transparent'
                ].join(' ')}
              >
                <div className={`text-sm font-medium ${isToday ? 'text-[#F5C242]' : 'text-[#333333]'}`}>
                  {format(day, 'd')}
                </div>
                {dayEvents.length > 0 && (
                  <div className="absolute bottom-2 left-2 right-2 flex gap-1">
                    {dayEvents.slice(0, 3).map((ev, i) => (
                      <div key={i} className={`w-2 h-2 rounded-full ${getEventDotColor(ev.type)}`} />
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-xs text-[#333333]/60">+{dayEvents.length - 3}</div>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <AnimatePresence>
          {selectedDate && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="mt-8 pt-6 border-t border-[#B784E3]/20"
            >
              <h3 className="text-xl font-semibold mb-4 text-[#B784E3]">
                Events on {format(selectedDate, 'MMMM d, yyyy')}
              </h3>
              <div className="space-y-3">
                {(eventsByDate[format(selectedDate, 'yyyy-MM-dd')] || []).map(event => (
                  <motion.div
                    key={event.id}
                    onClick={() => onEventClick && onEventClick(event)}
                    whileHover={{ scale: 1.01 }}
                    className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer border border-[#B784E3]/10"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-[#333333]">{event.title}</h4>
                        <p className="text-sm text-[#333333]/70 mt-1">{event.description}</p>
                        <p className="text-xs text-[#B784E3] mt-2">{event.time}</p>
                      </div>
                      <span className={[
                        'text-xs px-2 py-1 rounded-full',
                        event.type === 'worship' ? 'bg-[#F5C242]/10 text-[#F5C242]' :
                        event.type === 'fellowship' ? 'bg-[#B784E3]/10 text-[#B784E3]' :
                        'bg-[#333333]/10 text-[#333333]'
                      ].join(' ')}>
                        {event.type}
                      </span>
                    </div>
                  </motion.div>
                ))}
                {!(eventsByDate[format(selectedDate, 'yyyy-MM-dd')] || []).length && (
                  <p className="text-sm text-[#333333]/60 italic">No events scheduled.</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 pt-6 border-t border-[#B784E3]/20 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#F5C242]" />
            <span className="text-[#333333]/80">Worship</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#B784E3]" />
            <span className="text-[#333333]/80">Fellowship</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#333333]" />
            <span className="text-[#333333]/80">Ministry</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#F5C242]/70" />
            <span className="text-[#333333]/80">Community</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default EventCalendar;