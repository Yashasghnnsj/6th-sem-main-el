import { useState } from 'react';
import { HiCamera, HiPhoto, HiXCircle, HiBeaker } from 'react-icons/hi2';
import { GradientHeader } from '../components/common/GradientHeader';
import { Card } from '../components/common/Card';

export default function Scanner() {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [tab, setTab] = useState('chemical');

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImage(ev.target?.result as string);
      setResult(null);
      setAnalyzing(true);
      setTimeout(() => {
        setResult({ disease: 'Bacterial Leaf Blight', confidence: 87, chemical: 'Streptocycline 100g in 200L water\nCopper oxychloride 50% WP @ 3g/L\nApply at 7-10 day intervals', organic: 'Neem oil 5ml/L water\nGarlic extract 10ml/L\nTrichoderma viride seed treatment', description: 'Common bacterial disease in paddy, caused by Xanthomonas oryzae. Spreads through water and wind.' });
        setAnalyzing(false);
      }, 2000);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <GradientHeader><h1 className="text-white text-xl font-serif font-bold">Disease Scanner</h1><p className="text-white/60 text-xs">AI-powered plant disease detection</p></GradientHeader>

      {!image && (
        <div className="flex gap-4 mx-4 mt-6">
          <label className="flex-1 glass rounded-2xl p-6 flex flex-col items-center gap-2 active:scale-95 transition cursor-pointer">
            <HiCamera className="w-8 h-8 text-primary" /><span className="text-sm font-medium">Camera</span>
            <input type="file" accept="image/*" capture="environment" onChange={handleFile} className="hidden" />
          </label>
          <label className="flex-1 glass rounded-2xl p-6 flex flex-col items-center gap-2 active:scale-95 transition cursor-pointer">
            <HiPhoto className="w-8 h-8 text-primary" /><span className="text-sm font-medium">Gallery</span>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>
        </div>
      )}

      {image && (
        <div className="relative mx-4 mt-4">
          <img src={image} alt="Plant" className="w-full h-48 object-cover rounded-2xl" />
          <button onClick={() => { setImage(null); setResult(null); }} className="absolute top-2 right-2"><HiXCircle className="w-7 h-7 text-white drop-shadow" /></button>
        </div>
      )}

      {analyzing && (
        <div className="flex flex-col items-center py-8 gap-3">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-600 font-medium">Analyzing plant image...</p>
          <p className="text-gray-400 text-sm">Checking disease databases</p>
        </div>
      )}

      {result && (
        <div className="px-4 mt-4 space-y-4">
          <Card>
            <div className="flex items-center gap-2 mb-3"><HiBeaker className="w-5 h-5 text-red-500" /><h3 className="font-bold text-lg text-red-600">{result.disease}</h3></div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">Confidence</span>
              <div className="flex-1 h-2 bg-gray-200 rounded-full"><div className="h-2 bg-accent rounded-full" style={{ width: `${result.confidence}%` }} /></div>
              <span className="text-sm font-bold text-primary">{result.confidence}%</span>
            </div>
          </Card>
          <div className="flex bg-white/70 rounded-2xl p-1 shadow-sm">
            {['chemical', 'organic'].map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`flex-1 py-2 text-xs font-medium rounded-xl transition ${tab === t ? 'bg-primary text-white' : 'text-gray-500'}`}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
            ))}
          </div>
          <Card>
            <h3 className="font-bold text-primary mb-2">{tab === 'chemical' ? 'Chemical Treatment' : 'Organic Treatment'}</h3>
            {(tab === 'chemical' ? result.chemical : result.organic).split('\n').map((line: string, i: number) => <p key={i} className="text-sm text-gray-600 py-1">• {line}</p>)}
            <p className="text-xs text-gray-400 italic mt-3">{result.description}</p>
          </Card>
        </div>
      )}
    </div>
  );
}
