
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full glass px-6 py-4 flex items-center justify-between shadow-2xl border-b border-white/5">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500 blur-lg opacity-30 animate-pulse"></div>
          <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            <span className="text-2xl drop-shadow-md text-white z-10">💎</span>
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-outfit font-black tracking-tight text-white leading-none">SUPER<span className="text-blue-500">AI</span></h1>
          <div className="flex items-center gap-2 mt-1.5">
            <div className="flex gap-0.5">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse delay-75"></span>
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse delay-150"></span>
            </div>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Gemini 3 Pro Engine ⚡</p>
          </div>
        </div>
      </div>
      
      <div className="hidden lg:flex items-center gap-8">
        <div className="flex flex-col items-end">
          <span className="text-[9px] text-slate-500 font-black uppercase tracking-[0.2em]">Créateur</span>
          <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Benit Madimba 👑</span>
        </div>
        <div className="h-8 w-px bg-white/10"></div>
        <div className="flex flex-col items-end">
          <span className="text-[9px] text-slate-500 font-black uppercase tracking-[0.2em]">Technologie</span>
          <span className="text-sm font-bold text-slate-300">Thinking Mode ON 🧠</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
