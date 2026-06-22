import { useState } from 'react';
import { HiArrowRight, HiArrowPath } from 'react-icons/hi2';
import { GradientHeader } from '../components/common/GradientHeader';
import { Card } from '../components/common/Card';
import { crops, soilTypes } from '../data/crops';

export default function LandAnalyzer() {
  const [step, setStep] = useState(1);
  const [city, setCity] = useState('');
  const [soilType, setSoilType] = useState('');
  const [nitrogen, setNitrogen] = useState('');
  const [ph, setPh] = useState('');
  const [results, setResults] = useState<any>(null);

  const analyze = () => {
    const scored = crops.map((c) => {
      let score = 60;
      if (c.soil_type.includes(soilType)) score += 20;
      if (c.water === 'Low') score += 10;
      if (c.temperature_range) score += 5;
      return { name: c.name, score: Math.min(score + Math.floor(Math.random() * 10), 98), reason: `Suitable for ${soilType} soil in ${city || 'Karnataka'} climate` };
    }).sort((a, b) => b.score - a.score).slice(0, 6);
    setResults({ suitable_crops: scored, climate: { temperature: '28°C', humidity: '65%', rainfall: '850mm' }, soil: { type: soilType, N: nitrogen || 'medium', pH: ph || '6.5' } });
    setStep(3);
  };

  return (
    <div>
      <GradientHeader><h1 className="text-white text-xl font-serif font-bold">Land Analyzer</h1><p className="text-white/60 text-xs">Multi-step soil & crop diagnostic</p></GradientHeader>

      <div className="flex justify-center gap-3 my-4">
        {[1, 2, 3].map((s) => (
          <div key={s} className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition ${step >= s ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>{s}</div>
        ))}
      </div>

      {step === 1 && (
        <Card className="mx-4">
          <h3 className="font-bold text-primary mb-3">Location & Soil</h3>
          <input placeholder="City in Karnataka" value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 mb-3 outline-none focus:border-accent text-sm" />
          <p className="text-sm text-gray-500 mb-2">Soil Type</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {soilTypes.map((s) => (
              <button key={s} onClick={() => setSoilType(s)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${soilType === s ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}>{s}</button>
            ))}
          </div>
          <button onClick={() => setStep(2)} className="w-full py-3 rounded-xl bg-primary text-white font-medium flex items-center justify-center gap-2 active:scale-[0.98] transition">
            Next <HiArrowRight className="w-4 h-4" />
          </button>
        </Card>
      )}

      {step === 2 && (
        <Card className="mx-4">
          <h3 className="font-bold text-primary mb-3">Soil Nutrients</h3>
          <input placeholder="Nitrogen (N) kg/ha" value={nitrogen} onChange={(e) => setNitrogen(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 mb-3 outline-none focus:border-accent text-sm" />
          <input placeholder="Soil pH (0-14)" value={ph} onChange={(e) => setPh(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 mb-4 outline-none focus:border-accent text-sm" />
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl bg-gray-200 text-gray-700 font-medium active:scale-[0.98] transition">Back</button>
            <button onClick={analyze} className="flex-1 py-3 rounded-xl bg-primary text-white font-medium active:scale-[0.98] transition">Analyze</button>
          </div>
        </Card>
      )}

      {step === 3 && results && (
        <div className="px-4 space-y-4">
          <Card><h3 className="font-bold text-primary mb-2">Climate</h3><p className="text-sm text-gray-600">Temperature: {results.climate.temperature}<br />Humidity: {results.climate.humidity}<br />Rainfall: {results.climate.rainfall}</p></Card>
          <Card><h3 className="font-bold text-primary mb-2">Soil Analysis</h3><p className="text-sm text-gray-600">Type: {results.soil.type}<br />Nitrogen: {results.soil.N}<br />pH: {results.soil.pH}</p></Card>
          <Card>
            <h3 className="font-bold text-primary mb-3">Recommended Crops</h3>
            {results.suitable_crops.map((c: any, i: number) => (
              <div key={i} className="py-3 border-b border-gray-100 last:border-0">
                <div className="flex justify-between items-center"><p className="font-medium text-gray-800">{c.name}</p><span className="text-sm font-bold text-primary">{c.score}/100</span></div>
                <div className="w-full h-1.5 bg-gray-200 rounded-full mt-1"><div className="h-1.5 bg-primary rounded-full" style={{ width: `${c.score}%` }} /></div>
                <p className="text-xs text-gray-500 mt-1">{c.reason}</p>
              </div>
            ))}
          </Card>
          <button onClick={() => { setStep(1); setResults(null); }} className="w-full py-3 rounded-xl bg-primary text-white font-medium flex items-center justify-center gap-2 mb-6 active:scale-[0.98] transition">
            <HiArrowPath className="w-4 h-4" /> New Analysis
          </button>
        </div>
      )}
    </div>
  );
}
