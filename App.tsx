import React, { useState } from 'react';
import { Taskbar } from './components/os/Taskbar';
import { Window } from './components/os/Window';
import { StartMenu } from './components/os/StartMenu';
import { ChatApp } from './components/apps/ChatApp';
import { BrowserApp } from './components/apps/BrowserApp';
import { TerminalApp } from './components/apps/TerminalApp';
import { NotepadApp } from './components/apps/NotepadApp';
import { APPS, DEFAULT_WINDOW_POS, DEFAULT_WINDOW_SIZE, INITIAL_WALLPAPER } from './constants';
import { AppId, WindowState } from './types';

const App: React.FC = () => {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [zIndexCounter, setZIndexCounter] = useState(100);

  // --- Window Management ---

  const openApp = (appId: AppId) => {
    // Check if app allows multiple instances or just focuses existing
    // For simplicity, let's allow single instance for now for most apps
    const existingWindow = windows.find(w => w.appId === appId);
    
    if (existingWindow) {
      if (existingWindow.isMinimized) {
        setWindows(prev => prev.map(w => w.id === existingWindow.id ? { ...w, isMinimized: false } : w));
      }
      focusWindow(existingWindow.id);
      return;
    }

    const newWindow: WindowState = {
      id: `${appId}-${Date.now()}`,
      appId,
      title: APPS[appId].title,
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      position: { 
        x: DEFAULT_WINDOW_POS.x + (windows.length * 30), 
        y: DEFAULT_WINDOW_POS.y + (windows.length * 30) 
      },
      size: DEFAULT_WINDOW_SIZE,
      zIndex: zIndexCounter + 1,
    };

    setZIndexCounter(prev => prev + 1);
    setWindows(prev => [...prev, newWindow]);
    setActiveWindowId(newWindow.id);
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const minimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
    setActiveWindowId(null);
  };

  const maximizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
    focusWindow(id);
  };

  const focusWindow = (id: string) => {
    setZIndexCounter(prev => prev + 1);
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: zIndexCounter + 1, isMinimized: false } : w));
    setActiveWindowId(id);
    setStartOpen(false); // Close start menu when focusing a window
  };

  const moveWindow = (id: string, x: number, y: number) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, position: { x, y } } : w));
  };

  // --- Renders App Content Based on ID ---
  const renderAppContent = (appId: AppId) => {
    switch (appId) {
      case 'chat': return <ChatApp />;
      case 'browser': return <BrowserApp />;
      case 'terminal': return <TerminalApp />;
      case 'notes': return <NotepadApp />;
      default: return <div className="p-4 text-center text-slate-400">Work in Progress</div>;
    }
  };

  return (
    <div 
      className="h-screen w-screen overflow-hidden bg-cover bg-center select-none font-sans relative"
      style={{ backgroundImage: `url(${INITIAL_WALLPAPER})` }}
      onClick={() => setStartOpen(false)}
    >
      {/* Desktop Overlay for dimming/tinting */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

      {/* Desktop Icons Area (Clicking empty space closes start menu) */}
      <div className="absolute inset-0 p-4 grid grid-cols-1 grid-flow-col gap-4 w-fit content-start">
        {Object.values(APPS).map(app => (
          <button
            key={app.id}
            onClick={(e) => { e.stopPropagation(); openApp(app.id); }}
            className="flex flex-col items-center gap-2 p-2 rounded hover:bg-white/10 group w-24 transition-colors"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-slate-800/80 rounded-xl shadow-lg border border-slate-600 group-hover:scale-105 transition-transform">
               <app.icon className={`w-7 h-7 ${app.color}`} />
            </div>
            <span className="text-xs text-white drop-shadow font-medium text-center">{app.title}</span>
          </button>
        ))}
      </div>

      {/* Windows Layer */}
      {windows.map(window => (
        <Window
          key={window.id}
          windowState={window}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onMaximize={maximizeWindow}
          onFocus={focusWindow}
          onMove={moveWindow}
        >
          {renderAppContent(window.appId)}
        </Window>
      ))}

      {/* UI Overlay Layer */}
      <div className="absolute inset-0 pointer-events-none z-[9999]">
         <div className="pointer-events-auto w-full h-full relative">
            <StartMenu 
              isOpen={startOpen} 
              onClose={() => setStartOpen(false)}
              onLaunch={openApp}
            />
            <Taskbar 
              windows={windows}
              activeWindowId={activeWindowId}
              onAppClick={openApp}
              onStartClick={() => setStartOpen(!startOpen)}
              startOpen={startOpen}
            />
         </div>
      </div>
    </div>
  );
};

export default App;