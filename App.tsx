import React, { useState, useCallback } from 'react';
import { EncyclopediaEntry, Language } from './types';
import { generateEncyclopediaText, generateEncyclopediaImage } from './services/geminiService';
import SearchView from './components/SearchView';
import EncyclopediaView from './components/EncyclopediaView';

const App: React.FC = () => {
  // State
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [data, setData] = useState<EncyclopediaEntry | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Handlers
  const handleSearch = useCallback(async (term: string) => {
    setIsLoading(true);
    setError(null);
    setData(null);
    setImageUrl(null);
    setHasSearched(true);

    try {
      // Execute text and image generation in parallel for better performance
      const [textData, imageBase64] = await Promise.all([
        generateEncyclopediaText(term, language),
        generateEncyclopediaImage(term)
      ]);

      setData(textData);
      setImageUrl(imageBase64);

    } catch (err: any) {
      console.error("Error generating content:", err);
      setError("Failed to generate encyclopedia entry. Please try a different topic.");
    } finally {
      setIsLoading(false);
    }
  }, [language]);

  const handleBack = () => {
    setHasSearched(false);
    setData(null);
    setImageUrl(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900 font-sans selection:bg-blue-200">
      
      {/* Loading Overlay when active and data is not yet ready */}
      {isLoading && hasSearched && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center animate-fade-in">
          <div className="relative w-24 h-24 mb-6">
            <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
               <span className="text-2xl">🧠</span>
            </div>
          </div>
          <p className="text-xl font-medium text-slate-700 animate-pulse">
            {language === Language.ENGLISH ? "Consulting the library..." : "正在查阅图书馆..."}
          </p>
          <p className="text-sm text-slate-500 mt-2">Generating detailed content and illustrations</p>
        </div>
      )}

      {/* Main Content Area */}
      {!hasSearched && (
        <SearchView 
          onSearch={handleSearch} 
          language={language} 
          setLanguage={setLanguage} 
          isLoading={isLoading} 
        />
      )}

      {hasSearched && !isLoading && !error && data && (
        <EncyclopediaView 
          data={data} 
          imageUrl={imageUrl} 
          onBack={handleBack} 
        />
      )}

      {/* Error View */}
      {hasSearched && error && !isLoading && (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
           <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md text-center border border-red-100">
             <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
               <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
               </svg>
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">Oops! Something went wrong</h3>
             <p className="text-slate-600 mb-6">{error}</p>
             <button 
               onClick={handleBack}
               className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
             >
               Try Again
             </button>
           </div>
        </div>
      )}

    </div>
  );
};

export default App;