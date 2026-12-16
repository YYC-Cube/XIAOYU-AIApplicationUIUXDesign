import React from 'react';
import { HomeOutlined, BookOutlined, CompassOutlined, UserOutlined } from '@ant-design/icons';

export const GlobalNavigation: React.FC<any> = ({ currentPage, onNavigate }) => {
  const items = [
    { key: 'home', icon: <HomeOutlined />, label: '首页' },
    { key: 'growth', icon: <BookOutlined />, label: '成长' },
    { key: 'culture', icon: <CompassOutlined />, label: '探索' },
    { key: 'profile', icon: <UserOutlined />, label: '我的' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-6 flex justify-between items-center z-50">
      {items.map(item => (
        <button
          key={item.key}
          onClick={() => onNavigate(item.key)}
          className={`flex flex-col items-center gap-1 ${currentPage === item.key ? 'text-purple-600' : 'text-gray-400'}`}
        >
          <span className="text-xl">{item.icon}</span>
          <span className="text-xs">{item.label}</span>
        </button>
      ))}
    </div>
  );
};
