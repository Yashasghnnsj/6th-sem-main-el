import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiMap, HiCamera, HiChartBar, HiChatBubbleLeftRight, HiUserCircle, HiBookOpen } from 'react-icons/hi2';
import { useAuthStore } from '../store/authStore';
import { fetchWeather } from '../services/api';
import { GradientHeader } from '../components/common/GradientHeader';
import { Card } from '../components/common/Card';

const quickActions = [
  { label: 'Land Analyzer', icon: HiMap, to: '/land-analyzer', color: 'text-amber-700' },
  { label: 'Crop Hub', icon: HiBookOpen, to: '/crops', color: 'text-primary' },
  { label: 'Vani AI', icon: HiChatBubbleLeftRight, to: '/vani', color: 'text-teal-600' },
  { label: 'Scanner', icon: HiCamera, to: '/scanner', color: 'text-red-500' },
  { label: 'Market', icon: HiChartBar, to: '/market', color: 'text-purple-600' },
  { label: 'Profile', icon: HiUserCircle, to: '/profile', color: 'text-secondary' },
];

export default function Dashboard() {
  const nav = useNavigate();
  const user = useAuthStore((s) => s.user);
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    fetchWeather(12.97, 77.59).then(setWeather).catch(() => setWeather({ temperature: 28, humidity: 65, rainfall: 0 }));
  }, []);

  return (
    <div>
      <GradientHeader>
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-white text-xl font-serif font-bold">Namaskara, {user?.name?.split(' ')[0] || 'Farmer'}</h1>
            <p className="text-white/70 text-sm">Kharif 2026</p>
          </div>
          {weather && (
            <div className="flex gap-2"><span className="bg-white/20 rounded-full px-3 py-1 text-white text-xs">{weather.temperature}°C</span><span className="bg-white/20 rounded-full px-3 py-1 text-white text-xs">{weather.humidity}%</span></div>
          )}
        </div>
      </GradientHeader>

      <div className="grid grid-cols-3 gap-3 mt-4">
        {quickActions.map(({ label, icon: Icon, to, color }) => (
          <button key={label} onClick={() => nav(to)}
            className="glass rounded-2xl p-4 flex flex-col items-center shadow-sm active:scale-95 transition">
            <Icon className={`w-7 h-7 ${color} mb-1`} />
            <span className="text-xs font-medium text-gray-700">{label}</span>
          </button>
        ))}
      </div>

      <Card className="mt-5">
        <h2 className="font-semibold text-gray-800 mb-3">Quick Stats</h2>
        <div className="flex justify-around text-center">
          <div><p className="text-2xl font-bold text-primary">286</p><p className="text-xs text-gray-500">Cities</p></div>
          <div className="w-px bg-gray-200" />
          <div><p className="text-2xl font-bold text-primary">12</p><p className="text-xs text-gray-500">Crops</p></div>
          <div className="w-px bg-gray-200" />
          <div><p className="text-2xl font-bold text-primary">33</p><p className="text-xs text-gray-500">Districts</p></div>
        </div>
      </Card>
    </div>
  );
}
