
import React, { useState, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import ArticleCard from './components/ArticleCard';
import Dashboard from './components/Dashboard';
import ForecastSection from './components/ForecastSection';
import AuthModal from './components/AuthModal';
import AdminPortal from './components/AdminPortal';
import IndustryRail from './components/IndustryRail';
import { NEWS_ARTICLES } from './constants';
import { ContextType, NewsArticle, User } from './types';
import { fetchRealTimePlanningNews } from './services/geminiService';
import { syncChatUser } from './services/chatService';

const App: React.FC = () => {
  const [activeContext, setActiveContext] = useState<string>('All');
  const [activeRegion, setActiveRegion] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [showOnlyBookmarks, setShowOnlyBookmarks] = useState(false);
  const [liveNews, setLiveNews] = useState<NewsArticle[]>([]);
  const [refreshingNews, setRefreshingNews] = useState(false);
  const [liveAnalysisText, setLiveAnalysisText] = useState<string | null>(null);

  // Auth & Admin State
  const [user, setUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  
  // Sync Chat User on State Change
  useEffect(() => {
    syncChatUser(user);
  }, [user]);

  // Initialize articles with timestamps for sorting
  const [allArticles, setAllArticles] = useState<NewsArticle[]>(() => 
    NEWS_ARTICLES.map((a, i) => ({ ...a, publishedAt: Date.now() - (i * 1000000) }))
  );

  const regions = useMemo(() => {
    const r = new Set(allArticles.map(a => a.region));
    return ['All', ...Array.from(r)];
  }, [allArticles]);

  const allAvailableArticles = useMemo(() => {
    // Only show 'Published' articles from allArticles for the public feed
    const publishedArticles = allArticles.filter(a => a.status === 'Published');
    
    // Merge and sort by publishedAt descending
    const merged = [...liveNews, ...publishedArticles];
    return merged.sort((a, b) => (b.publishedAt || 0) - (a.publishedAt || 0));
  }, [liveNews, allArticles]);

  const filteredArticles = useMemo(() => {
    let list = allAvailableArticles;
    
    if (showOnlyBookmarks) {
      list = list.filter(a => bookmarkedIds.has(a.id));
    }

    if (activeContext !== 'All') {
      if (['Urban', 'Rural', 'Regional'].includes(activeContext)) {
        list = list.filter(a => a.category === activeContext);
      } else if (activeContext === 'North America') {
        list = list.filter(a => a.region === 'North America');
      }
    }

    if (activeRegion !== 'All') {
      list = list.filter(a => a.region === activeRegion);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(a => 
        a.title.toLowerCase().includes(q) || 
        a.summary.toLowerCase().includes(q) ||
        a.region.toLowerCase().includes(q)
      );
    }

    return list;
  }, [allAvailableArticles, activeContext, activeRegion, searchQuery, bookmarkedIds, showOnlyBookmarks]);

  const featuredArticle = filteredArticles[0];
  const otherArticles = filteredArticles.slice(1);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleRefreshNews = async () => {
    setRefreshingNews(true);
    const result = await fetchRealTimePlanningNews();
    if (result) {
      setLiveAnalysisText(result.text);
      const newLiveArticle: NewsArticle = {
        id: `live-${Date.now()}`,
        title: "Latest Planning Intelligence Update",
        summary: "AI-Generated brief on recent global developments: " + result.text.substring(0, 150) + "...",
        category: "Regional",
        region: "Global",
        date: new Date().toLocaleDateString(),
        imageUrl: "https://picsum.photos/seed/live/800/450",
        author: "Gemini AI Engine",
        readTime: "2 min",
        isLive: true,
        status: 'Published',
        publishedAt: Date.now(),
        content: result.text
      };
      setLiveNews(prev => [newLiveArticle, ...prev]);
    }
    setRefreshingNews(false);
  };

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    setShowAuth(false);
    setShowAdmin(true); 
  };

  const handleAddArticle = (newArticle: NewsArticle) => {
    const articleWithTime = {
      ...newArticle,
      publishedAt: newArticle.status === 'Published' ? Date.now() : undefined
    };
    setAllArticles(prev => [articleWithTime, ...prev]);
  };

  const handleUpdateArticle = (updatedArticle: NewsArticle) => {
    setAllArticles(prev => prev.map(a => {
      if (a.id === updatedArticle.id) {
        const newlyPublished = updatedArticle.status === 'Published' && a.status !== 'Published';
        return {
          ...updatedArticle,
          publishedAt: newlyPublished ? Date.now() : (updatedArticle.publishedAt || a.publishedAt)
        };
      }
      return a;
    }));
  };

  const handleDeleteArticle = (id: string) => {
    if (confirm('Are you sure you want to delete this briefing?')) {
      setAllArticles(prev => prev.filter(a => a.id !== id));
    }
  };

  const navSections = [
    { id: 'intelligence-section', label: 'Intelligence' },
    { id: 'briefings-section', label: 'Approved Briefings' },
    { id: 'indicators-section', label: 'Global Indicators' },
    { id: 'forecasts-section', label: 'Strategic Forecasts' }
  ];

  return (
    <Layout 
      activeContext={activeContext} 
      onContextChange={setActiveContext}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      bookmarkCount={bookmarkedIds.size}
      onShowBookmarks={() => setShowOnlyBookmarks(!showOnlyBookmarks)}
      user={user}
      onLogout={() => { setUser(null); setShowAdmin(false); }}
      onOpenAuth={() => setShowAuth(true)}
      onOpenAdmin={() => setShowAdmin(true)}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col xl:flex-row gap-10">
          
          {/* Main Content Column */}
          <div className="flex-grow xl:w-[calc(100%-24rem)]">
            
            {/* Advanced Filters Bar */}
            <div className="flex flex-wrap items-center gap-4 mb-8 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Region:</span>
                <div className="flex gap-2">
                  {regions.map(r => (
                    <button
                      key={r}
                      onClick={() => setActiveRegion(r)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                        activeRegion === r ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="h-4 w-px bg-slate-200 mx-2 hidden sm:block"></div>
              
              <button 
                onClick={handleRefreshNews}
                disabled={refreshingNews}
                className="ml-auto flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold hover:bg-indigo-100 transition disabled:opacity-50"
              >
                <svg className={`w-4 h-4 ${refreshingNews ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {refreshingNews ? 'Polling Live Sources...' : 'Refresh Real-time News'}
              </button>
            </div>

            {/* Hero / Featured section */}
            <section id="intelligence-section" className="mb-16 scroll-mt-28">
              <div className="flex justify-between items-end mb-8 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 mb-2">
                    {showOnlyBookmarks ? 'Your Bookmarked Collection' : 'Featured Intelligence'}
                  </h2>
                  <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
                    {activeContext === 'All' ? 'Global' : activeContext} Perspectives
                  </h1>
                </div>
                {liveAnalysisText && (
                  <div className="hidden lg:block bg-rose-50 border border-rose-100 p-3 rounded-xl max-w-xs animate-in slide-in-from-right-4">
                    <p className="text-[10px] font-bold text-rose-600 uppercase mb-1">Live Intelligence Brief</p>
                    <p className="text-xs text-rose-900 line-clamp-2 italic">"{liveAnalysisText}"</p>
                  </div>
                )}
              </div>

              {featuredArticle ? (
                <ArticleCard 
                  article={featuredArticle} 
                  featured 
                  isBookmarked={bookmarkedIds.has(featuredArticle.id)}
                  onToggleBookmark={toggleBookmark}
                />
              ) : (
                 <div className="py-24 text-center text-slate-400 italic bg-white rounded-2xl border border-dashed border-slate-300">
                    No articles match your criteria.
                    <button onClick={() => {setActiveContext('All'); setActiveRegion('All'); setSearchQuery(''); setShowOnlyBookmarks(false);}} className="block mx-auto mt-4 text-indigo-600 font-bold not-italic">Clear all filters</button>
                </div>
              )}
            </section>

            {/* Latest Feed */}
            <section id="briefings-section" className="mb-16 scroll-mt-28">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900">
                  {showOnlyBookmarks ? 'Saved Insights' : 'Latest Approved Briefings'}
                </h2>
                <div className="flex items-center space-x-2 text-sm font-bold text-indigo-600 cursor-pointer hover:underline">
                  <span className="bg-indigo-100 px-2 py-0.5 rounded-md text-[10px]">{allAvailableArticles.length} Verified</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {otherArticles.length > 0 ? (
                  otherArticles.map(article => (
                    <ArticleCard 
                      key={article.id} 
                      article={article} 
                      isBookmarked={bookmarkedIds.has(article.id)}
                      onToggleBookmark={toggleBookmark}
                    />
                  ))
                ) : (
                  featuredArticle && (
                    <div className="col-span-full py-12 text-center text-slate-400 italic bg-slate-100 rounded-2xl border border-dashed border-slate-300">
                      End of search results.
                    </div>
                  )
                )}
              </div>
            </section>

            {/* Data Dashboard - Show Indicators */}
            {!showOnlyBookmarks && (
              <section id="indicators-section" className="mb-16 scroll-mt-28">
                <div className="flex items-center space-x-4 mb-6">
                  <h2 className="text-2xl font-serif font-bold text-slate-900">Global Indicators</h2>
                  <div className="h-px flex-grow bg-slate-200"></div>
                </div>
                <Dashboard />
              </section>
            )}

            {/* AI Forecast */}
            {!showOnlyBookmarks && (
              <section id="forecasts-section" className="scroll-mt-28">
                <ForecastSection />
              </section>
            )}

            {/* Newsletter Signup Overlay */}
            <section className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-12 text-center shadow-sm relative overflow-hidden mt-16">
              <div className="relative z-10 max-w-xl mx-auto">
                <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Planning Intelligence, Delivered</h2>
                <p className="text-slate-600 mb-8">
                  Join 50,000+ planners and policymakers receiving our weekly digest of global development trends.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input 
                    type="email" 
                    placeholder="Enter your work email" 
                    className="flex-grow px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition shadow-lg">
                    Join Network
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Right Rail Column */}
          <div className="shrink-0 w-full xl:w-80">
            <IndustryRail sections={navSections} />
          </div>
        </div>
      </div>

      {/* Overlays */}
      {showAuth && <AuthModal onLogin={handleLogin} onClose={() => setShowAuth(false)} />}
      {showAdmin && user && (
        <AdminPortal 
          user={user} 
          articles={allArticles} 
          onAddArticle={handleAddArticle} 
          onUpdateArticle={handleUpdateArticle}
          onDeleteArticle={handleDeleteArticle}
          onClose={() => setShowAdmin(false)} 
        />
      )}
    </Layout>
  );
};

export default App;
