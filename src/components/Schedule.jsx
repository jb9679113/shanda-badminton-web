import { useState, useEffect } from 'react';
import { Calendar, RefreshCw, User, UserCheck, UserX, ArrowRight, AlertCircle } from 'lucide-react';
import { getMergedSchedule, swapCoach, resetWeek, resetAllOverrides, COACHES } from '../utils/scheduleEngine';
function Schedule() {
 const [schedule, setSchedule] = useState([]);
 const [showResetConfirm, setShowResetConfirm] = useState(false);
 useEffect(() => {
 loadSchedule();
 }, []);
 const loadSchedule = () => {
 setSchedule(getMergedSchedule(24));
 };
 const handleSwap = (date, originalCoach, replacementCoach) => {
 swapCoach(date, originalCoach, replacementCoach);
 loadSchedule();
 };
 const handleResetWeek = (date) => {
 resetWeek(date);
 loadSchedule();
 };
 const handleResetAll = () => {
 resetAllOverrides();
 loadSchedule();
 setShowResetConfirm(false);
 };
 const formatDate = (dateStr) => {
 const date = new Date(dateStr);
 const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
 const month = date.getMonth() + 1;
 const day = date.getDate();
 const weekday = weekdays[date.getDay()];
 return `${month}月${day}日 ${weekday}`;
 };
 const isTodayOrPast = (dateStr) => {
 const today = new Date();
 today.setHours(0, 0, 0, 0);
 const scheduleDate = new Date(dateStr);
 return scheduleDate <= today;
 };
 const findReplacedCoach = (weekItem, currentCoach) => {
 if (!weekItem.isModified)
 return null;
 const originalIndex = weekItem.baseCoaches.indexOf(currentCoach);
 if (originalIndex === -1) {
 return currentCoach;
 }
 return null;
 };
 return (<div>
 <div className="mb-8">
 <div className="flex items-center justify-between">
 <div>
 <h2 className="text-2xl font-bold text-gray-800 mb-2">教练轮班排班表</h2>
 <p className="text-gray-600">每周四晚 20:00-22:00 | 5位校友教练轮流执教</p>
 </div>
 <button onClick={() => setShowResetConfirm(true)} className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors">
 <RefreshCw className="w-4 h-4"/>
 <span>重置所有调班</span>
 </button>
 </div>
 </div>

 <div className="bg-white rounded-xl shadow-md overflow-hidden">
 <div className="bg-gradient-to-r from-shanda-blue to-blue-600 px-6 py-4">
 <div className="flex items-center space-x-2 text-white">
 <Calendar className="w-5 h-5"/>
 <span className="font-semibold">2026年7月起教练排班表</span>
 </div>
 <p className="text-blue-100 text-sm mt-1">每次活动安排3位教练执教，采用队列循环法确保公平轮空</p>
 </div>

 <div className="divide-y divide-gray-100">
 {schedule.map((weekItem) => (<div key={weekItem.date} className={`p-6 hover:bg-gray-50 transition-colors ${isTodayOrPast(weekItem.date) ? 'opacity-70' : ''}`}>
 <div className="flex items-center justify-between mb-4">
 <div className="flex items-center space-x-4">
 <div className="bg-shanqing-green/10 text-shanqing-green px-3 py-1 rounded-full font-semibold">
 第 {weekItem.weekIndex} 周
 </div>
 <div className="flex items-center space-x-2 text-gray-700">
 <Calendar className="w-4 h-4"/>
 <span className="font-medium">{formatDate(weekItem.date)}</span>
 </div>
 </div>
 {weekItem.isModified && (<button onClick={() => handleResetWeek(weekItem.date)} className="flex items-center space-x-1 text-amber-600 hover:text-amber-700 text-sm">
 <RefreshCw className="w-3 h-3"/>
 <span>恢复本周排班</span>
 </button>)}
 </div>

 <div className="flex flex-wrap gap-4">
 <div className="flex-1">
 <div className="flex items-center space-x-2 mb-3">
 <UserCheck className="w-4 h-4 text-shanqing-green"/>
 <span className="font-semibold text-gray-700">执教教练</span>
 </div>
 <div className="flex flex-wrap gap-3">
 {weekItem.displayCoaches.map((coach, index) => {
 const replaced = findReplacedCoach(weekItem, coach);
 const originalIndex = weekItem.baseCoaches.indexOf(coach);
 const isOriginal = originalIndex !== -1;
 return (<div key={`${weekItem.date}-${coach}-${index}`} className="relative">
 <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${isOriginal
 ? 'bg-shanqing-green/10 text-shanqing-green'
 : 'bg-amber-100 text-amber-700'}`}>
 <User className="w-4 h-4"/>
 <span className="font-medium">{coach}</span>
 {replaced && (<span className="text-xs font-semibold">(替)</span>)}
 </div>
 {!isTodayOrPast(weekItem.date) && (<div className="absolute -bottom-1 -right-1">
 <select onChange={(e) => {
 const replacement = e.target.value;
 if (replacement && replacement !== coach) {
 handleSwap(weekItem.date, coach, replacement);
 }
 }} defaultValue="" className="appearance-none bg-white border border-gray-300 rounded-md px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-shanda-blue">
 <option value="">换</option>
 {weekItem.restCoaches.filter(c => c !== coach).map(c => (<option key={c} value={c}>{c}</option>))}
 </select>
 </div>)}
 </div>);
 })}
 </div>
 </div>

 <ArrowRight className="w-4 h-4 text-gray-300 self-center hidden md:block"/>

 <div className="flex-1">
 <div className="flex items-center space-x-2 mb-3">
 <UserX className="w-4 h-4 text-gray-400"/>
 <span className="font-semibold text-gray-700">休息教练</span>
 </div>
 <div className="flex flex-wrap gap-2">
 {weekItem.restCoaches.map((coach) => (<div key={coach} className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-500">
 <User className="w-4 h-4"/>
 <span className="font-medium">{coach}</span>
 </div>))}
 </div>
 </div>
 </div>

 {weekItem.isModified && (<div className="mt-4 flex items-center space-x-2 text-amber-600">
 <AlertCircle className="w-4 h-4"/>
 <span className="text-sm">本周排班已调整，仅对当周生效</span>
 </div>)}
 </div>))}
 </div>
 </div>

 <div className="mt-8 p-6 bg-blue-50 rounded-xl">
 <h3 className="font-semibold text-gray-800 mb-3">教练团队</h3>
 <div className="flex flex-wrap gap-2">
 {COACHES.map(coach => (<span key={coach} className="px-3 py-1 bg-white rounded-full text-gray-700 shadow-sm">
 {coach}
 </span>))}
 </div>
 <p className="mt-4 text-sm text-gray-600">
 <strong>排班规则：</strong>每次活动安排3位教练执教，采用"本周最后一位教练作为下周第一位教练"的步进循环逻辑（每周起始索引+2），确保公平轮空。
 </p>
 </div>

 {showResetConfirm && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
 <div className="bg-white rounded-xl p-6 max-w-md mx-4 shadow-xl">
 <h3 className="text-xl font-bold text-gray-800 mb-2">确认重置</h3>
 <p className="text-gray-600 mb-6">确定要重置所有手动调整的排班吗？此操作将恢复原始算法生成的排班表。</p>
 <div className="flex space-x-4">
 <button onClick={() => setShowResetConfirm(false)} className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors">
 取消
 </button>
 <button onClick={handleResetAll} className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors">
 确认重置
 </button>
 </div>
 </div>
 </div>)}
 </div>);
}
export default Schedule;
