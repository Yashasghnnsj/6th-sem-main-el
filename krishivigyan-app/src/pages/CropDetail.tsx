import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HiChatBubbleLeftRight } from 'react-icons/hi2';
import { crops } from '../data/crops';
import { getDiseaseRisk, getSimulatedWeather } from '../services/api';
import { Card } from '../components/common/Card';

export default function CropDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const crop = crops.find((c) => c.id === Number(id));
  const [tab, setTab] = useState('overview');
  const [weather] = useState(getSimulatedWeather());

  if (!crop) return <div className="p-4 text-gray-500">Crop not found</div>;

  const InfoRow = ({ label, value }: { label: string; value: string | number }) => (
    <div className="flex justify-between py-2 border-b border-gray-100"><span className="text-gray-500 text-sm">{label}</span><span className="font-medium text-gray-800 text-sm">{value || '--'}</span></div>
  );

  return (
    <div>
      <div className="gradient-primary pt-8 pb-6 px-5 rounded-b-[40px] text-center">
        <p className="text-4xl mb-2">{['🌾','🌾','🌽','🎋','🥜','🌿','🌾','🫘','🫘','🥔','🍅','☕'][crop.id-1]}</p>
        <h1 className="text-white text-xl font-serif font-bold">{crop.name}</h1>
        <p className="text-white/70 text-sm italic">{crop.scientific}</p>
      </div>

      <div className="flex bg-white/70 rounded-2xl mx-4 -mt-3 p-1 shadow-sm">
        {['overview','disease','lifecycle','market'].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 py-2 text-xs font-medium rounded-xl transition ${tab === t ? 'bg-primary text-white' : 'text-gray-500'}`}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="px-4 mt-4 space-y-4">
        {tab === 'overview' && (
          <Card>
            <h3 className="font-bold text-primary mb-3">Basic Info</h3>
            <InfoRow label="Variety" value={crop.variety} />
            <InfoRow label="Region" value={crop.region} />
            <InfoRow label="Cycle" value={crop.cycle} />
            <InfoRow label="Water Need" value={crop.water} />
            <InfoRow label="Yield" value={crop.yield} />
            <InfoRow label="Soil Type" value={crop.soil_type} />
            <InfoRow label="Temp Range" value={crop.temperature_range} />
          </Card>
        )}

        {tab === 'disease' && (
          <Card>
            <h3 className="font-bold text-primary mb-3">Disease Risks</h3>
            {getDiseaseRisk(crop.name, weather).map((d: any, i: number) => (
              <div key={i} className="py-3 border-b border-gray-100 last:border-0">
                <div className="flex justify-between items-center">
                  <p className="font-medium text-gray-800">{d.disease_name}</p>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${d.risk === 'High' ? 'bg-red-100 text-red-600' : d.risk === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'}`}>{d.risk}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Symptoms: {d.symptoms}</p>
                <p className="text-xs text-gray-500">Treatment: {d.treatment}</p>
              </div>
            ))}
            {crop.diseases.slice(0, 3).map((d: any, i: number) => (
              <div key={`sd-${i}`} className="py-3 border-b border-gray-100 last:border-0">
                <div className="flex justify-between items-center">
                  <p className="font-medium text-gray-800">{d.name}</p>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${d.risk === 'High' ? 'bg-red-100 text-red-600' : d.risk === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'}`}>{d.risk}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Symptoms: {d.symptoms}</p>
                <p className="text-xs text-gray-500">Treatment: {d.treatment}</p>
              </div>
            ))}
          </Card>
        )}

        {tab === 'lifecycle' && (
          <Card>
            <h3 className="font-bold text-primary mb-3">Lifecycle Calendar</h3>
            {crop.calendar.map((c: any, i: number) => (
              <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <div><p className="font-medium text-gray-800">{c.phase}</p><p className="text-xs text-gray-500">{c.days}</p></div>
              </div>
            ))}
            <button onClick={() => nav('/vani', { state: { cropContext: crop.name } })}
              className="w-full mt-4 py-3 rounded-xl bg-primary text-white font-medium flex items-center justify-center gap-2 active:scale-[0.98] transition">
              <HiChatBubbleLeftRight className="w-5 h-5" /> Ask Vani AI
            </button>
          </Card>
        )}

        {tab === 'market' && (
          <Card>
            <h3 className="font-bold text-primary mb-3">Market Data</h3>
            {crop.msp ? (
              <div className="text-center py-6">
                <p className="text-4xl font-bold text-primary">₹{crop.msp}</p>
                <p className="text-gray-500 text-sm mt-1">Minimum Support Price / quintal</p>
              </div>
            ) : <p className="text-gray-500 text-center py-4">MSP data not available</p>}
          </Card>
        )}
      </div>
    </div>
  );
}
