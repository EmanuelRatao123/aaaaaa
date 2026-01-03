import { MessageSquare, Globe, Terminal, Settings, Camera, FileText } from 'lucide-react';
import { AppConfig } from './types';

export const INITIAL_WALLPAPER = "https://picsum.photos/seed/skibidi_os_wallpaper/1920/1080";

export const APPS: Record<string, AppConfig> = {
  chat: { id: 'chat', title: 'Skibidi AI', icon: MessageSquare, color: 'text-purple-400' },
  browser: { id: 'browser', title: 'Web Surfer', icon: Globe, color: 'text-blue-400' },
  terminal: { id: 'terminal', title: 'Hacker Term', icon: Terminal, color: 'text-green-400' },
  notes: { id: 'notes', title: 'Rizz Notes', icon: FileText, color: 'text-yellow-400' },
  camera: { id: 'camera', title: 'Selfie Cam', icon: Camera, color: 'text-pink-400' },
  settings: { id: 'settings', title: 'Settings', icon: Settings, color: 'text-gray-400' },
};

export const DEFAULT_WINDOW_SIZE = { width: 600, height: 450 };
export const DEFAULT_WINDOW_POS = { x: 100, y: 50 };
