import React, { useState, useRef, useEffect } from 'react';
import { ContextType, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeContext: string;
  onContextChange: (ctx: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  bookmarkCount: number;
  onShowBookmarks: () => void;
  user: User | null;
  onLogout: () => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
}

const NexisLogo = ({ className = "h-12 w-12", idPrefix = "header" }: { className?: string, idPrefix?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id={`${idPrefix}-logo-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#6366f1" />
        <stop offset="50%" stopColor="#06b6d4" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
      <filter id={`${idPrefix}-glow`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path 
      d="M30 70V30L70 70V30" 
      stroke={`url(#${idPrefix}-logo-grad)`} 
      strokeWidth="12" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      filter={`url(#${idPrefix}-glow)`}
    />
    <circle cx="30" cy="30" r="4" fill="#6366f1" />
    <circle cx="70" cy="70" r="4" fill="#f97316" />
  </svg>
);

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeContext, 
  onContextChange, 
  searchQuery, 
  onSearchChange,
  bookmarkCount,
  onShowBookmarks,
  user,
  onLogout,
  onOpenAuth,
  onOpenAdmin
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 gap-4">
            <div className="flex items-center space-x-1 shrink-0 group cursor-pointer" onClick={() => window.location.reload()}>
              <NexisLogo idPrefix="header" className="h-14 w-14 transition-transform group-hover:scale-110 duration-500" />
              <div className="flex flex-col border-l border-slate-200 pl-4 py-1">
                <span className="text-2xl font-black tracking-tighter text-slate-900 leading-none">NEXIS NEWS</span>
                <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-[0.3em] mt-1">Global Development Media</span>
              </div>
            </div>
            
            <div className="flex-grow max-w-md hidden md:block">
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 group-focus-within:text-indigo-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </span>
                <input
                  type="text"
                  placeholder="Search articles, regions, or planners..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full bg-slate-50 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition"
                />
              </div>
            </div>

            <nav className="hidden lg:flex space-x-6 items-center">
              {['All', 'Urban', 'Rural', 'Regional', 'North America'].map((ctx) => (
                <button
                  key={ctx}
                  onClick={() => onContextChange(ctx)}
                  className={`text-sm font-medium transition-colors hover:text-indigo-600 whitespace-nowrap ${
                    activeContext === ctx ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500'
                  } pb-1 mt-1`}
                >
                  {ctx}
                </button>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              <button 
                onClick={onShowBookmarks}
                className="relative p-2 text-slate-600 hover:text-indigo-600 transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                {bookmarkCount > 0 && (
                  <span className="absolute top-0 right-0 bg-rose-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                    {bookmarkCount}
                  </span>
                )}
              </button>

              {user ? (
                <div className="relative" ref={menuRef}>
                  <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex items-center gap-3 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-2xl cursor-pointer hover:bg-indigo-100 transition shadow-sm group"
                  >
                    <img src={user.avatar} className="w-7 h-7 rounded-full border-2 border-white shadow-sm" alt="" />
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] font-black leading-none text-slate-900">{user.name}</span>
                      <span className="text-[8px] text-indigo-600 font-bold uppercase tracking-widest">{user.role}</span>
                    </div>
                    <svg className={`w-3 h-3 text-slate-400 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isMenuOpen && (
                    <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-4 py-2 border-b border-slate-50 mb-1">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Management Console</p>
                      </div>
                      <button 
                        onClick={() => { onOpenAdmin(); setIsMenuOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                        Admin Panel
                      </button>
                      <button 
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                        My RACI Tasks
                      </button>
                      <div className="h-px bg-slate-100 my-1"></div>
                      <button 
                        onClick={onLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={onOpenAuth}
                  className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition shadow-md flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                  Publisher Login
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <NexisLogo idPrefix="footer" className="h-10 w-10 brightness-0 invert opacity-60" />
                <span className="text-white text-xl font-black tracking-tighter text-slate-50 uppercase">NEXIS NEWS</span>
              </div>
              <p className="max-w-xs text-sm">
                Informing the architects of tomorrow. Providing data-driven insights for urban, rural, and regional development across the globe.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-sm">
                <li>Infrastructure</li>
                <li>Sustainable Design</li>
                <li>Policy & Governance</li>
                <li>Smart Cities</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Content Portal</h4>
              <ul className="space-y-2 text-sm">
                <li className="cursor-pointer hover:text-white transition" onClick={onOpenAuth}>Publisher Login</li>
                <li className="cursor-pointer hover:text-white transition">RACI Guidelines</li>
                <li className="cursor-pointer hover:text-white transition">Submission Policy</li>
                <li className="cursor-pointer hover:text-white transition">OAuth Security</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-xs text-center">
            &copy; {new Date().getFullYear()} Nexis News. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;