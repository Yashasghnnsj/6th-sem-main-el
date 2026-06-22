import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiPlusCircle } from 'react-icons/hi2';
import { GradientHeader } from '../components/common/GradientHeader';
import { Card } from '../components/common/Card';

const mockFarms = [
  { id: 1, crop: 'Paddy', location: 'Mandya', area: 2.5, phase: 'Growing', planted: '2026-05-15', yield_pred: '3.2 tons/ha' },
  { id: 2, crop: 'Ragi', location: 'Tumkur', area: 1.2, phase: 'Sowing', planted: '2026-06-10', yield_pred: '2.0 tons/ha' },
];

const phaseColors: Record<string, string> = { Sowing: 'text-blue-600 bg-blue-100', Growing: 'text-green-600 bg-green-100', Flowering: 'text-amber-600 bg-amber-100', Harvesting: 'text-red-600 bg-red-100' };

export default function CultivationDashboard() {
  const nav = useNavigate();
  const [farms] = useState(mockFarms);

  return (
    <div>
      <GradientHeader><h1 className="text-white text-xl font-serif font-bold">Cultivation Tracker</h1><p className="text-white/60 text-xs">Manage your farms</p></GradientHeader>
      <button onClick={() => nav('/daily-log', { state: { mode: 'start' } })}
        className="mx-4 mt-4 w-[calc(100%-2rem)] py-3 rounded-xl bg-accent text-black font-medium flex items-center justify-center gap-2 active:scale-[0.98] transition">
        <HiPlusCircle className="w-5 h-5" /> Start New Cultivation
      </button>
      <div className="px-4 mt-4 space-y-3">
        {farms.map((f) => (
          <Card key={f.id}>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-primary">{f.crop}</h3>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${phaseColors[f.phase] || 'bg-gray-100 text-gray-600'}`}>{f.phase}</span>
            </div>
            <p className="text-xs text-gray-500">📍 {f.location}</p>
            <p className="text-xs text-gray-500">📅 Planted: {f.planted}</p>
            <p className="text-xs text-gray-500">📐 Area: {f.area} acres</p>
            <p className="text-xs text-accent font-medium mt-1">📊 Predicted: {f.yield_pred}</p>
            <button onClick={() => nav('/daily-log', { state: { mode: 'log', farmId: f.id } })}
              className="w-full mt-3 py-2 rounded-xl bg-primary/10 text-primary text-xs font-medium active:scale-[0.98] transition">Add Daily Log</button>
          </Card>
        ))}
        {farms.length === 0 && <Card className="text-center py-8 text-gray-400"><p>No farms yet. Start a new cultivation!</p></Card>}
      </div>
    </div>
  );
}
