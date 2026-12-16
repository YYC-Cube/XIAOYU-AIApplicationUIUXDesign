import React from 'react';
import { UserData } from '@/types';

export interface HeaderProps {
  userData?: UserData;
  onProfileClick?: () => void;
  onNotificationClick?: () => void;
  onSettingsClick?: () => void;
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({
  userData,
  onProfileClick,
  onNotificationClick,
  onSettingsClick,
  className = '',
}) => {
  return (
    <header className={`bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg ${className}`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl">
              🌟
            </div>
            <div>
              <h1 className="text-white font-bold">小语AI应用</h1>
              <p className="text-white/90 text-xs">河洛文化成长伙伴</p>
            </div>
          </div>
          
          {userData && (
            <div className="flex items-center gap-3">
              <button
                onClick={onSettingsClick}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <span className="text-xl">⚙️</span>
              </button>

              <button
                onClick={onNotificationClick}
                className="relative w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <span className="text-xl">🔔</span>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </div>
              </button>
              
              <button
                onClick={onProfileClick}
                className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 hover:bg-white/30 transition-colors"
              >
                <span className="text-2xl">{userData.avatar}</span>
                <span className="text-sm font-medium text-white">{userData.name}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};