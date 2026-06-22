import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const nav = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) return;
    login({ name: email.split('@')[0], email }, 'token-' + Date.now());
    nav('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-6 gradient-primary">
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
        <h1 className="text-2xl font-serif font-bold text-primary mb-1">KrishiVigyan AI</h1>
        <p className="text-gray-500 mb-8 text-sm">Smart Farming for Karnataka</p>
        <input placeholder="Email / Phone" value={email} onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 mb-4 outline-none focus:border-accent" />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 mb-6 outline-none focus:border-accent" />
        <button onClick={handleLogin}
          className="w-full py-3 rounded-xl bg-accent text-black font-semibold shadow-lg hover:bg-accent/90 transition">
          Login
        </button>
        <div className="flex justify-between mt-4 text-sm">
          <Link to="/signup" className="text-primary font-medium">Create Account</Link>
          <button className="text-gray-500">Forgot Password?</button>
        </div>
      </motion.div>
    </div>
  );
}
