import { useState } from 'react';
import { GradientHeader } from '../components/common/GradientHeader';
import { Card } from '../components/common/Card';
import { mspData, crops } from '../data/crops';

const costBreakdown = { seeds: 2500, fertilizer: 4500, pesticides: 2000, labor: 8000, irrigation: 3000, machinery: 3500, miscellaneous: 1500 };

export default function Economics() {
  const [crop, setCrop] = useState('Paddy');
  const [area, setArea] = useState(1);
  const msp = mspData[crop as keyof typeof mspData] || 2000;
  const yieldPerAcre = crops.find((c) => c.name === crop)?.yield ? parseFloat(crops.find((c) => c.name === crop)!.yield.split('–')[0]) * 0.4 : 1.2;
  const totalCost = Object.values(costBreakdown).reduce((a, b) => a + b, 0) * area;
  const revenue = yieldPerAcre * msp * area;
  const profit = revenue - totalCost;

  return (
    <div>
      <GradientHeader><h1 className="text-white text-xl font-serif font-bold">Economics Calculator</h1><p className="text-white/60 text-xs">Cost of cultivation analysis</p></GradientHeader>
      <div className="flex gap-2 px-4 mt-3 overflow-x-auto pb-1">
        {Object.keys(mspData).map((c) => (
          <button key={c} onClick={() => setCrop(c)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${crop === c ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}>{c}</button>
        ))}
      </div>
      <div className="px-4 mt-3">
        <input type="range" min={0.5} max={10} step={0.5} value={area} onChange={(e) => setArea(parseFloat(e.target.value))}
          className="w-full accent-primary" />
        <p className="text-sm text-gray-500 text-center mt-1">{area} acres</p>
      </div>
      <div className="px-4 mt-4 space-y-4">
        <div className="flex gap-3">
          <Card className="flex-1 text-center"><p className="text-lg font-bold text-primary">₹{totalCost.toLocaleString()}</p><p className="text-xs text-gray-500">Total Cost</p></Card>
          <Card className="flex-1 text-center"><p className="text-lg font-bold text-primary">₹{revenue.toLocaleString()}</p><p className="text-xs text-gray-500">Revenue</p></Card>
          <Card className="flex-1 text-center"><p className={`text-lg font-bold ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>₹{profit.toLocaleString()}</p><p className="text-xs text-gray-500">Profit</p></Card>
        </div>
        <Card><h3 className="font-bold text-primary mb-3">Cost Breakdown</h3>{Object.entries(costBreakdown).map(([key, val]) => (
          <div key={key} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
            <span className="text-sm text-gray-500 capitalize">{key}</span><span className="text-sm font-medium text-gray-800">₹{(val * area).toLocaleString()}</span>
          </div>
        ))}</Card>
        <Card><h3 className="font-bold text-primary mb-2">MSP</h3><p className="text-2xl font-bold text-primary">₹{msp}/quintal</p></Card>
      </div>
    </div>
  );
}
