
import React, { useState, useEffect } from 'react';
import { NewsArticle } from '../types';
import { getPlanningSummary } from '../services/geminiService';

interface ArticleCardProps {
  article: NewsArticle;
  featured?: boolean;
  isBookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, featured, isBookmarked, onToggleBookmark }) => {
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [showFullArticleModal, setShowFullArticleModal] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    if (showAnalysisModal || showFullArticleModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showAnalysisModal, showFullArticleModal]);

  const handleAIAnalysis = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowAnalysisModal(true);
    if (aiAnalysis) return;
    
    setLoading(true);
    getPlanningSummary(article.title, article.summary).then(summary => {
      setAiAnalysis(summary || 'Analysis could not be generated at this time.');
      setLoading(false);
    });
  };

  const handleReadMore = () => {
    setShowFullArticleModal(true);
  };

  const handleLinkedInShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = encodeURIComponent(window.location.href);
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    window.open(linkedinUrl, '_blank', 'width=600,height=600,resizable=yes');
  };

  return (
    <>
      <div 
        onClick={handleReadMore}
        className={`group cursor-pointer relative bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${featured ? 'md:flex md:h-[450px]' : 'flex flex-col h-full'}`}
      >
        <div className={`relative overflow-hidden shrink-0 bg-slate-100 ${featured ? 'md:w-3/5 h-64 md:h-full' : 'aspect-video'}`}>
          {!imgLoaded && (
            <div className="absolute inset-0 animate-pulse bg-slate-200 flex items-center justify-center">
              <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
          )}
          <img 
            src={article.imageUrl} 
            alt={article.title}
            onLoad={() => setImgLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-60 pointer-events-none" />
          
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            <div className="flex gap-2">
              <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
                {article.category}
              </span>
              {article.isLive && (
                <span className="bg-rose-500/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                  Live Update
                </span>
              )}
            </div>
            {article.status === 'Published' && (
              <span className="bg-emerald-500/90 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] text-white shadow-lg w-max flex items-center gap-1">
                <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Verified Intelligence
              </span>
            )}
          </div>
          
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-2 group-hover:translate-x-0">
            <button 
              onClick={(e) => { e.stopPropagation(); onToggleBookmark?.(article.id); }}
              className={`p-2.5 rounded-full backdrop-blur-md transition shadow-lg ${isBookmarked ? 'bg-indigo-600 text-white' : 'bg-white/90 text-slate-600 hover:bg-white'}`}
              title="Bookmark article"
            >
              <svg className="w-4 h-4" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
            <button 
              onClick={handleLinkedInShare}
              className="p-2.5 rounded-full bg-white/90 text-slate-600 backdrop-blur-md hover:bg-[#0077b5] hover:text-white transition shadow-lg"
              title="Share to LinkedIn"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </button>
          </div>
        </div>

        <div className={`p-6 md:p-8 flex flex-col flex-grow ${featured ? 'md:w-2/5 justify-center' : ''}`}>
          <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
            <span>{article.region}</span>
            <span>•</span>
            <span>{article.date}</span>
          </div>
          
          <h3 className={`font-bold text-slate-900 group-hover:text-indigo-600 transition-colors duration-300 ${featured ? 'text-3xl md:text-4xl font-serif mb-6 leading-tight' : 'text-xl mb-3 leading-snug'}`}>
            {article.title}
          </h3>
          
          <p className={`text-slate-600 leading-relaxed mb-6 ${featured ? 'text-lg line-clamp-4' : 'text-sm line-clamp-3'}`}>
            {article.summary}
          </p>

          <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-slate-100 p-0.5 border border-slate-200 shadow-inner">
                <img 
                  src={`https://i.pravatar.cc/150?u=${article.author}`} 
                  alt={article.author} 
                  className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-900">{article.author}</span>
                <span className="text-[10px] text-slate-400 font-medium">Policy Analyst</span>
              </div>
            </div>
            
            <button 
              onClick={handleAIAnalysis}
              className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all duration-300 group/btn shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              <span className="text-[10px] font-bold uppercase tracking-wider">AI Insight</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full Article Modal */}
      {showFullArticleModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-0 md:p-10">
          <div 
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-500"
            onClick={() => setShowFullArticleModal(false)}
          />
          <div className="relative bg-white w-full h-full md:max-w-5xl md:h-auto md:max-h-[90vh] md:rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-10 duration-500 ease-out">
            <div className="absolute top-6 right-6 z-20">
              <button 
                onClick={() => setShowFullArticleModal(false)}
                className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-slate-900 hover:bg-white transition-all"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              <div className="relative w-full aspect-[21/9] bg-slate-100">
                <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              </div>

              <div className="px-6 md:px-20 -mt-16 md:-mt-24 relative z-10 pb-20">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-200">
                    {article.category}
                  </span>
                  <span className="bg-white text-slate-400 border border-slate-100 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
                    {article.region}
                  </span>
                  {article.status === 'Published' && (
                    <span className="bg-emerald-100 text-emerald-700 border border-emerald-200 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-sm flex items-center gap-2">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      Verified Intelligence Report
                    </span>
                  )}
                </div>

                <h1 className="text-4xl md:text-6xl font-serif font-black text-slate-900 mb-8 leading-tight">
                  {article.title}
                </h1>

                <div className="flex items-center gap-6 py-8 border-y border-slate-100 mb-10">
                  <div className="flex items-center gap-3">
                    <img src={`https://i.pravatar.cc/150?u=${article.author}`} className="w-12 h-12 rounded-full ring-4 ring-indigo-50" alt="" />
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-slate-900">{article.author}</span>
                      <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Lead Strategist</span>
                    </div>
                  </div>
                  <div className="h-8 w-px bg-slate-100 hidden sm:block"></div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Published</span>
                    <span className="text-sm font-bold text-slate-600">{article.date}</span>
                  </div>
                  <div className="h-8 w-px bg-slate-100 hidden sm:block"></div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Read Time</span>
                    <span className="text-sm font-bold text-slate-600">{article.readTime}</span>
                  </div>
                </div>

                <div className="max-w-3xl">
                  <p className="text-xl md:text-2xl font-medium text-slate-600 mb-10 leading-relaxed italic border-l-4 border-indigo-600 pl-8">
                    {article.summary}
                  </p>
                  
                  <div className="prose prose-slate prose-lg max-w-none text-slate-800 leading-loose">
                    {article.content ? (
                      <div className="whitespace-pre-wrap">{article.content}</div>
                    ) : (
                      <div className="space-y-6">
                        <p>
                          In recent developments, the {article.category} context in the {article.region} region has seen unprecedented shifts. This report examines the critical infrastructure milestones and policy decisions shaping the future of regional growth.
                        </p>
                        <p>
                          Stakeholders are increasingly focusing on sustainable integration, prioritizing community-centric designs that bridge the gap between development speed and long-term environmental viability. The data suggests that for projects of this scale, the primary bottleneck remains the synchronization of cross-border regulatory frameworks.
                        </p>
                        <p className="bg-slate-50 p-10 rounded-[2rem] border border-slate-100 font-medium">
                          "The success of these regional projects depends entirely on the transparency of the RACI model applied during the planning phase. Without clear Accountability, development stalled across multiple corridors in early 2024."
                        </p>
                        <p>
                          As we move into the next quarter, Nexis Global will continue to track the specific urbanization metrics and infrastructure scores associated with this initiative. Early forecasts suggest a 12% rise in regional connectivity efficiency if the current trajectory maintains its pace.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Analysis Modal */}
      {showAnalysisModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 md:p-10">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setShowAnalysisModal(false)}
          />
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-indigo-600 text-white">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-white/20 rounded-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest">NEXIS Intelligence</h4>
                  <p className="text-[10px] text-indigo-100 uppercase font-medium">Strategic Planning Analysis</p>
                </div>
              </div>
              <button 
                onClick={() => setShowAnalysisModal(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="p-8 overflow-y-auto max-h-[70vh]">
              <div className="mb-6">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1 block">Analyzing:</span>
                <h2 className="text-2xl font-serif font-bold text-slate-900 leading-tight">
                  {article.title}
                </h2>
              </div>

              {loading ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full animate-ping"></div>
                    </div>
                  </div>
                  <p className="mt-6 text-slate-500 font-medium animate-pulse">
                    Synthesizing urban development data...
                  </p>
                </div>
              ) : (
                <div className="prose prose-slate max-w-none">
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 mb-6">
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Analysis Summary</h5>
                    <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-sm">
                      {aiAnalysis}
                    </div>
                  </div>
                  <div className="flex items-center text-xs text-slate-400 italic">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Generated by NEXIS Gemini Engine. This analysis is for strategic advisory purposes.
                  </div>
                </div>
              )}
            </div>

            {!loading && (
              <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex justify-end space-x-3">
                <button 
                  onClick={() => setShowAnalysisModal(false)}
                  className="px-6 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Close
                </button>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(aiAnalysis);
                    alert('Analysis copied to clipboard!');
                  }}
                  className="px-6 py-2 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-shadow shadow-sm"
                >
                  Copy Analysis
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ArticleCard;
