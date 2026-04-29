
import React, { useState } from 'react';
import { getRegionalForecast } from '../services/geminiService';

const ForecastSection: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState('Sub-Saharan Africa');
  const [forecast, setForecast] = useState('');
  const [loading, setLoading] = useState(false);

  const regions = [
    'Sub-Saharan Africa',
    'Southeast Asia',
    'Latin America',
    'Central Europe',
    'Middle East'
  ];

  const generateForecast = async () => {
    setLoading(true);
    const text = await getRegionalForecast(selectedRegion);
    setForecast(text || '');
    setLoading(false);
  };

  return (
    <section className="bg-slate-900 rounded-3xl p-8 lg:p-12 text-white overflow-hidden relative my-12">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="40" stroke="currentColor" fill="none" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="30" stroke="currentColor" fill="none" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="20" stroke="currentColor" fill="none" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-2xl">
        <h2 className="text-4xl font-serif font-bold mb-4">Strategic Regional Forecasts</h2>
        <p className="text-slate-400 mb-8">
          Harness AI to predict infrastructure needs and development trends for the upcoming year.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <select 
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="bg-slate-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 min-w-[200px]"
          >
            {regions.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <button 
            onClick={generateForecast}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 px-8 py-3 rounded-xl font-bold transition flex items-center justify-center"
          >
            {loading ? (
              <span className="inline-block w-5 h-5 border-2 border-indigo-200 border-t-white rounded-full animate-spin mr-2"></span>
            ) : null}
            Generate 2025 Outlook
          </button>
        </div>

        {forecast && (
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl animate-in zoom-in duration-300">
            <h4 className="text-indigo-400 font-bold mb-3 flex items-center uppercase tracking-widest text-xs">
              Projected Analysis for {selectedRegion}
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
              {forecast}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ForecastSection;
