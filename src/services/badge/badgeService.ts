/**
 * Badge Service - 勋章系统服务
 * 
 * @description
 * 提供勋章系统的核心业务逻辑，包括勋章获取、进度追踪、
 * 条件检查、统计数据等功能。
 * 
 * @features
 * - 勋章数据管理
 * - 用户勋章追踪
 * - 解锁条件验证
 * - 进度更新
 * - 统计数据生成
 * - 本地存储持久化
 * 
 * @performance
 * - 批量操作优化
 * - 缓存机制
 * - 异步处理
 * 
 * @security
 * - 数据验证
 * - 错误处理
 * - 降级方案
 * 
 * @author 小语AI应用团队
 * @version 1.0.0
 * @date 2025-12-29
 */

import type { Badge, BadgeStats, BadgeProgress, BadgeCategory } from '@/types/badge';

/**
 * 勋章服务类
 * 
 * @class BadgeService
 * @description 单例模式，管理所有勋章相关的业务逻辑
 */
class BadgeService {
  // ==================== 私有属性 ====================
  
  /** 用户勋章本地存储key */
  private readonly storageKey = 'xiaoyu_user_badges';
  
  /** 勋章进度本地存储key */
  private readonly progressKey = 'xiaoyu_badge_progress';
  
  /** 缓存的所有勋章数据 */
  private badgesCache: Badge[] | null = null;
  
  /** 缓存过期时间（毫秒） */
  private readonly cacheExpiry = 5 * 60 * 1000; // 5分钟
  
  /** 缓存时间戳 */
  private cacheTimestamp = 0;

  // ==================== 公共方法 ====================

  /**
   * 获取所有可用勋章
   * 
   * @description
   * 获取系统中所有定义的勋章列表。
   * 使用缓存机制减少重复计算。
   * 
   * @returns {Promise<Badge[]>} 勋章数组
   * @throws {Error} 数据加载失败时抛出错误
   * 
   * @example
   * ```typescript
   * const badges = await badgeService.getAllBadges();
   * console.log(`共有 ${badges.length} 个勋章`);
   * ```
   */
  async getAllBadges(): Promise<Badge[]> {
    try {
      // 检查缓存是否有效
      const now = Date.now();
      if (this.badgesCache && (now - this.cacheTimestamp) < this.cacheExpiry) {
        return this.badgesCache;
      }
      
      // TODO: 从API获取数据
      // const response = await fetch('/api/badges');
      // const badges = await response.json();
      
      // 当前使用mock数据
      const badges = this.getMockBadges();
      
      // 更新缓存
      this.badgesCache = badges;
      this.cacheTimestamp = now;
      
      return badges;
    } catch (error) {
      console.error('Failed to get all badges:', error);
      throw new Error('获取勋章列表失败');
    }
  }

  /**
   * 获取用户已获得的勋章
   * 
   * @description
   * 从本地存储获取用户已获得的勋章列表。
   * 如果是首次访问，会初始化一些默认勋章。
   * 
   * @returns {Promise<Badge[]>} 用户已获得的勋章数组
   * @throws {Error} 数据加载失败时抛出错误
   * 
   * @example
   * ```typescript
   * const earnedBadges = await badgeService.getUserBadges();
   * ```
   */
  async getUserBadges(): Promise<Badge[]> {
    try {
      const stored = localStorage.getItem(this.storageKey);
      
      if (stored) {
        const badges = JSON.parse(stored) as Badge[];
        // 验证数据完整性
        return this.validateBadges(badges);
      }
      
      // 首次访问，初始化默认勋章
      const allBadges = await this.getAllBadges();
      const initialBadges = allBadges.slice(0, 3).map(badge => ({
        ...badge,
        earnedDate: new Date().toISOString(),
      }));
      
      this.saveUserBadges(initialBadges);
      return initialBadges;
    } catch (error) {
      console.error('Failed to get user badges:', error);
      // 降级方案：返回空数组
      return [];
    }
  }

  /**
   * 检查勋章解锁条件
   * 
   * @description
   * 验证指定勋章的所有解锁条件是否满足
   * 
   * @param {string} badgeId - 勋章ID
   * @returns {Promise<boolean>} 是否满足解锁条件
   * 
   * @example
   * ```typescript
   * const canUnlock = await badgeService.checkUnlockConditions('badge-001');
   * if (canUnlock) {
   *   await badgeService.awardBadge('badge-001');
   * }
   * ```
   */
  async checkUnlockConditions(badgeId: string): Promise<boolean> {
    try {
      const allBadges = await this.getAllBadges();
      const badge = allBadges.find(b => b.id === badgeId);
      
      if (!badge) {
        console.warn(`Badge not found: ${badgeId}`);
        return false;
      }
      
      const progress = await this.getBadgeProgress(badgeId);
      
      // 检查所有条件是否满足
      return badge.unlockConditions.every(condition => {
        const currentValue = progress.find(p => p.badgeId === badgeId)?.currentValue || 0;
        return currentValue >= condition.threshold;
      });
    } catch (error) {
      console.error('Failed to check unlock conditions:', error);
      return false;
    }
  }

  /**
   * 奖励勋章给用户
   * 
   * @description
   * 将指定勋章添加到用户已获得列表。
   * 如果用户已拥有该勋章，则不重复添加。
   * 
   * @param {string} badgeId - 勋章ID
   * @returns {Promise<Badge | null>} 成功返回勋章对象，失败返回null
   * 
   * @example
   * ```typescript
   * const badge = await badgeService.awardBadge('badge-001');
   * if (badge) {
   *   console.log(`获得勋章：${badge.title}`);
   * }
   * ```
   */
  async awardBadge(badgeId: string): Promise<Badge | null> {
    try {
      const allBadges = await this.getAllBadges();
      const badge = allBadges.find(b => b.id === badgeId);
      
      if (!badge) {
        console.warn(`Badge not found: ${badgeId}`);
        return null;
      }
      
      const userBadges = await this.getUserBadges();
      
      // 检查是否已经拥有
      if (userBadges.some(b => b.id === badgeId)) {
        console.info(`User already has badge: ${badgeId}`);
        return null;
      }
      
      // 添加获得时间
      const earnedBadge: Badge = {
        ...badge,
        earnedDate: new Date().toISOString(),
      };
      
      userBadges.push(earnedBadge);
      this.saveUserBadges(userBadges);
      
      // TODO: 触发获得勋章事件
      // this.emitBadgeEarned(earnedBadge);
      
      return earnedBadge;
    } catch (error) {
      console.error('Failed to award badge:', error);
      throw new Error('奖励勋章失败');
    }
  }

  /**
   * 更新勋章进度
   * 
   * @description
   * 更新指定勋章的进度值。
   * 如果达到解锁条件，自动奖励勋章。
   * 
   * @param {string} badgeId - 勋章ID
   * @param {number} value - 新的进度值
   * @returns {Promise<void>}
   * 
   * @example
   * ```typescript
   * // 用户完成了一次阅读
   * await badgeService.updateBadgeProgress('badge-reading', 10);
   * ```
   */
  async updateBadgeProgress(badgeId: string, value: number): Promise<void> {
    try {
      // 验证输入
      if (value < 0) {
        throw new Error('Progress value cannot be negative');
      }
      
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
    } catch (error) {
      console.error('Failed to update badge progress:', error);
      throw new Error('更新勋章进度失败');
    }
  }

  /**
   * 获取勋章进度
   * 
   * @description
   * 获取所有勋章的进度数据
   * 
   * @param {string} [badgeId] - 可选的勋章ID，获取特定勋章进度
   * @returns {Promise<BadgeProgress[]>} 进度数组
   * 
   * @private
   */
  async getBadgeProgress(badgeId?: string): Promise<BadgeProgress[]> {
    try {
      const stored = localStorage.getItem(this.progressKey);
      const allProgress: BadgeProgress[] = stored ? JSON.parse(stored) : [];
      
      if (badgeId) {
        return allProgress.filter(p => p.badgeId === badgeId);
      }
      
      return allProgress;
    } catch (error) {
      console.error('Failed to get badge progress:', error);
      return [];
    }
  }

  /**
   * 获取勋章统计数据
   * 
   * @description
   * 计算并返回勋章系统的各项统计数据，
   * 包括总数、已获得数、成就点、分类进度等。
   * 
   * @returns {Promise<BadgeStats>} 统计数据对象
   * 
   * @example
   * ```typescript
   * const stats = await badgeService.getBadgeStats();
   * console.log(`总成就点：${stats.totalPoints}`);
   * ```
   */
  async getBadgeStats(): Promise<BadgeStats> {
    try {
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
    } catch (error) {
      console.error('Failed to get badge stats:', error);
      // 返回默认统计数据
      return {
        totalBadges: 0,
        earnedBadges: 0,
        totalPoints: 0,
        categoryProgress: [],
      };
    }
  }

  /**
   * 清除缓存
   * 
   * @description
   * 清除勋章数据缓存，强制下次获取最新数据
   * 
   * @example
   * ```typescript
   * badgeService.clearCache();
   * ```
   */
  clearCache(): void {
    this.badgesCache = null;
    this.cacheTimestamp = 0;
  }

  // ==================== 私有方法 ====================

  /**
   * 保存用户勋章到本地存储
   * 
   * @param {Badge[]} badges - 勋章数组
   * @private
   */
  private saveUserBadges(badges: Badge[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(badges));
    } catch (error) {
      console.error('Failed to save user badges:', error);
      // localStorage可能已满，尝试清理
      this.cleanupStorage();
    }
  }

  /**
   * 验证勋章数据完整性
   * 
   * @param {Badge[]} badges - 待验证的勋章数组
   * @returns {Badge[]} 验证后的勋章数组
   * @private
   */
  private validateBadges(badges: Badge[]): Badge[] {
    return badges.filter(badge => {
      // 验证必填字段
      return (
        badge.id &&
        badge.title &&
        badge.category &&
        badge.rarity &&
        typeof badge.rarityValue === 'number'
      );
    });
  }

  /**
   * 清理本地存储
   * 
   * @description
   * 当localStorage空间不足时，清理旧数据
   * 
   * @private
   */
  private cleanupStorage(): void {
    try {
      // 可以清理一些不重要的缓存数据
      console.warn('localStorage is full, attempting cleanup');
      // TODO: 实现更智能的清理逻辑
    } catch (error) {
      console.error('Storage cleanup failed:', error);
    }
  }

  /**
   * 获取Mock勋章数据
   * 
   * @description
   * 提供测试用的勋章数据。
   * 在实际项目中应该从API获取。
   * 
   * @returns {Badge[]} Mock勋章数组
   * @private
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

/**
 * 导出勋章服务单例
 * 
 * @example
 * ```typescript
 * import { badgeService } from '@/services/badge/badgeService';
 * 
 * const badges = await badgeService.getAllBadges();
 * ```
 */
export const badgeService = new BadgeService();

/**
 * 导出类型（用于测试）
 */
export type { BadgeService };
