import React from 'react';
import { Language } from '../types';

interface LanguageToggleProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ currentLanguage, onLanguageChange }) => {
  return (
    <div className="flex bg-slate-200 p-1 rounded-full w-fit mx-auto md:mx-0">
      <button
        onClick={() => onLanguageChange(Language.ENGLISH)}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
          currentLanguage === Language.ENGLISH
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        English
      </button>
      <button
        onClick={() => onLanguageChange(Language.CHINESE)}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
          currentLanguage === Language.CHINESE
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        中文
      </button>
    </div>
  );
};

export default LanguageToggle;