import React from 'react';
import { UserData } from '@/types';

export interface WelcomeSectionProps {
  userData: UserData;
  className?: string;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  userData,
  className = '',
}) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 6) return '夜深了';
    if (hour < 12) return '早上好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    return '晚上好';
  };

  return (
    <div className={`welcome-section bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-8 ${className}`}>
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-4xl shadow-lg">
          {userData.avatar}
        </div>
        <div className="flex-1">
          <h2 className="text-gray-900 mb-1">
            {getGreeting()}，{userData.name}！
          </h2>
          <p className="text-gray-600">
            {userData.growthStage} · 继续你的学习之旅吧 ✨
          </p>
        </div>
      </div>
      
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-purple-600 mb-1">15</p>
          <p className="text-gray-600 text-xs">学习天数</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-pink-600 mb-1">8</p>
          <p className="text-gray-600 text-xs">完成课程</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-orange-600 mb-1">4</p>
          <p className="text-gray-600 text-xs">获得成就</p>
        </div>
      </div>
    </div>
  );
};
