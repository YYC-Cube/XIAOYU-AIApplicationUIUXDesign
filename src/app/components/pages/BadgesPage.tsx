import React, { useState, useEffect } from 'react';
import type { Badge, BadgeCategory, BadgeStats } from '@/types/badge';
import { badgeService } from '@/services/badge/badgeService';
import { BadgeCard } from '../business/BadgeCard';
import { Card } from '../foundation/Card';
import { Button } from '../foundation/Button';
import { Progress } from '../foundation/Progress';
import { PageNavigation } from '../layout/PageNavigation';

export const BadgesPage: React.FC = () => {
  const [allBadges, setAllBadges] = useState<Badge[]>([]);
  const [earnedBadges, setEarnedBadges] = useState<Badge[]>([]);
  const [unearnedBadges, setUnearnedBadges] = useState<Badge[]>([]);
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'earned' | 'unearned' | 'rare'>('all');
  const [stats, setStats] = useState<BadgeStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBadges();
  }, []);

  const loadBadges = async () => {
    setLoading(true);
    try {
      const badges = await badgeService.getAllBadges();
      const earned = await badgeService.getUserBadges();
      const badgeStats = await badgeService.getBadgeStats();
      
      setAllBadges(badges);
      setEarnedBadges(earned);
      setUnearnedBadges(badges.filter(b => !earned.some(e => e.id === b.id)));
      setStats(badgeStats);
    } catch (error) {
      console.error('Failed to load badges:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBadgeClick = (badge: Badge) => {
    setSelectedBadge(badge);
    setModalVisible(true);
  };

  const handleShare = async () => {
    if (!selectedBadge) return;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: `我获得了${selectedBadge.title}勋章！`,
          text: selectedBadge.description,
          url: window.location.href,
        });
      } else {
        // 降级方案：复制到剪贴板
        await navigator.clipboard.writeText(
          `我在小语AI应用获得了"${selectedBadge.title}"勋章！${selectedBadge.description}`
        );
        alert('分享链接已复制到剪贴板');
      }
    } catch (err) {
      console.error('Share failed:', err);
    }
  };

  const getCategoryIcon = (category: BadgeCategory): string => {
    switch (category) {
      case '学习成就':
        return '📚';
      case '文化探索':
        return '🏛️';
      case '社交互动':
        return '👥';
      case '创意制作':
        return '🎨';
      default:
        return '🏆';
    }
  };

  const getDisplayBadges = () => {
    switch (activeTab) {
      case 'earned':
        return earnedBadges;
      case 'unearned':
        return unearnedBadges;
      case 'rare':
        return allBadges.filter(b => b.rarity === 'rare' || b.rarity === 'legendary' || b.rarity === 'epic');
      default:
        return allBadges;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">加载勋章数据...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <PageNavigation title="勋章殿堂" />
      
      <div className="container mx-auto px-4 py-6 max-w-6xl pb-24">
        {/* 页面头部统计 */}
        <div className="mb-6">
          <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  🏆 勋章殿堂
                </h1>
                <p className="text-gray-600">收集勋章，记录成长的每一步</p>
              </div>
              
              {stats && (
                <div className="flex gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-600">
                      {stats.earnedBadges}
                    </div>
                    <div className="text-sm text-gray-600">已获得</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600">
                      {stats.totalBadges}
                    </div>
                    <div className="text-sm text-gray-600">总勋章</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">
                      {stats.totalPoints}
                    </div>
                    <div className="text-sm text-gray-600">成就点</div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* 分类进度 */}
        {stats && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">分类进度</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.categoryProgress.map((cat) => (
                <Card key={cat.category} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{getCategoryIcon(cat.category)}</span>
                      <span className="font-medium text-gray-900">{cat.category}</span>
                    </div>
                    <span className="text-sm text-gray-600">
                      {cat.earned}/{cat.total}
                    </span>
                  </div>
                  <Progress value={cat.progress} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1 text-right">
                    {Math.round(cat.progress)}%
                  </p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* 筛选标签 */}
        <div className="mb-6">
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={activeTab === 'all' ? 'primary' : 'outline'}
              onClick={() => setActiveTab('all')}
              className="rounded-full"
            >
              全部勋章 ({allBadges.length})
            </Button>
            <Button
              variant={activeTab === 'earned' ? 'primary' : 'outline'}
              onClick={() => setActiveTab('earned')}
              className="rounded-full"
            >
              ✓ 已获得 ({earnedBadges.length})
            </Button>
            <Button
              variant={activeTab === 'unearned' ? 'primary' : 'outline'}
              onClick={() => setActiveTab('unearned')}
              className="rounded-full"
            >
              待解锁 ({unearnedBadges.length})
            </Button>
            <Button
              variant={activeTab === 'rare' ? 'primary' : 'outline'}
              onClick={() => setActiveTab('rare')}
              className="rounded-full"
            >
              ⭐ 稀有勋章
            </Button>
          </div>
        </div>

        {/* 勋章网格 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {getDisplayBadges().map((badge) => (
            <BadgeCard
              key={badge.id}
              badge={badge}
              isEarned={earnedBadges.some(b => b.id === badge.id)}
              onClick={() => handleBadgeClick(badge)}
            />
          ))}
        </div>

        {/* 勋章详情弹窗 */}
        {modalVisible && selectedBadge && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setModalVisible(false)}
          >
            <Card
              className="max-w-2xl w-full max-h-[90vh] overflow-y-auto"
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
                  >
                    {selectedBadge.icon}
                  </div>
                  
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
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
                  <div className="space-y-2">
                    {selectedBadge.unlockConditions.map((condition, index) => {
                      const isCompleted = earnedBadges.some(b => b.id === selectedBadge.id);
                      
                      return (
                        <div
                          key={index}
                          className={`p-3 rounded-lg ${
                            isCompleted ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">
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
                    onClick={() => setModalVisible(false)}
                    fullWidth
                  >
                    关闭
                  </Button>
                  {earnedBadges.some(b => b.id === selectedBadge.id) && (
                    <Button
                      variant="primary"
                      onClick={handleShare}
                      fullWidth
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
};