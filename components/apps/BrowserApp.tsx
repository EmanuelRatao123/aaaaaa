import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Search } from 'lucide-react';

export const BrowserApp: React.FC = () => {
  const [url, setUrl] = useState('https://skibidi-search.com');
  const [displayUrl, setDisplayUrl] = useState('https://skibidi-search.com');

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    setUrl(displayUrl);
  };

  return (
    <div className="h-full flex flex-col bg-slate-900">
      {/* Browser Toolbar */}
      <div className="h-10 bg-slate-800 border-b border-slate-700 flex items-center px-2 gap-2">
        <div className="flex gap-1">
          <button className="p-1.5 hover:bg-slate-700 rounded text-slate-400">
            <ArrowLeft size={16} />
          </button>
          <button className="p-1.5 hover:bg-slate-700 rounded text-slate-400">
            <ArrowRight size={16} />
          </button>
          <button className="p-1.5 hover:bg-slate-700 rounded text-slate-400">
            <RotateCw size={16} />
          </button>
        </div>
        <form onSubmit={handleNavigate} className="flex-1">
          <div className="relative">
            <input 
              type="text" 
              value={displayUrl}
              onChange={(e) => setDisplayUrl(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-full py-1 px-8 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
            />
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
          </div>
        </form>
      </div>
      
      {/* Mock Content */}
      <div className="flex-1 bg-white relative overflow-hidden flex flex-col items-center justify-center text-slate-800">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Goggle
          </h1>
          <div className="relative w-96 max-w-full">
            <input 
              disabled 
              placeholder="Search the Skibidi Web..." 
              className="w-full border border-gray-300 rounded-full py-3 px-5 shadow-sm bg-gray-50"
            />
          </div>
          <div className="flex gap-4 justify-center mt-4">
            <button className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded text-sm font-medium text-gray-700">
              Google Search
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded text-sm font-medium text-gray-700">
              I'm Feeling Lucky
            </button>
          </div>
          <p className="mt-8 text-sm text-gray-500">
            Warning: This is a simulation. No actual web browsing available.
          </p>
        </div>
      </div>
    </div>
  );
};