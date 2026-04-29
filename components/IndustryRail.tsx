
import React, { useState, useEffect } from 'react';
import { openNexisSupport } from '../services/chatService';

interface IndustryRailProps {
  sections: { id: string; label: string }[];
}

const IndustryRail: React.FC<IndustryRailProps> = ({ sections }) => {
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);

      // Find active section
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <aside className="hidden xl:block w-full sticky top-28 h-[calc(100vh-8rem)] space-y-8 overflow-y-auto no-scrollbar pb-10">
      {/* Scroll Navigation Tool */}
      <section className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1.5 h-4 bg-indigo-600 rounded-full"></div>
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Intelligence Navigator</h3>
        </div>
        <div className="relative pl-4 space-y-4">
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-slate-100 rounded-full">
            <div 
              className="absolute top-0 left-0 w-full bg-indigo-600 rounded-full transition-all duration-200"
              style={{ height: `${scrollProgress}%` }}
            ></div>
          </div>
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`block text-left text-[11px] font-bold uppercase tracking-wider transition-all hover:translate-x-1 ${
                activeSection === s.id ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>

      {/* AEC Marketplace - "Google Ad" Simulated Feed */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Industry Marketplace</h3>
          <span className="text-[8px] font-bold text-slate-300 bg-slate-100 px-1.5 py-0.5 rounded">AD</span>
        </div>
        
        {/* Ad 1: AEC Software */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-3xl p-5 text-white shadow-xl group cursor-pointer overflow-hidden relative">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-indigo-500/20 blur-2xl group-hover:bg-indigo-500/40 transition-all"></div>
          <div className="relative z-10">
            <span className="text-[8px] font-black uppercase tracking-widest text-indigo-400 mb-2 block">Enterprise Solution</span>
            <h4 className="text-sm font-bold leading-tight mb-2 group-hover:text-indigo-300 transition-colors">Nexis BIM Cloud: Regional Infrastructure Integration</h4>
            <p className="text-[10px] text-slate-400 mb-4 line-clamp-2">The world's first AI-driven modeling platform for cross-border development projects.</p>
            <button className="w-full py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all">
              Request Demo
            </button>
          </div>
        </div>

        {/* Ad 2: AEC Service */}
        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm group cursor-pointer hover:border-indigo-300 transition-all">
          <div className="flex gap-4 items-center mb-3">
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2.945M8 3.935A9 9 0 0116.065 5M8 3.935a8.997 8.997 0 012.357-1.235 9 9 0 018.154 3.32" /></svg>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">EcoStruct Global</h4>
              <p className="text-[9px] text-slate-400 font-bold uppercase">Net-Zero Advisory</p>
            </div>
          </div>
          <p className="text-[10px] text-slate-600 mb-3">Certified audits for municipal planning departments seeking carbon credits.</p>
          <div className="flex items-center text-indigo-600 text-[9px] font-black uppercase tracking-widest gap-1 group-hover:gap-2 transition-all">
            Consult Strategy <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </div>
        </div>
      </section>

      {/* Strategic Tools */}
      <section className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-6">Strategic Utility</h3>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button className="flex flex-col items-center gap-2 p-3 bg-slate-50 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors group">
            <svg className="w-5 h-5 text-slate-400 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
            <span className="text-[9px] font-bold">ROI Calc</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-3 bg-slate-50 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors group">
            <svg className="w-5 h-5 text-slate-400 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span className="text-[9px] font-bold">Checklist</span>
          </button>
        </div>

        {/* Live Support Trigger */}
        <button 
          onClick={openNexisSupport}
          className="w-full flex items-center justify-center gap-3 py-3.5 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-100 group"
        >
          <div className="relative">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            <span className="absolute top-0 right-0 w-2 h-2 bg-emerald-400 rounded-full border-2 border-indigo-600 animate-pulse"></span>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-[10px] font-black uppercase tracking-widest leading-none">Consult Specialist</span>
            <span className="text-[8px] text-indigo-200 font-bold uppercase tracking-tighter mt-1">Real-time Advisory</span>
          </div>
        </button>
      </section>
    </aside>
  );
};

export default IndustryRail;
