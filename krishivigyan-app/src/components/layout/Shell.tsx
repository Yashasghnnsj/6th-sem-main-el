import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiHome, HiBookOpen, HiChatBubbleLeftRight, HiArrowTrendingUp, HiEllipsisHorizontalCircle } from 'react-icons/hi2';

const tabs = [
  { path: '/dashboard', icon: HiHome, label: 'Home' },
  { path: '/crops', icon: HiBookOpen, label: 'Crops' },
  { path: '/vani', icon: HiChatBubbleLeftRight, label: 'Vani AI' },
  { path: '/market', icon: HiArrowTrendingUp, label: 'Market' },
  { path: '/more', icon: HiEllipsisHorizontalCircle, label: 'More' },
];

export default function Shell() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 px-4 pt-6 pb-28 overflow-y-auto">
        <motion.div key={location.pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }}>
          <Outlet />
        </motion.div>
      </main>
      <nav className="fixed bottom-4 left-4 right-4 glass-strong rounded-3xl shadow-lg flex justify-around items-center h-16 z-50 max-w-md mx-auto">
        {tabs.map(({ path, icon: Icon, label }) => (
          <button key={path} onClick={() => navigate(path)}
            className={`flex flex-col items-center justify-center flex-1 py-1.5 relative ${location.pathname === path ? 'text-primary' : 'text-gray-400'}`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-[10px] font-medium mt-0.5">{label}</span>
            {location.pathname === path && <motion.div layoutId="tab-indicator" className="absolute -top-1 w-8 h-1 bg-primary rounded-full" />}
          </button>
        ))}
      </nav>
    </div>
  );
}
