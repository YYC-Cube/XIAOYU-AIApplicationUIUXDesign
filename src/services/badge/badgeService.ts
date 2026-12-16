// Badge Service
// Manages badge system operations

import { Badge, BadgeStats, BadgeProgress, BadgeCategory } from '@/types/badge';

class BadgeService {
  private storageKey = 'xiaoyu_user_badges';
  private progressKey = 'xiaoyu_badge_progress';

  /**
   * 获取所有可用勋章
   */
  async getAllBadges(): Promise<Badge[]> {
    // 这里应该从API获取，现在使用本地数据
    return this.getMockBadges();
  }

  /**
   * 获取用户已获得的勋章
   */
  async getUserBadges(): Promise<Badge[]> {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      return JSON.parse(stored);
    }
    
    // 返回一些初始勋章
    const allBadges = await this.getAllBadges();
    const initialBadges = allBadges.slice(0, 3).map(badge => ({
      ...badge,
      earnedDate: new Date().toISOString(),
    }));
    
    this.saveUserBadges(initialBadges);
    return initialBadges;
  }

  /**
   * 保存用户勋章
   */
  private saveUserBadges(badges: Badge[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(badges));
  }

  /**
   * 检查勋章解锁条件
   */
  async checkUnlockConditions(badgeId: string): Promise<boolean> {
    const allBadges = await this.getAllBadges();
    const badge = allBadges.find(b => b.id === badgeId);
    
    if (!badge) return false;
    
    const progress = await this.getBadgeProgress(badgeId);
    
    // 检查所有条件是否满足
    return badge.unlockConditions.every(condition => {
      const currentValue = progress.find(p => p.badgeId === badgeId)?.currentValue || 0;
      return currentValue >= condition.threshold;
    });
  }

  /**
   * 奖励勋章给用户
   */
  async awardBadge(badgeId: string): Promise<Badge | null> {
    const allBadges = await this.getAllBadges();
    const badge = allBadges.find(b => b.id === badgeId);
    
    if (!badge) return null;
    
    const userBadges = await this.getUserBadges();
    
    // 检查是否已经拥有
    if (userBadges.some(b => b.id === badgeId)) {
      return null;
    }
    
    // 添加获得时间
    const earnedBadge = {
      ...badge,
      earnedDate: new Date().toISOString(),
    };
    
    userBadges.push(earnedBadge);
    this.saveUserBadges(userBadges);
    
    return earnedBadge;
  }

  /**
   * 更新勋章进度
   */
  async updateBadgeProgress(badgeId: string, value: number): Promise<void> {
    const progress = await this.getBadgeProgress(badgeId);
    const existingProgress = progress.find(p => p.badgeId === badgeId);
    
    if (existingProgress) {
      existingProgress.currentValue = value;
      existingProgress.lastUpdated = new Date().toISOString();
    } else {
      progress.push({
        badgeId,
        currentValue: value,
        lastUpdated: new Date().toISOString(),
      });
    }
    
    localStorage.setItem(this.progressKey, JSON.stringify(progress));
    
    // 检查是否可以解锁勋章
    const canUnlock = await this.checkUnlockConditions(badgeId);
    if (canUnlock) {
      await this.awardBadge(badgeId);
    }
  }

  /**
   * 获取勋章进度
   */
  async getBadgeProgress(badgeId: string): Promise<BadgeProgress[]> {
    const stored = localStorage.getItem(this.progressKey);
    if (stored) {
      return JSON.parse(stored);
    }
    return [];
  }

  /**
   * 获取勋章统计
   */
  async getBadgeStats(): Promise<BadgeStats> {
    const allBadges = await this.getAllBadges();
    const userBadges = await this.getUserBadges();
    
    const categories: BadgeCategory[] = ['学习成就', '文化探索', '社交互动', '创意制作'];
    const categoryProgress = categories.map(category => {
      const categoryBadges = allBadges.filter(b => b.category === category);
      const earnedInCategory = userBadges.filter(b => b.category === category);
      
      return {
        category,
        earned: earnedInCategory.length,
        total: categoryBadges.length,
        progress: categoryBadges.length > 0 
          ? (earnedInCategory.length / categoryBadges.length) * 100 
          : 0,
      };
    });
    
    return {
      totalBadges: allBadges.length,
      earnedBadges: userBadges.length,
      totalPoints: userBadges.reduce((sum, b) => sum + b.rarityValue, 0),
      categoryProgress,
    };
  }

  /**
   * Mock数据 - 实际应从API获取
   */
  private getMockBadges(): Badge[] {
    return [
      {
        id: 'badge-001',
        title: '阅读小能手',
        description: '完成10本绘本阅读',
        icon: '📚',
        category: '学习成就',
        rarity: 'common',
        rarityValue: 10,
        unlockConditions: [
          {
            id: 'cond-001',
            type: 'count',
            description: '阅读绘本',
            threshold: 10,
          },
        ],
      },
      {
        id: 'badge-002',
        title: '数学小天才',
        description: '数学练习连续7天打卡',
        icon: '🧮',
        category: '学习成就',
        rarity: 'rare',
        rarityValue: 25,
        unlockConditions: [
          {
            id: 'cond-002',
            type: 'streak',
            description: '连续打卡天数',
            threshold: 7,
          },
        ],
      },
      {
        id: 'badge-003',
        title: '文化探索者',
        description: '完成龙门石窟学习',
        icon: '🏛️',
        category: '文化探索',
        rarity: 'epic',
        rarityValue: 50,
        unlockConditions: [
          {
            id: 'cond-003',
            type: 'count',
            description: '完成文化内容学习',
            threshold: 1,
          },
        ],
      },
      {
        id: 'badge-004',
        title: '友谊之星',
        description: '邀请5位好友加入',
        icon: '⭐',
        category: '社交互动',
        rarity: 'rare',
        rarityValue: 30,
        unlockConditions: [
          {
            id: 'cond-004',
            type: 'count',
            description: '邀请好友数量',
            threshold: 5,
          },
        ],
      },
      {
        id: 'badge-005',
        title: '创意大师',
        description: '完成20个创意作品',
        icon: '🎨',
        category: '创意制作',
        rarity: 'epic',
        rarityValue: 60,
        unlockConditions: [
          {
            id: 'cond-005',
            type: 'count',
            description: '创意作品数量',
            threshold: 20,
          },
        ],
      },
      {
        id: 'badge-006',
        title: '河洛文化大使',
        description: '完成所有河洛文化学习',
        icon: '🏆',
        category: '文化探索',
        rarity: 'legendary',
        rarityValue: 100,
        unlockConditions: [
          {
            id: 'cond-006',
            type: 'count',
            description: '完成文化内容数量',
            threshold: 10,
          },
        ],
      },
      {
        id: 'badge-007',
        title: '坚持不懈',
        description: '连续学习30天',
        icon: '💪',
        category: '学习成就',
        rarity: 'legendary',
        rarityValue: 150,
        unlockConditions: [
          {
            id: 'cond-007',
            type: 'streak',
            description: '连续学习天数',
            threshold: 30,
          },
        ],
      },
      {
        id: 'badge-008',
        title: '视频达人',
        description: '观看50个学习视频',
        icon: '🎬',
        category: '学习成就',
        rarity: 'common',
        rarityValue: 15,
        unlockConditions: [
          {
            id: 'cond-008',
            type: 'count',
            description: '观看视频数量',
            threshold: 50,
          },
        ],
      },
      {
        id: 'badge-009',
        title: '知识问答王',
        description: '答对100道题目',
        icon: '🧠',
        category: '学习成就',
        rarity: 'rare',
        rarityValue: 40,
        unlockConditions: [
          {
            id: 'cond-009',
            type: 'count',
            description: '正确答题数量',
            threshold: 100,
          },
        ],
      },
      {
        id: 'badge-010',
        title: '洛阳通',
        description: '了解洛阳四大文化景点',
        icon: '🌟',
        category: '文化探索',
        rarity: 'epic',
        rarityValue: 80,
        unlockConditions: [
          {
            id: 'cond-010',
            type: 'count',
            description: '完成景点学习',
            threshold: 4,
          },
        ],
      },
    ];
  }
}

export const badgeService = new BadgeService();
