import { useNavigate } from 'react-router-dom';
import { HiMap, HiCamera, HiCalculator, HiArrowTrendingUp, HiCalendar, HiCog6Tooth, HiUserCircle, HiShieldCheck } from 'react-icons/hi2';
import { GradientHeader } from '../components/common/GradientHeader';

const items = [
  { label: 'Land Analyzer', icon: HiMap, to: '/land-analyzer', color: 'text-amber-700' },
  { label: 'Disease Scanner', icon: HiCamera, to: '/scanner', color: 'text-red-500' },
  { label: 'Economics', icon: HiCalculator, to: '/economics', color: 'text-secondary' },
  { label: 'Forecast', icon: HiArrowTrendingUp, to: '/forecast', color: 'text-purple-600' },
  { label: 'Cultivation', icon: HiCalendar, to: '/cultivation', color: 'text-green-600' },
  { label: 'Settings', icon: HiCog6Tooth, to: '/settings', color: 'text-gray-500' },
  { label: 'Profile', icon: HiUserCircle, to: '/profile', color: 'text-primary' },
  { label: 'Admin', icon: HiShieldCheck, to: '/admin', color: 'text-secondary' },
];

export default function More() {
  const nav = useNavigate();

  return (
    <div>
      <GradientHeader><h1 className="text-white text-xl font-serif font-bold">More Features</h1><p className="text-white/60 text-xs">Explore all tools</p></GradientHeader>
      <div className="grid grid-cols-2 gap-3 px-4 mt-4">
        {items.map((item) => (
          <button key={item.label} onClick={() => nav(item.to)}
            className="glass rounded-2xl p-5 flex flex-col items-center active:scale-95 transition">
            <item.icon className={`w-7 h-7 ${item.color} mb-1`} />
            <span className="text-sm font-medium text-gray-700">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
