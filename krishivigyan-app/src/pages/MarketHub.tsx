import { useState, useEffect } from 'react';
import { mspData, crops } from '../data/crops';
import { Card } from '../components/common/Card';

export default function MarketHub() {
  const [crop, setCrop] = useState('Paddy');
  const msp = mspData[crop as keyof typeof mspData] || 0;

  const priceHistory = Array.from({ length: 30 }, (_, i) => ({ date: `Day ${i + 1}`, price: msp + Math.floor(Math.random() * 500 - 200) }));
  const maxPrice = Math.max(...priceHistory.map((p) => p.price));
  const minPrice = Math.min(...priceHistory.map((p) => p.price));
  const trend = priceHistory[priceHistory.length - 1].price > priceHistory[0].price ? 'up' : 'down';

  return (
    <div>
      <div className="gradient-primary pt-6 pb-6 px-5 rounded-b-[40px]">
        <h1 className="text-white text-xl font-serif font-bold">Market Hub</h1>
        <p className="text-white/60 text-xs">MSP, prices & forecasts</p>
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          {Object.keys(mspData).map((c) => (
            <button key={c} onClick={() => setCrop(c)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${crop === c ? 'bg-accent text-black' : 'bg-white/20 text-white'}`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="px-4 -mt-3 space-y-4">
        <div className="flex gap-3">
          <Card className="flex-1 text-center"><p className="text-xl font-bold text-primary">₹{msp}</p><p className="text-xs text-gray-500">MSP/quintal</p></Card>
          <Card className="flex-1 text-center"><p className="text-xl font-bold text-primary">{(msp * 0.6).toFixed(0)}</p><p className="text-xs text-gray-500">Supply Index</p></Card>
          <Card className="flex-1 text-center"><p className={`text-xl font-bold ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>{trend === 'up' ? '↑' : '↓'}</p><p className="text-xs text-gray-500">Trend</p></Card>
        </div>

        <Card>
          <h3 className="font-bold text-primary mb-3">Price History (30 days)</h3>
          <div className="flex items-end gap-[2px] h-24">
            {priceHistory.map((p, i) => (
              <div key={i} className="flex-1 bg-primary/30 rounded-t-sm hover:bg-primary/50 transition-all cursor-pointer"
                style={{ height: `${((p.price - minPrice) / (maxPrice - minPrice || 1)) * 100}%` }} title={`₹${p.price}`} />
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">₹{minPrice} low – ₹{maxPrice} high</p>
        </Card>

        <Card>
          <h3 className="font-bold text-primary mb-2">90-Day Forecast</h3>
          <p className="text-sm text-gray-600">Prices for {crop} are expected to {trend === 'up' ? 'rise slightly' : 'remain stable'} based on supply trends and seasonal demand. MSP for {crop} at ₹{msp}/quintal provides a strong price floor.</p>
        </Card>

        <Card>
          <h3 className="font-bold text-primary mb-2">AI Analysis</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{crop} prices in Karnataka are projected to stay within ₹{msp - 200}–₹{msp + 300} range this season. Key APMC markets include {crops.find((c) => c.name === crop)?.region.split(',')[0] || 'Karnataka'} mandis. Recommended to sell during peak harvest weeks for best realization.</p>
        </Card>
      </div>
    </div>
  );
}
