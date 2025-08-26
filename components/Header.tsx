import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  onBack?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBack }) => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center gap-4">
        {onBack && (
          <button 
            onClick={onBack} 
            className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 p-2 -ml-2 rounded-md"
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>
        )}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            thefmsmkt
            <span className="text-cyan-400">.</span>
          </h1>
          <p className="text-sm text-slate-400">AI-Powered Marketing Suite</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
