// Badge System Type Definitions
// Based on YYC³-XY UI/UX Design Specification

export type BadgeCategory = '学习成就' | '文化探索' | '社交互动' | '创意制作';

export type BadgeRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface UnlockCondition {
  id: string;
  type: 'count' | 'score' | 'time' | 'streak' | 'combo';
  description: string;
  threshold: number;
  currentValue?: number;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: BadgeCategory;
  rarity: BadgeRarity;
  rarityValue: number; // 成就点数
  unlockConditions: UnlockCondition[];
  earnedDate?: string;
  progress?: number; // 当前进度
  isHidden?: boolean; // 隐藏勋章
  shareText?: string; // 分享文案
}

export interface BadgeStats {
  totalBadges: number;
  earnedBadges: number;
  totalPoints: number;
  categoryProgress: {
    category: BadgeCategory;
    earned: number;
    total: number;
    progress: number;
  }[];
}

export interface BadgeProgress {
  badgeId: string;
  currentValue: number;
  lastUpdated: string;
}
