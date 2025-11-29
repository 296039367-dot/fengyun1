import React, { useState } from 'react';
import { Language } from '../types';
import LanguageToggle from './LanguageToggle';

interface SearchViewProps {
  onSearch: (term: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  isLoading: boolean;
}

const SearchView: React.FC<SearchViewProps> = ({ onSearch, language, setLanguage, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 animate-fade-in">
      <div className="w-full max-w-2xl text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 tracking-tight">
            WikiGenius
          </h1>
          <p className="text-lg text-slate-600 max-w-lg mx-auto leading-relaxed">
            {language === Language.ENGLISH 
              ? "Discover the world through AI-generated visual encyclopedias." 
              : "通过 AI 生成的视觉百科全书，探索世界。"}
          </p>
        </div>

        <LanguageToggle currentLanguage={language} onLanguageChange={setLanguage} />

        <form onSubmit={handleSubmit} className="relative w-full max-w-xl mx-auto group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            className="w-full pl-11 pr-4 py-4 bg-white border-2 border-slate-200 rounded-2xl shadow-sm text-lg focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            placeholder={language === Language.ENGLISH ? "Search for a topic (e.g., 'Quantum Physics', 'Tigers')..." : "搜索主题 (例如: '量子物理', '老虎')..."}
          />
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white px-6 rounded-xl font-medium transition-colors"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            )}
          </button>
        </form>
        
        {/* Helper tags */}
        <div className="flex flex-wrap justify-center gap-2 text-sm text-slate-500">
           {language === Language.ENGLISH ? (
             <>
               <span className="bg-white px-3 py-1 rounded-full border border-slate-200">Try: The Great Wall</span>
               <span className="bg-white px-3 py-1 rounded-full border border-slate-200">Try: Photosynthesis</span>
               <span className="bg-white px-3 py-1 rounded-full border border-slate-200">Try: Renaissance</span>
             </>
           ) : (
             <>
               <span className="bg-white px-3 py-1 rounded-full border border-slate-200">试一试: 长城</span>
               <span className="bg-white px-3 py-1 rounded-full border border-slate-200">试一试: 光合作用</span>
               <span className="bg-white px-3 py-1 rounded-full border border-slate-200">试一试: 文艺复兴</span>
             </>
           )}
        </div>
      </div>
    </div>
  );
};

export default SearchView;