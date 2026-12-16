/**
 * BadgesPage - 勋章殿堂页面
 * 
 * @description
 * 展示用户的勋章收集情况，包括已获得勋章、待解锁勋章、分类进度等。
 * 支持筛选、详情查看、分享等功能。
 * 
 * @features
 * - 勋章网格展示（响应式布局）
 * - 分类进度可视化
 * - 勋章筛选（全部/已获得/待解锁/稀有）
 * - 勋章详情弹窗
 * - 解锁条件追踪
 * - 成就点数统计
 * - 社交分享功能
 * 
 * @performance
 * - 使用React.memo优化渲染
 * - useMemo缓存计算结果
 * - useCallback缓存事件处理函数
 * 
 * @accessibility
 * - 键盘导航支持
 * - ARIA标签完善
 * - 屏幕阅读器友好
 * 
 * @author 小语AI应用团队
 * @version 1.0.0
 * @date 2025-12-29
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { Badge, BadgeCategory, BadgeStats } from '@/types/badge';
import { badgeService } from '@/services/badge/badgeService';
import { BadgeCard } from '../business/BadgeCard';
import { Card } from '../foundation/Card';
import { Button } from '../foundation/Button';
import { Progress } from '../foundation/Progress';
import { PageNavigation } from '../layout/PageNavigation';

/**
 * 勋章筛选类型
 */
type BadgeFilter = 'all' | 'earned' | 'unearned' | 'rare';

/**
 * 勋章殿堂页面组件
 */
export const BadgesPage: React.FC = React.memo(() => {
  // ==================== 状态管理 ====================
  
  /** 所有勋章列表 */
  const [allBadges, setAllBadges] = useState<Badge[]>([]);
  
  /** 已获得勋章列表 */
  const [earnedBadges, setEarnedBadges] = useState<Badge[]>([]);
  
  /** 未获得勋章列表 */
  const [unearnedBadges, setUnearnedBadges] = useState<Badge[]>([]);
  
  /** 当前选中的勋章 */
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  
  /** 详情弹窗显示状态 */
  const [modalVisible, setModalVisible] = useState(false);
  
  /** 当前激活的筛选标签 */
  const [activeTab, setActiveTab] = useState<BadgeFilter>('all');
  
  /** 勋章统计数据 */
  const [stats, setStats] = useState<BadgeStats | null>(null);
  
  /** 加载状态 */
  const [loading, setLoading] = useState(true);
  
  /** 错误信息 */
  const [error, setError] = useState<string | null>(null);

  // ==================== 生命周期 ====================
  
  /**
   * 组件挂载时加载勋章数据
   */
  useEffect(() => {
    loadBadges();
  }, []);

  // ==================== 数据加载 ====================
  
  /**
   * 加载勋章数据
   * 
   * @description
   * 从服务层获取所有勋章、用户已获得勋章和统计数据
   * 
   * @async
   * @throws {Error} 加载失败时抛出错误
   */
  const loadBadges = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // 并行请求提升性能
      const [badges, earned, badgeStats] = await Promise.all([
        badgeService.getAllBadges(),
        badgeService.getUserBadges(),
        badgeService.getBadgeStats(),
      ]);
      
      setAllBadges(badges);
      setEarnedBadges(earned);
      
      // 计算未获得勋章
      setUnearnedBadges(
        badges.filter(b => !earned.some(e => e.id === b.id))
      );
      
      setStats(badgeStats);
    } catch (err) {
      console.error('Failed to load badges:', err);
      setError('加载勋章数据失败，请刷新页面重试');
    } finally {
      setLoading(false);
    }
  }, []);

  // ==================== 事件处理 ====================
  
  /**
   * 处理勋章点击事件
   * 
   * @param badge - 被点击的勋章
   */
  const handleBadgeClick = useCallback((badge: Badge) => {
    setSelectedBadge(badge);
    setModalVisible(true);
  }, []);

  /**
   * 关闭详情弹窗
   */
  const handleCloseModal = useCallback(() => {
    setModalVisible(false);
    // 延迟清空选中勋章，避免关闭动画时看到内容变化
    setTimeout(() => setSelectedBadge(null), 300);
  }, []);

  /**
   * 处理分享功能
   * 
   * @description
   * 优先使用Web Share API，降级到复制到剪贴板
   * 
   * @async
   */
  const handleShare = useCallback(async () => {
    if (!selectedBadge) return;
    
    const shareData = {
      title: `我获得了${selectedBadge.title}勋章！`,
      text: selectedBadge.description,
      url: window.location.href,
    };
    
    try {
      // 优先使用Web Share API
      if (navigator.share && navigator.canShare?.(shareData)) {
        await navigator.share(shareData);
      } else {
        // 降级方案：复制到剪贴板
        const shareText = `我在小语AI应用获得了"${selectedBadge.title}"勋章！${selectedBadge.description}`;
        await navigator.clipboard.writeText(shareText);
        alert('分享内容已复制到剪贴板');
      }
    } catch (err) {
      // 用户取消分享或其他错误
      if ((err as Error).name !== 'AbortError') {
        console.error('Share failed:', err);
      }
    }
  }, [selectedBadge]);

  // ==================== 计算属性 ====================
  
  /**
   * 获取分类图标
   * 
   * @param category - 勋章分类
   * @returns 对应的emoji图标
   */
  const getCategoryIcon = useCallback((category: BadgeCategory): string => {
    const iconMap: Record<BadgeCategory, string> = {
      '学习成就': '📚',
      '文化探索': '🏛️',
      '社交互动': '👥',
      '创意制作': '🎨',
    };
    return iconMap[category] || '🏆';
  }, []);

  /**
   * 根据当前筛选条件获取显示的勋章列表
   * 
   * @returns 过滤后的勋章数组
   */
  const displayBadges = useMemo(() => {
    switch (activeTab) {
      case 'earned':
        return earnedBadges;
      case 'unearned':
        return unearnedBadges;
      case 'rare':
        return allBadges.filter(
          b => b.rarity === 'rare' || b.rarity === 'legendary' || b.rarity === 'epic'
        );
      default:
        return allBadges;
    }
  }, [activeTab, allBadges, earnedBadges, unearnedBadges]);

  /**
   * 检查勋章是否已获得
   * 
   * @param badgeId - 勋章ID
   * @returns 是否已获得
   */
  const isBadgeEarned = useCallback(
    (badgeId: string) => earnedBadges.some(b => b.id === badgeId),
    [earnedBadges]
  );

  // ==================== 渲染：加载状态 ====================
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div 
            className="animate-spin w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4"
            role="status"
            aria-label="加载中"
          />
          <p className="text-gray-600">加载勋章数据...</p>
        </div>
      </div>
    );
  }

  // ==================== 渲染：错误状态 ====================
  
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">加载失败</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={loadBadges}>重试</Button>
        </div>
      </div>
    );
  }

  // ==================== 渲染：主界面 ====================
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* 页面导航 */}
      <PageNavigation title="勋章殿堂" />
      
      <div className="container mx-auto px-4 py-6 max-w-6xl pb-24">
        {/* 页面头部统计卡片 */}
        <section className="mb-6" aria-label="勋章统计">
          <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  🏆 勋章殿堂
                </h1>
                <p className="text-gray-600">收集勋章，记录成长的每一步</p>
              </div>
              
              {stats && (
                <div className="flex gap-6" role="list" aria-label="统计数据">
                  <div className="text-center" role="listitem">
                    <div className="text-3xl font-bold text-yellow-600">
                      {stats.earnedBadges}
                    </div>
                    <div className="text-sm text-gray-600">已获得</div>
                  </div>
                  <div className="text-center" role="listitem">
                    <div className="text-3xl font-bold text-orange-600">
                      {stats.totalBadges}
                    </div>
                    <div className="text-sm text-gray-600">总勋章</div>
                  </div>
                  <div className="text-center" role="listitem">
                    <div className="text-3xl font-bold text-purple-600">
                      {stats.totalPoints}
                    </div>
                    <div className="text-sm text-gray-600">成就点</div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </section>

        {/* 分类进度 */}
        {stats && (
          <section className="mb-6" aria-label="分类进度">
            <h2 className="text-lg font-semibold mb-3">分类进度</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.categoryProgress.map((cat) => (
                <Card key={cat.category} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl" role="img" aria-label={cat.category}>
                        {getCategoryIcon(cat.category)}
                      </span>
                      <span className="font-medium text-gray-900">{cat.category}</span>
                    </div>
                    <span className="text-sm text-gray-600" aria-label="完成数量">
                      {cat.earned}/{cat.total}
                    </span>
                  </div>
                  <Progress 
                    value={cat.progress} 
                    className="h-2"
                    aria-label={`${cat.category}完成进度`}
                  />
                  <p className="text-xs text-gray-500 mt-1 text-right">
                    {Math.round(cat.progress)}%
                  </p>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* 筛选标签 */}
        <nav className="mb-6" aria-label="勋章筛选">
          <div className="flex gap-2 flex-wrap" role="tablist">
            <Button
              variant={activeTab === 'all' ? 'primary' : 'outline'}
              onClick={() => setActiveTab('all')}
              className="rounded-full"
              role="tab"
              aria-selected={activeTab === 'all'}
              aria-controls="badges-grid"
            >
              全部勋章 ({allBadges.length})
            </Button>
            <Button
              variant={activeTab === 'earned' ? 'primary' : 'outline'}
              onClick={() => setActiveTab('earned')}
              className="rounded-full"
              role="tab"
              aria-selected={activeTab === 'earned'}
              aria-controls="badges-grid"
            >
              ✓ 已获得 ({earnedBadges.length})
            </Button>
            <Button
              variant={activeTab === 'unearned' ? 'primary' : 'outline'}
              onClick={() => setActiveTab('unearned')}
              className="rounded-full"
              role="tab"
              aria-selected={activeTab === 'unearned'}
              aria-controls="badges-grid"
            >
              待解锁 ({unearnedBadges.length})
            </Button>
            <Button
              variant={activeTab === 'rare' ? 'primary' : 'outline'}
              onClick={() => setActiveTab('rare')}
              className="rounded-full"
              role="tab"
              aria-selected={activeTab === 'rare'}
              aria-controls="badges-grid"
            >
              ⭐ 稀有勋章
            </Button>
          </div>
        </nav>

        {/* 勋章网格 */}
        <section 
          id="badges-grid"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          role="tabpanel"
          aria-label={`${activeTab === 'all' ? '全部' : activeTab === 'earned' ? '已获得' : activeTab === 'unearned' ? '待解锁' : '稀有'}勋章列表`}
        >
          {displayBadges.map((badge) => (
            <BadgeCard
              key={badge.id}
              badge={badge}
              isEarned={isBadgeEarned(badge.id)}
              onClick={() => handleBadgeClick(badge)}
            />
          ))}
        </section>

        {/* 空状态 */}
        {displayBadges.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              暂无勋章
            </h3>
            <p className="text-gray-600">
              {activeTab === 'earned' 
                ? '还没有获得任何勋章，快去完成任务吧！' 
                : '该分类暂无勋章'}
            </p>
          </div>
        )}

        {/* 勋章详情弹窗 */}
        {modalVisible && selectedBadge && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn"
            onClick={handleCloseModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="badge-modal-title"
          >
            <Card
              className="max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scaleIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                {/* 勋章头部 */}
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${
                      selectedBadge.rarity === 'legendary'
                        ? 'from-yellow-400 to-orange-500'
                        : selectedBadge.rarity === 'epic'
                        ? 'from-purple-400 to-purple-600'
                        : selectedBadge.rarity === 'rare'
                        ? 'from-blue-400 to-blue-600'
                        : 'from-gray-400 to-gray-500'
                    } flex items-center justify-center text-4xl shadow-lg`}
                    role="img"
                    aria-label={selectedBadge.title}
                  >
                    {selectedBadge.icon}
                  </div>
                  
                  <div className="flex-1">
                    <h2 
                      id="badge-modal-title"
                      className="text-2xl font-bold text-gray-900 mb-2"
                    >
                      {selectedBadge.title}
                    </h2>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                        {selectedBadge.category}
                      </span>
                      <span
                        className={`px-2 py-1 rounded text-xs text-white ${
                          selectedBadge.rarity === 'legendary'
                            ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                            : selectedBadge.rarity === 'epic'
                            ? 'bg-gradient-to-r from-purple-500 to-purple-600'
                            : selectedBadge.rarity === 'rare'
                            ? 'bg-gradient-to-r from-blue-500 to-blue-600'
                            : 'bg-gray-500'
                        }`}
                      >
                        {selectedBadge.rarity === 'legendary'
                          ? '传说'
                          : selectedBadge.rarity === 'epic'
                          ? '史诗'
                          : selectedBadge.rarity === 'rare'
                          ? '稀有'
                          : '普通'}
                      </span>
                    </div>
                    <p className="text-gray-600">{selectedBadge.description}</p>
                  </div>
                </div>

                {/* 解锁条件 */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">解锁条件</h3>
                  <div className="space-y-2" role="list">
                    {selectedBadge.unlockConditions.map((condition, index) => {
                      const isCompleted = isBadgeEarned(selectedBadge.id);
                      
                      return (
                        <div
                          key={index}
                          className={`p-3 rounded-lg ${
                            isCompleted ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
                          }`}
                          role="listitem"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-lg" role="img" aria-hidden="true">
                                {isCompleted ? '✅' : '⭕'}
                              </span>
                              <span className="text-sm">{condition.description}</span>
                            </div>
                            <span className="text-sm text-gray-600">
                              {condition.currentValue || 0}/{condition.threshold}
                            </span>
                          </div>
                          {!isCompleted && (
                            <Progress
                              value={
                                ((condition.currentValue || 0) / condition.threshold) * 100
                              }
                              className="h-1 mt-2"
                              aria-label={`${condition.description}进度`}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 获得时间 */}
                {selectedBadge.earnedDate && (
                  <div className="mb-6 p-4 bg-green-50 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2 text-green-700">
                      ✓ 已获得
                    </h3>
                    <p className="text-sm text-gray-600">
                      获得时间：{new Date(selectedBadge.earnedDate).toLocaleString('zh-CN')}
                    </p>
                  </div>
                )}

                {/* 操作按钮 */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={handleCloseModal}
                    fullWidth
                  >
                    关闭
                  </Button>
                  {isBadgeEarned(selectedBadge.id) && (
                    <Button
                      variant="primary"
                      onClick={handleShare}
                      fullWidth
                      aria-label="分享成就"
                    >
                      📤 分享成就
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
});

// 设置组件显示名称（用于调试）
BadgesPage.displayName = 'BadgesPage';
