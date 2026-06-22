import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiArrowRightOnRectangle, HiLanguage, HiBell, HiServer } from 'react-icons/hi2';
import { useAuthStore } from '../store/authStore';
import { GradientHeader } from '../components/common/GradientHeader';
import { Card } from '../components/common/Card';

export default function Settings() {
  const storeLogout = useAuthStore((s) => s.logout);
  const [lang, setLang] = useState('en');
  const [notifications, setNotifications] = useState(true);
  const [provider, setProvider] = useState('openrouter');

  return (
    <div>
      <GradientHeader><h1 className="text-white text-xl font-serif font-bold">Settings</h1></GradientHeader>
      <div className="px-4 mt-4 space-y-4">
        <Card>
          <h3 className="font-bold text-primary mb-3">Language & Region</h3>
          <div className="flex justify-between items-center py-2"><div className="flex items-center gap-2"><HiLanguage className="w-5 h-5 text-primary" /><span className="text-sm text-gray-700">Language</span></div>
            <button onClick={() => setLang(lang === 'en' ? 'kn' : 'en')} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{lang === 'en' ? 'English' : 'ಕನ್ನಡ'}</button></div>
        </Card>
        <Card>
          <h3 className="font-bold text-primary mb-3">Notifications</h3>
          <div className="flex justify-between items-center"><div className="flex items-center gap-2"><HiBell className="w-5 h-5 text-primary" /><span className="text-sm text-gray-700">Push Notifications</span></div>
            <button onClick={() => setNotifications(!notifications)} className={`w-12 h-6 rounded-full transition ${notifications ? 'bg-accent' : 'bg-gray-300'} relative`}>
              <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow transition ${notifications ? 'left-6' : 'left-0.5'}`} /></button></div>
        </Card>
        <Card>
          <h3 className="font-bold text-primary mb-3">AI Provider</h3>
          <div className="flex justify-between items-center"><div className="flex items-center gap-2"><HiServer className="w-5 h-5 text-primary" /><span className="text-sm text-gray-700">LLM Provider</span></div>
            <button onClick={() => setProvider(provider === 'openrouter' ? 'ollama' : 'openrouter')} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{provider}</button></div>
        </Card>
        <Card>
          <h3 className="font-bold text-primary mb-3">Account</h3>
          <button onClick={() => { storeLogout(); }} className="w-full py-3 rounded-xl bg-red-500 text-white font-medium flex items-center justify-center gap-2 active:scale-[0.98] transition">
            <HiArrowRightOnRectangle className="w-5 h-5" /> Logout
          </button>
        </Card>
      </div>
    </div>
  );
}
