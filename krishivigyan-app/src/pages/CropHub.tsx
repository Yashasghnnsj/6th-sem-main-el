import { useNavigate } from 'react-router-dom';
import { crops } from '../data/crops';
import { GradientHeader } from '../components/common/GradientHeader';

const cropImages: Record<string, string> = { 'Paddy': '🌾', 'Ragi': '🌾', 'Maize': '🌽', 'Sugarcane': '🎋', 'Groundnut': '🥜', 'Cotton': '🌿', 'Jowar': '🌾', 'Tur': '🫘', 'Greengram': '🫘', 'Potato': '🥔', 'Tomato': '🍅', 'Coffee': '☕' };

export default function CropHub() {
  const nav = useNavigate();

  return (
    <div>
      <GradientHeader><h1 className="text-white text-xl font-serif font-bold">Crop Intelligence Hub</h1><p className="text-white/70 text-sm">Select a crop for details</p></GradientHeader>
      <div className="grid grid-cols-2 gap-3 mt-4">
        {crops.map((crop) => (
          <button key={crop.id} onClick={() => nav(`/crop/${crop.id}`)}
            className="glass rounded-2xl p-4 flex flex-col items-center active:scale-95 transition">
            <span className="text-4xl mb-2">{cropImages[crop.name] || '🌱'}</span>
            <p className="font-semibold text-gray-800">{crop.name}</p>
            <p className="text-xs text-gray-500">{crop.cycle}</p>
            <div className="flex gap-1 mt-2">
              <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full">{crop.water}</span>
              <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full">{crop.region.split(',')[0]}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
