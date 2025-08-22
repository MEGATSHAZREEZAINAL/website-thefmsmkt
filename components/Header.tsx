import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4">
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          thefmsmkt
          <span className="text-cyan-400">.</span>
        </h1>
        <p className="text-sm text-slate-400">AI-Powered Marketing Suite</p>
      </div>
    </header>
  );
};

export default Header;
