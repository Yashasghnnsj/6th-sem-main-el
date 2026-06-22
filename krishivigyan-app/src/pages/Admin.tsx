import { useState, useEffect } from 'react';
import { HiUsers, HiHome, HiDocumentText, HiHeart } from 'react-icons/hi2';
import { GradientHeader } from '../components/common/GradientHeader';
import { Card } from '../components/common/Card';

const mockUsers = [
  { id: 1, name: 'Ramesh S.', email: 'ramesh@example.com', role: 'farmer' },
  { id: 2, name: 'Lakshmi Devi', email: 'lakshmi@example.com', role: 'farmer' },
  { id: 3, name: 'Admin User', email: 'admin@krishivigyan.in', role: 'admin' },
];

export default function Admin() {
  return (
    <div>
      <GradientHeader><h1 className="text-white text-xl font-serif font-bold">Admin Dashboard</h1><p className="text-white/60 text-xs">System overview</p></GradientHeader>
      <div className="grid grid-cols-2 gap-3 px-4 -mt-3">
        {[{ label: 'Users', value: '1,247', icon: HiUsers, color: 'text-blue-500' }, { label: 'Farms', value: '892', icon: HiHome, color: 'text-green-500' },   { label: 'Crops', value: '12', icon: HiDocumentText, color: 'text-accent' }, { label: 'Sessions', value: '63', icon: HiHeart, color: 'text-secondary' }].map((s, i) => (
          <Card key={i} className="text-center"><s.icon className={`w-6 h-6 ${s.color} mx-auto mb-1`} /><p className="text-xl font-bold text-primary">{s.value}</p><p className="text-xs text-gray-500">{s.label}</p></Card>
        ))}
      </div>
      <div className="px-4 mt-4">
        <h3 className="font-bold text-primary mb-3">Registered Users</h3>
        <div className="space-y-2">
          {mockUsers.map((u) => (
            <Card key={u.id} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center"><HiUsers className="w-5 h-5 text-primary" /></div>
              <div className="flex-1"><p className="text-sm font-medium text-gray-800">{u.name}</p><p className="text-xs text-gray-500">{u.email}</p></div>
              <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent text-[10px] font-medium">{u.role}</span>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
