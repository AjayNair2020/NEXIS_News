
import React, { useState, useEffect, useMemo } from 'react';
import { User, NewsArticle, ContextType } from '../types';
import { refineArticleContent } from '../services/geminiService';

interface AdminPortalProps {
  user: User;
  articles: NewsArticle[];
  onAddArticle: (article: NewsArticle) => void;
  onUpdateArticle: (article: NewsArticle) => void;
  onDeleteArticle: (id: string) => void;
  onClose: () => void;
}

const ITEMS_PER_PAGE = 5;

const AdminPortal: React.FC<AdminPortalProps> = ({ user, articles, onAddArticle, onUpdateArticle, onDeleteArticle, onClose }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);
  const [isRefining, setIsRefining] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [managementSearch, setManagementSearch] = useState('');
  const [formData, setFormData] = useState<Partial<NewsArticle>>({
    title: '',
    summary: '',
    category: 'Urban',
    region: 'Global',
    status: 'Draft'
  });

  useEffect(() => {
    if (editingArticle) {
      setFormData({
        title: editingArticle.title,
        summary: editingArticle.summary,
        category: editingArticle.category,
        region: editingArticle.region,
        status: editingArticle.status || 'Draft'
      });
    } else {
      setFormData({
        title: '',
        summary: '',
        category: 'Urban',
        region: 'Global',
        status: 'Draft'
      });
    }
  }, [editingArticle]);

  // Filter articles based on management search
  const filteredArticles = useMemo(() => {
    if (!managementSearch) return articles;
    const q = managementSearch.toLowerCase();
    return articles.filter(a => 
      a.title.toLowerCase().includes(q) || 
      a.region.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
    );
  }, [articles, managementSearch]);

  // Reset to page 1 if search results change
  useEffect(() => {
    setCurrentPage(1);
  }, [managementSearch]);

  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE);

  // Pagination bounds check
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const paginatedArticles = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredArticles.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredArticles, currentPage]);

  // Generate page numbers with ellipsis for large datasets
  const getPageNumbers = () => {
    const pages = [];
    const window = 1; // Number of pages to show around current
    
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 || 
        i === totalPages || 
        (i >= currentPage - window && i <= currentPage + window)
      ) {
        pages.push(i);
      } else if (
        i === currentPage - window - 1 || 
        i === currentPage + window + 1
      ) {
        pages.push('...');
      }
    }
    return Array.from(new Set(pages)); // Remove duplicates if any
  };

  const getCategoryImage = (category: ContextType) => {
    const keywords = {
      Urban: 'cityscape-modern-planning',
      Rural: 'farm-landscape-planning',
      Regional: 'infrastructure-bridge-map'
    };
    return `https://picsum.photos/seed/${keywords[category || 'Urban']}/400/400`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingArticle) {
      const updated: NewsArticle = {
        ...editingArticle,
        title: formData.title || editingArticle.title,
        summary: formData.summary || editingArticle.summary,
        category: formData.category as ContextType || editingArticle.category,
        region: formData.region || editingArticle.region,
        status: formData.status as any || editingArticle.status
      };
      onUpdateArticle(updated);
    } else {
      const cat = formData.category as ContextType || 'Urban';
      const newArticle: NewsArticle = {
        id: 'art-' + Date.now(),
        title: formData.title || 'Untitled',
        summary: formData.summary || '',
        category: cat,
        region: formData.region || 'Global',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        imageUrl: getCategoryImage(cat),
        author: user.name,
        readTime: '5 min',
        status: formData.status as any || 'Draft'
      };
      onAddArticle(newArticle);
    }
    closeForm();
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingArticle(null);
  };

  const handleEdit = (article: NewsArticle) => {
    setEditingArticle(article);
    setIsFormOpen(true);
  };

  const handleAIRefine = async () => {
    if (!formData.title && !formData.summary) return;
    setIsRefining(true);
    const result = await refineArticleContent(formData.title || '', formData.summary || '');
    if (result) {
      setFormData(prev => ({
        ...prev,
        title: result.title || prev.title,
        summary: result.summary || prev.summary
      }));
    }
    setIsRefining(false);
  };

  return (
    <>
      <div className="fixed inset-0 z-[120] bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-[500px] z-[130] bg-slate-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 ease-out border-l border-slate-200">
        
        {/* Compact Admin Header */}
        <header className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-md shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
            </div>
            <div>
              <h2 className="text-sm font-black uppercase tracking-widest leading-none">Nexis Admin</h2>
              <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mt-1">Publisher Controls</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition text-slate-400 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </header>

        {/* User Status Bar */}
        <div className="bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-indigo-100" alt="" />
            <div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-black text-slate-900">{user.name}</p>
                {user.subscription && (
                  <span className="text-[8px] font-black bg-slate-900 text-white px-1.5 py-0.5 rounded uppercase tracking-tighter">
                    {user.subscription.tier}
                  </span>
                )}
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[8px] font-bold bg-indigo-100 text-indigo-700 uppercase tracking-widest">{user.role} Role</span>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="text-center">
              <p className="text-xs font-black text-slate-900">{articles.length}</p>
              <p className="text-[8px] font-bold text-slate-400 uppercase">Total</p>
            </div>
            <div className="w-px h-8 bg-slate-100"></div>
            <div className="text-center">
              <p className="text-xs font-black text-amber-600">{articles.filter(a => a.status === 'Review').length}</p>
              <p className="text-[8px] font-bold text-slate-400 uppercase">Review</p>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-serif font-bold text-slate-900">Content Pipeline</h3>
            <button 
              onClick={() => { setEditingArticle(null); setIsFormOpen(true); }}
              className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-500 transition shadow-lg shadow-indigo-100"
              title="Add New Content"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            </button>
          </div>

          {/* Local Search inside Admin Portal */}
          <div className="relative">
             <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
             </span>
             <input 
               type="text"
               value={managementSearch}
               onChange={(e) => setManagementSearch(e.target.value)}
               placeholder="Filter pipeline..."
               className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow shadow-sm"
             />
          </div>

          <div className="space-y-3">
            {paginatedArticles.length > 0 ? (
              paginatedArticles.map((article) => (
                <div key={article.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm group animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-100 bg-slate-50">
                      <img src={article.imageUrl} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                          article.status === 'Published' ? 'bg-emerald-100 text-emerald-700' : 
                          article.status === 'Review' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {article.status || 'Draft'}
                        </span>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleEdit(article)}
                            className="p-1 hover:text-indigo-600 text-slate-400 transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                          </button>
                          <button 
                            onClick={() => onDeleteArticle(article.id)}
                            className="p-1 hover:text-rose-600 text-slate-400 transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        </div>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 truncate leading-tight">{article.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-medium">{article.category} • {article.region}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex -space-x-2">
                          <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[7px] font-black" title="R: Responsible">R</div>
                          <div className="w-6 h-6 rounded-full border-2 border-white bg-indigo-600 text-white flex items-center justify-center text-[7px] font-black" title="A: Accountable">A</div>
                        </div>
                        <span className="text-[9px] text-slate-400 font-bold">{article.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-slate-400 italic bg-white rounded-2xl border border-dashed border-slate-200">
                {managementSearch ? 'No matches found.' : 'No items in pipeline.'}
              </div>
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between gap-2 pt-6 border-t border-slate-100">
              <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[10px] font-bold text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                Prev
              </button>
              
              <div className="flex items-center gap-1">
                {getPageNumbers().map((p, i) => (
                  p === '...' ? (
                    <span key={`ell-${i}`} className="px-1 text-slate-400 text-xs">...</span>
                  ) : (
                    <button
                      key={`pg-${p}`}
                      onClick={() => setCurrentPage(p as number)}
                      className={`w-7 h-7 rounded-lg text-[10px] font-bold transition-all ${
                        currentPage === p 
                          ? 'bg-indigo-600 text-white shadow-md' 
                          : 'bg-white border border-slate-200 text-slate-500 hover:border-indigo-400'
                      }`}
                    >
                      {p}
                    </button>
                  )
                ))}
              </div>

              <button 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[10px] font-bold text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                Next
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          )}
        </div>

        {/* Right-side panel footer */}
        <div className="p-6 bg-white border-t border-slate-200 shrink-0">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-4">
             <div className="flex items-center gap-2 mb-2">
               <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Industry Compliance</span>
             </div>
             <p className="text-[10px] text-slate-500 leading-relaxed italic">
               Subscription Status: <span className="text-emerald-600 font-black uppercase">{user.subscription?.status || 'Active'}</span> via {user.subscription?.paymentMethod || 'Corporate Invoice'}.
             </p>
          </div>
          <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition shadow-lg">
            Analytics Overview
          </button>
        </div>

        {/* Form Modal */}
        {isFormOpen && (
          <div className="absolute inset-0 z-[140] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={closeForm} />
            <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
              <form onSubmit={handleSubmit} className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={editingArticle ? "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5" : "M12 4v16m8-8H4"} /></svg>
                    </div>
                    <h2 className="text-xl font-serif font-bold text-slate-900">{editingArticle ? 'Edit Briefing' : 'New Briefing'}</h2>
                  </div>
                  
                  <button 
                    type="button"
                    onClick={handleAIRefine}
                    disabled={isRefining}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition shadow-sm disabled:opacity-50"
                  >
                    {isRefining ? (
                       <div className="w-3 h-3 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                    ) : (
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    )}
                    <span className="text-[9px] font-black uppercase tracking-widest">AI Refine</span>
                  </button>
                </div>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1.5">Headline</label>
                    <input 
                      required
                      type="text" 
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      placeholder="Title of development news"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1.5">Category</label>
                      <select 
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value as any})}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      >
                        <option>Urban</option>
                        <option>Rural</option>
                        <option>Regional</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1.5">Region</label>
                      <input 
                        type="text" 
                        value={formData.region}
                        onChange={(e) => setFormData({...formData, region: e.target.value})}
                        placeholder="e.g. Asia"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1.5">Summary</label>
                    <textarea 
                      required
                      rows={3}
                      value={formData.summary}
                      onChange={(e) => setFormData({...formData, summary: e.target.value})}
                      placeholder="Brief overview..."
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1.5">Publishing Status</label>
                    <div className="flex gap-2">
                      {['Draft', 'Review', 'Published'].map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setFormData({...formData, status: status as any})}
                          className={`flex-1 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border transition ${
                            formData.status === status 
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                              : 'bg-white border-slate-200 text-slate-400 hover:border-indigo-300'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-2">
                  <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-500 transition shadow-lg shadow-indigo-100">
                    {editingArticle ? 'Update Insight' : 'Save as Draft'}
                  </button>
                  <button type="button" onClick={closeForm} className="w-full py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition">Discard Changes</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminPortal;
