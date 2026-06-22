import { useParams } from 'react-router-dom';
import { GradientHeader } from '../components/common/GradientHeader';
import { Card } from '../components/common/Card';
import { crops } from '../data/crops';

export default function CropLifecycle() {
  const { id } = useParams();
  const crop = crops.find((c) => c.id === Number(id));

  if (!crop) return <div className="p-4 text-gray-500">Crop not found</div>;

  return (
    <div>
      <GradientHeader><h1 className="text-white text-xl font-serif font-bold">{crop.name}</h1><p className="text-white/60 text-xs">Lifecycle Calendar</p></GradientHeader>
      <div className="px-4 mt-6">
        <div className="relative pl-8 space-y-0">
          <div className="absolute left-[15px] top-3 bottom-3 w-0.5 bg-accent/30" />
          {crop.calendar.map((c: any, i: number) => (
            <div key={i} className="relative pb-6">
              <div className="absolute -left-[23px] top-1 w-3.5 h-3.5 rounded-full bg-accent border-2 border-white" />
              <Card><p className="font-bold text-primary">{c.phase}</p><p className="text-xs text-gray-500">{c.days}</p></Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
