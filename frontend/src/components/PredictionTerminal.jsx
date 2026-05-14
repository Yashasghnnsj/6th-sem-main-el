import React, { useState } from 'react';
import { Target, MapPin, TestTube, Dna, ArrowRight, DollarSign, Calendar, Loader2, Thermometer, CloudRain, ShieldAlert, Sprout } from 'lucide-react';
import axios from 'axios';
import { motion } from 'framer-motion';

const GrainOverlay = () => <div className="grain-overlay opacity-30" />;

const PredictionTerminal = () => {
  const [formData, setFormData] = useState({ city: '', N: '', P: '', K: '', ph: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  
  const [area, setArea] = useState(1);
  const [ecoLoading, setEcoLoading] = useState(false);
  const [economics, setEconomics] = useState(null);
  
  const [calLoading, setCalLoading] = useState(false);
  const [calendar, setCalendar] = useState(null);

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setEconomics(null);
    setCalendar(null);
    
    try {
      const res = await axios.post('/api/predict', {
        city: formData.city,
        N: parseFloat(formData.N),
        P: parseFloat(formData.P),
        K: parseFloat(formData.K),
        ph: parseFloat(formData.ph)
      });
      setResult(res.data);
    } catch (err) {
      alert("Prediction failed: " + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleFetchEconomics = async () => {
    if (!result || !result.selected_crop) return;
    setEcoLoading(true);
    try {
      const selectedYieldObj = result.top_yields.find(y => y.crop === result.selected_crop);
      const yieldVal = selectedYieldObj ? selectedYieldObj.yield : 1;
      
      const res = await axios.post('/api/economics', {
        crop: result.selected_crop,
        yield: yieldVal,
        area: parseFloat(area)
      });
      setEconomics(res.data);
    } catch (err) {
      alert("Economics failed: " + (err.response?.data?.error || err.message));
    } finally {
      setEcoLoading(false);
    }
  };

  const handleFetchCalendar = async () => {
    if (!result || !result.selected_crop) return;
    setCalLoading(true);
    try {
      const res = await axios.get(`/api/calendar?crop=${result.selected_crop}&city=${formData.city}`);
      setCalendar(res.data);
    } catch (err) {
      alert("Calendar fetch failed");
    } finally {
      setCalLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-[#0c0a09] px-6 pb-20 text-white">
      <GrainOverlay />
      
      <header className="mb-12 text-center max-w-2xl mx-auto pt-8">
        <div className="flex items-center justify-center gap-2 mb-6 opacity-60">
          <Target size={12} className="text-[#84cc16]" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white">Yield & Advisory Hub</span>
        </div>
        <h1 className="font-serif text-5xl font-black text-white mb-4">Smart <span className="italic text-[#84cc16]">Prediction.</span></h1>
        <p className="text-stone-400 text-base font-medium">Input your soil data to receive ML-powered crop recommendations, yield forecasts, and economics.</p>
      </header>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[400px_1fr] gap-8">
        
        {/* Input Form Column */}
        <div className="space-y-6">
          <div className="bg-stone-900 rounded-[2rem] p-8 border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10"><Dna className="w-24 h-24 text-[#84cc16]" /></div>
            <h3 className="font-serif text-2xl font-black text-white mb-6 relative z-10">Soil Parameters</h3>
            
            <form onSubmit={handlePredict} className="space-y-4 relative z-10">
              <div>
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block flex items-center gap-2"><MapPin size={12}/> Location (City)</label>
                <input required type="text" placeholder="e.g. Bangalore" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-[#84cc16] transition-colors" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block text-center">N</label>
                  <input required type="number" placeholder="Nitrogen" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white text-center outline-none focus:border-[#84cc16]" value={formData.N} onChange={e => setFormData({...formData, N: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block text-center">P</label>
                  <input required type="number" placeholder="Phos." className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white text-center outline-none focus:border-[#84cc16]" value={formData.P} onChange={e => setFormData({...formData, P: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block text-center">K</label>
                  <input required type="number" placeholder="Potas." className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white text-center outline-none focus:border-[#84cc16]" value={formData.K} onChange={e => setFormData({...formData, K: e.target.value})} />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block flex items-center gap-2"><TestTube size={12}/> Soil pH</label>
                <input required type="number" step="0.1" placeholder="e.g. 6.5" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-[#84cc16] transition-colors" value={formData.ph} onChange={e => setFormData({...formData, ph: e.target.value})} />
              </div>

              <button disabled={loading} className="w-full mt-6 py-5 bg-[#84cc16] text-[#0c0a09] font-black text-sm uppercase tracking-widest rounded-xl hover:bg-[#facc15] hover:scale-[1.02] transition-all shadow-lg flex justify-center items-center gap-3">
                {loading ? <><Loader2 size={18} className="animate-spin" /> Analyzing...</> : <><Target size={18} /> Execute Model</>}
              </button>
            </form>
          </div>
        </div>

        {/* Results Column */}
        <div className="space-y-8">
          {!result && !loading && (
            <div className="h-full border-2 border-dashed border-white/10 rounded-[2rem] flex flex-col items-center justify-center text-stone-500 p-12">
              <Sprout size={48} className="mb-4 opacity-50 text-[#84cc16]" />
              <p className="text-sm font-bold uppercase tracking-wider text-center">Awaiting data input to generate <br/> yield & recommendation models.</p>
            </div>
          )}

          {result && !result.error && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              
              {/* Top Level Recommendation */}
              <div className="bg-gradient-to-br from-[#84cc16]/20 to-[#0c0a09] border border-[#84cc16]/30 rounded-[2rem] p-10 relative overflow-hidden">
                <div className="grid md:grid-cols-2 gap-8 relative z-10">
                  <div>
                    <span className="px-4 py-2 bg-[#84cc16] text-[#0c0a09] rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">Primary Recommendation</span>
                    <h2 className="font-serif text-5xl font-black text-white mb-2 capitalize">{result.selected_crop}</h2>
                    <p className="text-stone-400 flex items-center gap-2 text-sm"><MapPin size={14} className="text-[#84cc16]" /> Optimal for {result.city} conditions</p>
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="bg-black/40 rounded-2xl p-6 border border-white/5">
                      <div className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 block">Expected Yield</div>
                      <div className="text-4xl font-black text-[#84cc16]">
                        {result.top_yields.find(y => y.crop === result.selected_crop)?.yield || 0} <span className="text-xl text-white">t/ha</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Alternative Options */}
                <div className="bg-stone-900 border border-white/10 rounded-[2rem] p-8">
                  <h3 className="font-serif text-xl font-black text-white mb-6 flex items-center gap-3"><Sprout className="text-[#84cc16]"/> Viable Alternatives</h3>
                  <div className="space-y-4">
                    {result.top_crops.slice(1, 4).map((c, i) => {
                      const cYield = result.top_yields.find(y => y.crop === c.crop)?.yield || 0;
                      return (
                        <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                          <span className="font-bold capitalize text-white">{c.crop}</span>
                          <span className="text-[#facc15] font-black">{cYield} t/ha</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Localized Risk */}
                <div className="bg-stone-900 border border-white/10 rounded-[2rem] p-8">
                  <h3 className="font-serif text-xl font-black text-white mb-6 flex items-center gap-3"><ShieldAlert className="text-red-400"/> Current Disease Risks</h3>
                  <div className="space-y-4 h-48 overflow-y-auto pr-2 scrollbar-hide">
                    {result.disease_risks && result.disease_risks.length > 0 ? result.disease_risks.map((d, i) => (
                      <div key={i} className="p-4 bg-white/5 rounded-xl border-l-4 border-red-500">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-white text-sm">{d.disease}</span>
                          <span className="text-[9px] px-2 py-1 bg-red-500/20 text-red-400 font-black rounded uppercase">{d.risk_level}</span>
                        </div>
                        <p className="text-xs text-stone-400">{d.trigger}</p>
                      </div>
                    )) : <p className="text-stone-400 text-sm">No high risks detected based on current weather.</p>}
                  </div>
                </div>
              </div>

              {/* Advanced Actions (Economics & Calendar) */}
              <div className="grid md:grid-cols-2 gap-6 pt-6">
                {/* Economics Module */}
                <div className="bg-[#1c1917] rounded-[2rem] p-8 border border-[#facc15]/20 hover:border-[#facc15]/50 transition-colors">
                  <h3 className="font-serif text-2xl font-black text-[#facc15] mb-4 flex items-center gap-2"><DollarSign/> Economics</h3>
                  <p className="text-stone-400 text-xs mb-6 h-8">Estimate costs, ROI, and revenue for {result.selected_crop}.</p>
                  
                  {!economics ? (
                    <div className="flex gap-2">
                      <input type="number" placeholder="Area (Hectares)" className="w-1/3 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none" value={area} onChange={e => setArea(e.target.value)} />
                      <button onClick={handleFetchEconomics} disabled={ecoLoading} className="flex-1 bg-[#facc15] text-black font-black text-xs uppercase tracking-wider rounded-xl hover:bg-yellow-400 flex items-center justify-center">
                        {ecoLoading ? <Loader2 className="animate-spin w-4 h-4"/> : 'Calculate ROI'}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                        <span className="text-xs text-stone-400 font-bold uppercase">Estimated ROI</span>
                        <span className="text-lg text-[#10b981] font-black">{economics.roi_percent}%</span>
                      </div>
                      <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                        <span className="text-xs text-stone-400 font-bold uppercase">Total Profit</span>
                        <span className="text-lg text-[#10b981] font-black">₹{economics.profit?.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                        <span className="text-xs text-stone-400 font-bold uppercase">Expected Revenue</span>
                        <span className="text-sm text-white font-black">₹{economics.expected_revenue?.toLocaleString()}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Calendar Module */}
                <div className="bg-[#1c1917] rounded-[2rem] p-8 border border-[#3b82f6]/20 hover:border-[#3b82f6]/50 transition-colors">
                  <h3 className="font-serif text-2xl font-black text-[#3b82f6] mb-4 flex items-center gap-2"><Calendar/> Lifecycle</h3>
                  <p className="text-stone-400 text-xs mb-6 h-8">Generate a 12-week location-aware farming schedule.</p>
                  
                  {!calendar ? (
                    <button onClick={handleFetchCalendar} disabled={calLoading} className="w-full py-4 bg-[#3b82f6] text-white font-black text-xs uppercase tracking-wider rounded-xl hover:bg-blue-400 flex items-center justify-center">
                      {calLoading ? <Loader2 className="animate-spin w-4 h-4"/> : 'Generate Calendar'}
                    </button>
                  ) : (
                    <div className="space-y-3 h-40 overflow-y-auto pr-2 scrollbar-hide">
                      {calendar.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="w-12 flex-shrink-0 text-center">
                            <span className="text-[10px] font-black text-[#3b82f6] uppercase">Wk {step.week}</span>
                          </div>
                          <div className="bg-black/30 p-3 rounded-lg flex-1">
                            <h4 className="text-white text-xs font-bold mb-1">{step.task}</h4>
                            <p className="text-[10px] text-stone-400 leading-tight">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

            </motion.div>
          )}

          {result && result.error && (
            <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-center">
              <ShieldAlert className="w-8 h-8 mx-auto mb-2" />
              <p className="font-bold">{result.error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictionTerminal;
