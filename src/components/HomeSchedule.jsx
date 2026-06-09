import { useState, useEffect } from 'react';
import { Calendar, ChevronDown, User } from 'lucide-react';
import { getMergedSchedule, COACHES } from '../utils/scheduleEngine';

function HomeSchedule() {
  const [schedule, setSchedule] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState('2026年7月');

  useEffect(() => {
    setSchedule(getMergedSchedule(6));
  }, []);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return `${date.getFullYear()}年${date.getMonth() + 1}月`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <h3 className="text-lg font-bold text-gray-800 mb-4">每周四教练轮班</h3>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 text-gray-600">
          <Calendar className="w-4 h-4" />
          <span className="font-semibold">每周四活动: 20:00 - 22:00</span>
        </div>
        <div className="relative">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="appearance-none bg-shanda-blue text-white px-4 py-2 rounded-lg font-semibold pr-8 cursor-pointer"
          >
            <option value="2026年7月">2026年7月</option>
            <option value="2026年8月">2026年8月</option>
            <option value="2026年9月">2026年9月</option>
          </select>
          <ChevronDown className="w-4 h-4 text-white absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      <div className="space-y-4">
        {schedule.filter(item => formatDate(item.date) === selectedMonth).map((weekItem) => (
          <div key={weekItem.date} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-800">第{weekItem.weekIndex}周</span>
              <span className="text-gray-500 text-sm">{weekItem.date}</span>
            </div>
            <div className="flex space-x-2">
              {weekItem.displayCoaches.map((coach) => (
                <div key={coach} className="flex items-center space-x-1 bg-shanqing-green/10 text-shanqing-green px-3 py-1.5 rounded-lg">
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">{coach}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="text-sm text-gray-600 mb-2">教练团队</div>
        <div className="flex flex-wrap gap-1">
          {COACHES.map(coach => (
            <span key={coach} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
              {coach}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomeSchedule;
