export type AppId = 'chat' | 'browser' | 'terminal' | 'settings' | 'camera' | 'notes';

export interface AppConfig {
  id: AppId;
  title: string;
  icon: any; // Lucide icon component type
  color: string;
}

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}

export interface SystemState {
  windows: WindowState[];
  activeWindowId: string | null;
  launcherOpen: boolean;
  theme: 'dark' | 'light';
  wallpaper: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}