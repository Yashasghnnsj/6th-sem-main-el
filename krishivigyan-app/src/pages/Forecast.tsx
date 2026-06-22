import { useState } from 'react';
import { Card } from '../components/common/Card';
import { mspData } from '../data/crops';

export default function Forecast() {
  const [crop, setCrop] = useState('Paddy');
  const msp = mspData[crop as keyof typeof mspData] || 2000;
  const forecast = msp + Math.floor(Math.random() * 400 - 200);

  const history = Array.from({ length: 30 }, (_, i) => ({ date: `D${i + 1}`, price: msp + Math.floor(Math.random() * 500 - 200) }));
  const maxPrice = Math.max(...history.map((p) => p.price));
  const minPrice = Math.min(...history.map((p) => p.price));

  return (
    <div>
      <div className="gradient-accent pt-6 pb-6 px-5 rounded-b-[40px]">
        <h1 className="text-white text-xl font-serif font-bold">Market Forecast</h1>
        <p className="text-white/60 text-xs">90-day price predictions</p>
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          {Object.keys(mspData).map((c) => (
            <button key={c} onClick={() => setCrop(c)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${crop === c ? 'bg-white text-primary' : 'bg-white/20 text-white'}`}>{c}</button>
          ))}
        </div>
      </div>
      <div className="px-4 -mt-3 space-y-4">
        <div className="flex gap-3">
          <Card className="flex-1 text-center"><p className="text-lg font-bold text-primary">₹{msp}</p><p className="text-xs text-gray-500">Current</p></Card>
          <Card className="flex-1 text-center"><p className="text-lg font-bold text-primary">₹{forecast}</p><p className="text-xs text-gray-500">Forecast (90d)</p></Card>
          <Card className="flex-1 text-center"><p className="text-lg font-bold text-green-600">Bullish</p><p className="text-xs text-gray-500">Sentiment</p></Card>
        </div>
        <Card><h3 className="font-bold text-primary mb-3">Price Trend</h3>
          <div className="flex items-end gap-[2px] h-24">{history.map((p, i) => (
            <div key={i} className="flex-1 bg-purple-400/40 rounded-t-sm hover:bg-purple-500/60 transition-all cursor-pointer"
              style={{ height: `${((p.price - minPrice) / (maxPrice - minPrice || 1)) * 100}%` }} title={`₹${p.price}`} />
          ))}</div>
          <p className="text-xs text-gray-500 mt-2">₹{minPrice} – ₹{maxPrice}</p>
        </Card>
        <Card><h3 className="font-bold text-primary mb-2">AI Analysis</h3><p className="text-sm text-gray-600 leading-relaxed">{crop} prices are projected to remain in the ₹{forecast - 150}–₹{forecast + 150} range over the next quarter. Favorable monsoon forecasts and steady demand from Karnataka markets support a bullish outlook. Monitor APMC arrivals for timing your sales.</p></Card>
      </div>
    </div>
  );
}
