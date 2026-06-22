import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';

export default function Signup() {
  const nav = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', district: '' });

  const handleSignup = () => {
    if (!form.name || !form.email || !form.password) return;
    login({ name: form.name, email: form.email, phone: form.phone, district: form.district }, 'token-' + Date.now());
    nav('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-6 bg-primary-dark">
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
        <h1 className="text-2xl font-serif font-bold text-primary mb-1">Create Account</h1>
        <p className="text-gray-500 mb-6 text-sm">Join KrishiVigyan AI</p>
        {['name', 'email', 'phone', 'password', 'district'].map((f) => (
          <input key={f} type={f === 'password' ? 'password' : 'text'} placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
            value={form[f as keyof typeof form]} onChange={(e) => setForm({ ...form, [f]: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 mb-3 outline-none focus:border-accent" />
        ))}
        <button onClick={handleSignup}
          className="w-full py-3 rounded-xl bg-accent text-black font-semibold shadow-lg hover:bg-accent/90 transition">
          Sign Up
        </button>
        <div className="text-center mt-4 text-sm">
          <Link to="/login" className="text-primary font-medium">Already have an account? Login</Link>
        </div>
      </motion.div>
    </div>
  );
}
