import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HiCheckCircle } from 'react-icons/hi2';
import { GradientHeader } from '../components/common/GradientHeader';
import { Card } from '../components/common/Card';

const crops = ['Paddy', 'Ragi', 'Maize', 'Sugarcane', 'Groundnut', 'Cotton', 'Jowar', 'Tur', 'Greengram', 'Potato'];
const phases = ['Sowing', 'Growing', 'Flowering', 'Harvesting', 'Fallow'];

export default function DailyLog() {
  const location = useLocation();
  const nav = useNavigate();
  const state = location.state as any;
  const isStart = state?.mode === 'start';
  const [crop, setCrop] = useState('');
  const [area, setArea] = useState('');
  const [loc, setLoc] = useState('');
  const [phase, setPhase] = useState('Sowing');
  const [notes, setNotes] = useState('');
  const [saved, setSaved] = useState(false);

  const submit = () => {
    if (isStart && (!crop || !area)) return;
    setSaved(true);
    setTimeout(() => nav('/cultivation'), 1000);
  };

  if (saved) return <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-3"><HiCheckCircle className="w-12 h-12 text-accent" /><p className="text-lg font-medium text-primary">Saved successfully!</p></div>;

  return (
    <div>
      <GradientHeader><h1 className="text-white text-xl font-serif font-bold">{isStart ? 'Start Cultivation' : 'Daily Log'}</h1><p className="text-white/60 text-xs">{isStart ? 'Register a new farm' : 'Update farm activity'}</p></GradientHeader>
      <div className="px-4 mt-4">
        <Card>
          {isStart && (
            <><p className="text-sm font-medium text-primary mb-2">Select Crop</p>
              <div className="flex flex-wrap gap-2 mb-4">{crops.map((c) => (
                <button key={c} onClick={() => setCrop(c)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${crop === c ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}>{c}</button>
              ))}</div>
            </>
          )}
          {!isStart && (
            <><p className="text-sm font-medium text-primary mb-2">Phase</p>
              <div className="flex flex-wrap gap-2 mb-4">{phases.map((p) => (
                <button key={p} onClick={() => setPhase(p)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${phase === p ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}>{p}</button>
              ))}</div>
            </>
          )}
          <input placeholder="Area (acres)" value={area} onChange={(e) => setArea(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 mb-3 outline-none focus:border-accent text-sm" />
          <input placeholder="Location / City" value={loc} onChange={(e) => setLoc(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 mb-3 outline-none focus:border-accent text-sm" />
          <textarea placeholder="Notes / Observations" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 mb-4 outline-none focus:border-accent text-sm resize-none" />
          <button onClick={submit} className="w-full py-3 rounded-xl bg-accent text-black font-medium active:scale-[0.98] transition">
            {isStart ? 'Start Cultivation' : 'Save Log'}
          </button>
        </Card>
      </div>
    </div>
  );
}
