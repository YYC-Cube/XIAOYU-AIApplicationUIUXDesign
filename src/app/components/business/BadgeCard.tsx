import React from 'react';
import type { Badge, BadgeRarity } from '@/types/badge';
import { Card } from '../foundation/Card';
import { Progress } from '../foundation/Progress';

export interface BadgeCardProps {
  badge: Badge;
  isEarned: boolean;
  onClick?: () => void;
  showProgress?: boolean;
  className?: string;
}

export const BadgeCard: React.FC<BadgeCardProps> = ({
  badge,
  isEarned,
  onClick,
  showProgress = true,
  className = '',
}) => {
  const getRarityColor = (rarity: BadgeRarity): string => {
    switch (rarity) {
      case 'common':
        return 'from-gray-400 to-gray-500';
      case 'rare':
        return 'from-blue-400 to-blue-600';
      case 'epic':
        return 'from-purple-400 to-purple-600';
      case 'legendary':
        return 'from-yellow-400 to-orange-500';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  const getRarityText = (rarity: BadgeRarity): string => {
    switch (rarity) {
      case 'common':
        return '普通';
      case 'rare':
        return '稀有';
      case 'epic':
        return '史诗';
      case 'legendary':
        return '传说';
      default:
        return '';
    }
  };

  const progress = badge.progress || 0;
  const totalThreshold = badge.unlockConditions.reduce(
    (sum, cond) => sum + cond.threshold,
    0
  );
  const progressPercent = totalThreshold > 0 ? (progress / totalThreshold) * 100 : 0;

  return (
    <Card
      className={`badge-card ${className} ${!isEarned ? 'opacity-60 grayscale' : ''} cursor-pointer hover:scale-105 transition-all duration-300`}
      onClick={onClick}
    >
      <div className="text-center p-2">
        {/* 勋章图标 */}
        <div
          className={`w-16 h-16 mx-auto mb-2 rounded-full bg-gradient-to-br ${getRarityColor(
            badge.rarity
          )} flex items-center justify-center text-3xl shadow-lg ${
            isEarned ? 'animate-pulse-slow' : ''
          }`}
        >
          {isEarned ? (
            badge.icon
          ) : (
            <span className="opacity-50">{badge.icon}</span>
          )}
        </div>

        {/* 勋章标题 */}
        <h4 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-1">
          {badge.title}
        </h4>

        {/* 稀有度标签 */}
        <div className="mb-2">
          <span
            className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r ${getRarityColor(
              badge.rarity
            )} text-white`}
          >
            {getRarityText(badge.rarity)}
          </span>
        </div>

        {/* 描述 */}
        <p className="text-xs text-gray-600 mb-2 line-clamp-2">
          {badge.description}
        </p>

        {/* 进度条 */}
        {!isEarned && showProgress && badge.progress !== undefined && (
          <div className="mt-2">
            <Progress value={progressPercent} className="h-1" />
            <p className="text-xs text-gray-500 mt-1">
              {Math.round(progressPercent)}% 完成
            </p>
          </div>
        )}

        {/* 获得时间 */}
        {isEarned && badge.earnedDate && (
          <div className="mt-2">
            <p className="text-xs text-green-600 font-medium">
              ✓ 已获得
            </p>
            <p className="text-xs text-gray-400">
              {new Date(badge.earnedDate).toLocaleDateString('zh-CN')}
            </p>
          </div>
        )}

        {/* 成就点数 */}
        <div className="mt-2 pt-2 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            🏆 {badge.rarityValue} 点
          </span>
        </div>
      </div>
    </Card>
  );
};