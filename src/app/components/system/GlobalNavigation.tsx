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
    { id: 'growth', label: '成长', icon: '📊' },
    { id: 'culture', label: '文化', icon: '🏛️' },
    { id: 'learning', label: '学习', icon: '📚' },
    { id: 'profile', label: '我的', icon: '👤' },
  ];

  return (
    <nav className={`global-navigation fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                currentPage === item.id 
                  ? 'text-purple-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};
