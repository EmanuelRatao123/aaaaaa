import React from 'react';
import { Search, Power } from 'lucide-react';
import { APPS } from '../../constants';
import { AppId } from '../../types';

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunch: (appId: AppId) => void;
}

export const StartMenu: React.FC<StartMenuProps> = ({ isOpen, onClose, onLaunch }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute bottom-14 left-2 w-[400px] h-[500px] bg-os-panel/95 backdrop-blur-xl border border-os-border rounded-xl shadow-2xl flex flex-col overflow-hidden z-50 animate-in slide-in-from-bottom-5 duration-200">
      {/* Search Bar */}
      <div className="p-4 border-b border-os-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search apps, files, and settings..." 
            className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-os-accent placeholder-slate-500"
            autoFocus
          />
        </div>
      </div>

      {/* Pinned Apps Grid */}
      <div className="flex-1 p-6 overflow-y-auto">
        <h3 className="text-xs font-semibold text-slate-400 mb-4 px-2">Pinned</h3>
        <div className="grid grid-cols-4 gap-4">
          {Object.values(APPS).map((app) => (
            <button
              key={app.id}
              onClick={() => { onLaunch(app.id); onClose(); }}
              className="flex flex-col items-center gap-2 p-2 hover:bg-white/5 rounded-lg transition-colors group"
            >
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform border border-slate-700">
                <app.icon className={`w-6 h-6 ${app.color}`} />
              </div>
              <span className="text-xs text-slate-300 font-medium truncate w-full text-center">
                {app.title}
              </span>
            </button>
          ))}
        </div>

        <h3 className="text-xs font-semibold text-slate-400 mt-6 mb-4 px-2">Recommended</h3>
        <div className="space-y-1">
          <div className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg cursor-pointer">
            <div className="w-8 h-8 bg-blue-500/20 rounded flex items-center justify-center text-blue-400">
              <span className="text-xs font-bold">DOC</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-slate-200">Skibidi_Manifesto.txt</span>
              <span className="text-xs text-slate-500">Just now</span>
            </div>
          </div>
          <div className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg cursor-pointer">
             <div className="w-8 h-8 bg-purple-500/20 rounded flex items-center justify-center text-purple-400">
              <span className="text-xs font-bold">IMG</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-slate-200">toilet_meme_v4.png</span>
              <span className="text-xs text-slate-500">2 hours ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* User Footer */}
      <div className="p-4 bg-slate-900/50 border-t border-os-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-xs">
            Admin
          </div>
          <span className="text-sm font-medium text-slate-200">Skibidi User</span>
        </div>
        <button className="p-2 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-lg transition-colors">
          <Power size={18} />
        </button>
      </div>
    </div>
  );
};