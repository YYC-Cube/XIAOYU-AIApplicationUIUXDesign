import React from 'react';

export interface GlobalNavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  className?: string;
}

export const GlobalNavigation: React.FC<GlobalNavigationProps> = ({
  currentPage,
  onNavigate,
  className = '',
}) => {
  const navItems = [
    { id: 'home', label: '首页', icon: '🏠' },
    { id: 'video', label: '视频', icon: '📹' },
    { id: 'task', label: '任务', icon: '📋' },
    { id: 'create', label: '制作', icon: '🎨' },
    { id: 'schedule', label: '课表', icon: '📅' },
    { id: 'growth', label: '成长', icon: '📊' },
    { id: 'settings', label: '设置', icon: '⚙️' },
  ];

  return (
    <nav className={`global-navigation fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50 ${className}`}>
      <div className="container mx-auto px-2">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-colors min-w-0 flex-1 ${
                currentPage === item.id 
                  ? 'text-blue-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs font-medium whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};