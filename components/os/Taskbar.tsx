import React, { useState, useEffect } from 'react';
import { Wifi, Volume2, Battery } from 'lucide-react';
import { AppId, WindowState } from '../../types';
import { APPS } from '../../constants';

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: string | null;
  onAppClick: (appId: AppId) => void;
  onStartClick: () => void;
  startOpen: boolean;
}

export const Taskbar: React.FC<TaskbarProps> = ({ 
  windows, 
  activeWindowId, 
  onAppClick, 
  onStartClick,
  startOpen
}) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter for unique apps that are open
  const openApps = Array.from(new Set(windows.map(w => w.appId)));

  return (
    <div className="h-12 bg-os-panel/90 backdrop-blur-md border-t border-os-border flex items-center justify-between px-2 fixed bottom-0 left-0 right-0 z-50">
      
      <div className="flex items-center gap-2 h-full">
        {/* Start Button */}
        <button 
          onClick={onStartClick}
          className={`h-10 w-10 flex items-center justify-center rounded hover:bg-white/10 transition-colors ${startOpen ? 'bg-white/10' : ''}`}
        >
           <span className="text-2xl filter drop-shadow-lg">🚽</span>
        </button>

        <div className="w-[1px] h-6 bg-os-border mx-1"></div>

        {/* Pinned Apps / Open Windows */}
        <div className="flex items-center gap-1">
          {Object.values(APPS).map(app => {
            const isOpen = openApps.includes(app.id);
            const isActive = windows.find(w => w.appId === app.id && w.id === activeWindowId);
            
            return (
              <button
                key={app.id}
                onClick={() => onAppClick(app.id)}
                className={`
                  relative h-10 w-10 flex items-center justify-center rounded transition-all duration-200 group
                  ${isActive ? 'bg-white/10' : 'hover:bg-white/5'}
                `}
              >
                <app.icon className={`w-5 h-5 ${app.color} transition-transform group-hover:-translate-y-0.5`} />
                {isOpen && (
                  <div className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${isActive ? 'bg-os-accent' : 'bg-slate-500'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-4 px-3 h-full hover:bg-white/5 rounded transition-colors cursor-default">
         <div className="flex gap-2 text-slate-400">
           <Wifi size={16} />
           <Volume2 size={16} />
           <Battery size={16} />
         </div>
         <div className="text-right">
           <div className="text-xs font-medium text-slate-200">
             {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
           </div>
           <div className="text-[10px] text-slate-400">
             {time.toLocaleDateString([], { month: 'short', day: 'numeric' })}
           </div>
         </div>
      </div>
    </div>
  );
};