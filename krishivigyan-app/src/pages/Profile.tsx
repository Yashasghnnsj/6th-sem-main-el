import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiPencil, HiArrowRightOnRectangle, HiUser } from 'react-icons/hi2';
import { useAuthStore } from '../store/authStore';
import { GradientHeader } from '../components/common/GradientHeader';
import { Card } from '../components/common/Card';

export default function Profile() {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const logout = useAuthStore((s) => s.logout);
  const nav = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [district, setDistrict] = useState(user?.district || '');

  const save = () => {
    setUser({ ...user!, name, phone, district });
    setEditing(false);
  };

  return (
    <div>
      <GradientHeader className="text-center"><div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2"><HiUser className="w-8 h-8 text-white" /></div>
        <h1 className="text-white text-xl font-serif font-bold">{user?.name}</h1><p className="text-white/60 text-xs">{user?.email}</p>
      </GradientHeader>
      <div className="px-4 mt-4 space-y-4">
        <Card>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100"><span className="text-sm text-gray-500">Email</span><span className="text-sm font-medium text-gray-800">{user?.email}</span></div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500">Phone</span>
              {editing ? <input value={phone} onChange={(e) => setPhone(e.target.value)} className="text-right text-sm bg-gray-100 px-2 py-1 rounded-lg" /> : <span className="text-sm font-medium text-gray-800">{user?.phone || '--'}</span>}
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500">District</span>
              {editing ? <input value={district} onChange={(e) => setDistrict(e.target.value)} className="text-right text-sm bg-gray-100 px-2 py-1 rounded-lg" /> : <span className="text-sm font-medium text-gray-800">{user?.district || '--'}</span>}
            </div>
            <div className="flex justify-between py-2"><span className="text-sm text-gray-500">Role</span><span className="text-sm font-medium text-gray-800">farmer</span></div>
          </div>
          {editing ? (
            <div className="flex gap-3 mt-4"><button onClick={() => setEditing(false)} className="flex-1 py-2 rounded-xl bg-gray-200 text-gray-700 text-sm font-medium">Cancel</button>
              <button onClick={save} className="flex-1 py-2 rounded-xl bg-primary text-white text-sm font-medium">Save</button></div>
          ) : (
            <button onClick={() => setEditing(true)} className="w-full mt-4 py-2.5 rounded-xl bg-primary text-white text-sm font-medium flex items-center justify-center gap-2"><HiPencil className="w-4 h-4" /> Edit Profile</button>
          )}
        </Card>
        <button onClick={() => { logout(); nav('/login'); }} className="w-full py-3 rounded-xl border border-red-200 text-red-500 font-medium flex items-center justify-center gap-2 active:scale-[0.98] transition">
          <HiArrowRightOnRectangle className="w-5 h-5" /> Logout
        </button>
      </div>
    </div>
  );
}
