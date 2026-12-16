/**
 * GrowthRecordPage - 成长记录页面
 * 全新设计的成长记录展示页面，包含多维度成长追踪
 */

import React, { useState } from 'react';
import { Icon } from '../foundation/Icon';
import { Badge } from '../foundation/Badge';
import { Progress, CircularProgress } from '../foundation/Progress';
import { Button } from '../foundation/Button';
import { Card } from '../foundation/Card';
import { characterManager } from '@/services/character';

interface GrowthDimension {
  id: string;
  name: string;
  icon: string;
  progress: number;
  level: number;
  maxLevel: number;
  items: GrowthItem[];
  color: string;
  bgColor: string;
}

interface GrowthItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  date?: string;
  icon: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedDate: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export const GrowthRecordPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'dimensions' | 'achievements'>('overview');
  const [selectedDimension, setSelectedDimension] = useState<string | null>(null);

  // 获取当前角色
  const currentCharacter = characterManager.getCurrentCharacter();
  const characterName = currentCharacter?.name || '小朋友';

  // 模拟成长数据
  const [dimensions] = useState<GrowthDimension[]>([
    {
      id: 'cognitive',
      name: '认知能力',
      icon: '🧠',
      progress: 85,
      level: 8,
      maxLevel: 10,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      items: [
        { id: '1', title: '数字认知', description: '能认识1-100的数字', completed: true, date: '2025-01-15', icon: '🔢' },
        { id: '2', title: '逻辑思维', description: '能完成简单的逻辑推理', completed: true, date: '2025-01-20', icon: '🧩' },
        { id: '3', title: '记忆力训练', description: '能记住10个词语', completed: false, icon: '💭' },
      ],
    },
    {
      id: 'language',
      name: '语言表达',
      icon: '💬',
      progress: 92,
      level: 9,
      maxLevel: 10,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      items: [
        { id: '1', title: '口语表达', description: '能流利表达自己的想法', completed: true, date: '2025-01-10', icon: '🗣️' },
        { id: '2', title: '阅读理解', description: '能理解简单的故事内容', completed: true, date: '2025-01-18', icon: '📖' },
        { id: '3', title: '写作能力', description: '能写简单的日记', completed: true, date: '2025-01-25', icon: '✍️' },
      ],
    },
    {
      id: 'social',
      name: '社交能力',
      icon: '👥',
      progress: 78,
      level: 7,
      maxLevel: 10,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      items: [
        { id: '1', title: '团队合作', description: '能与小伙伴合作完成任务', completed: true, date: '2025-01-12', icon: '🤝' },
        { id: '2', title: '情绪管理', description: '能控制自己的情绪', completed: true, date: '2025-01-22', icon: '😊' },
        { id: '3', title: '同理心培养', description: '能理解他人的感受', completed: false, icon: '❤️' },
      ],
    },
    {
      id: 'creativity',
      name: '创造力',
      icon: '🎨',
      progress: 88,
      level: 8,
      maxLevel: 10,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
      items: [
        { id: '1', title: '艺术创作', description: '能独立完成绘画作品', completed: true, date: '2025-01-14', icon: '🖼️' },
        { id: '2', title: '想象力', description: '能编出有趣的故事', completed: true, date: '2025-01-19', icon: '✨' },
        { id: '3', title: '手工制作', description: '能制作简单的手工作品', completed: true, date: '2025-01-26', icon: '🎭' },
      ],
    },
    {
      id: 'physical',
      name: '运动协调',
      icon: '⚽',
      progress: 75,
      level: 7,
      maxLevel: 10,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      items: [
        { id: '1', title: '大运动能力', description: '能跑步、跳跃、攀爬', completed: true, date: '2025-01-11', icon: '🏃' },
        { id: '2', title: '精细动作', description: '能使用剪刀、筷子', completed: true, date: '2025-01-17', icon: '✂️' },
        { id: '3', title: '平衡能力', description: '能单脚站立10秒', completed: false, icon: '🤸' },
      ],
    },
    {
      id: 'habits',
      name: '生活习惯',
      icon: '🌟',
      progress: 90,
      level: 9,
      maxLevel: 10,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      items: [
        { id: '1', title: '自理能力', description: '能独立穿衣、洗漱', completed: true, date: '2025-01-13', icon: '👕' },
        { id: '2', title: '时间观念', description: '能按时完成任务', completed: true, date: '2025-01-21', icon: '⏰' },
        { id: '3', title: '卫生习惯', description: '能保持个人卫生', completed: true, date: '2025-01-24', icon: '🧼' },
      ],
    },
  ]);

  const [achievements] = useState<Achievement[]>([
    { id: '1', title: '阅读小达人', description: '连续阅读30天', icon: '📚', earnedDate: '2025-01-15', rarity: 'epic' },
    { id: '2', title: '数学天才', description: '完成100道数学题', icon: '🔢', earnedDate: '2025-01-20', rarity: 'rare' },
    { id: '3', title: '艺术家', description: '创作10幅画作', icon: '🎨', earnedDate: '2025-01-25', rarity: 'epic' },
    { id: '4', title: '运动健将', description: '完成运动挑战', icon: '🏆', earnedDate: '2025-01-10', rarity: 'legendary' },
    { id: '5', title: '小小演说家', description: '完成5次演讲', icon: '🎤', earnedDate: '2025-01-18', rarity: 'rare' },
    { id: '6', title: '友谊使者', description: '帮助10位小伙伴', icon: '🤝', earnedDate: '2025-01-22', rarity: 'common' },
  ]);

  // 计算总体进度
  const overallProgress = Math.round(
    dimensions.reduce((sum, dim) => sum + dim.progress, 0) / dimensions.length
  );

  // 计算完成的项目数
  const totalItems = dimensions.reduce((sum, dim) => sum + dim.items.length, 0);
  const completedItems = dimensions.reduce(
    (sum, dim) => sum + dim.items.filter(item => item.completed).length,
    0
  );

  const rarityStyles = {
    common: { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' },
    rare: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
    epic: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-300' },
    legendary: { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icon icon="📈" size="lg" variant="primary" background="soft" circle />
              <div>
                <h1 className="text-gray-900">成长记录</h1>
                <p className="text-gray-600 text-sm">记录每一个成长的瞬间</p>
              </div>
            </div>
            <Button variant="primary" size="sm" rounded="full" icon="➕">
              添加记录
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* 成长概览卡片 */}
        <Card variant="gradient" rounded="2xl" padding="lg" className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 总体进度 */}
            <div className="flex flex-col items-center justify-center">
              <CircularProgress value={overallProgress} size={140} variant="primary" />
              <h3 className="mt-4 text-gray-900">总体进度</h3>
              <p className="text-gray-600 text-sm">继续加油！{characterName}</p>
            </div>

            {/* 统计信息 */}
            <div className="md:col-span-2 grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <Icon icon="✅" size="md" variant="success" background="soft" circle />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{completedItems}</p>
                    <p className="text-gray-600 text-sm">已完成项目</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <Icon icon="🎯" size="md" variant="warning" background="soft" circle />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{totalItems - completedItems}</p>
                    <p className="text-gray-600 text-sm">进行中项目</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <Icon icon="🏆" size="md" variant="info" background="soft" circle />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{achievements.length}</p>
                    <p className="text-gray-600 text-sm">获得成就</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <Icon icon="📅" size="md" variant="primary" background="soft" circle />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">30</p>
                    <p className="text-gray-600 text-sm">连续天数</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* 标签页导航 */}
        <div className="flex gap-2 mb-6 bg-white rounded-2xl p-2 shadow-sm">
          {[
            { id: 'overview', label: '维度概览', icon: '📊' },
            { id: 'dimensions', label: '详细进度', icon: '📈' },
            { id: 'achievements', label: '成就展示', icon: '🏆' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* 维度概览 */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dimensions.map((dimension) => (
              <Card
                key={dimension.id}
                rounded="2xl"
                padding="lg"
                hoverable
                onClick={() => {
                  setSelectedDimension(dimension.id);
                  setActiveTab('dimensions');
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Icon
                      icon={dimension.icon}
                      size="lg"
                      variant={dimension.color.replace('text-', '') as any}
                      background="soft"
                      circle
                    />
                    <div>
                      <h3 className="text-gray-900">{dimension.name}</h3>
                      <p className="text-gray-500 text-sm">
                        Lv.{dimension.level}/{dimension.maxLevel}
                      </p>
                    </div>
                  </div>
                  <Badge variant="primary" size="sm">
                    {dimension.progress}%
                  </Badge>
                </div>

                <Progress
                  value={dimension.progress}
                  variant="primary"
                  size="md"
                  animated
                />

                <div className="mt-4 flex gap-2">
                  {dimension.items.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className={`flex-1 text-center p-2 rounded-lg ${
                        item.completed ? 'bg-green-100' : 'bg-gray-100'
                      }`}
                    >
                      <div className="text-xl mb-1">{item.icon}</div>
                      <div className={`text-xs ${item.completed ? 'text-green-700' : 'text-gray-500'}`}>
                        {item.completed ? '完成' : '待完成'}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* 详细进度 */}
        {activeTab === 'dimensions' && (
          <div className="space-y-6">
            {dimensions.map((dimension) => (
              <Card key={dimension.id} rounded="2xl" padding="lg">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <Icon
                      icon={dimension.icon}
                      size="xl"
                      variant={dimension.color.replace('text-', '') as any}
                      background="soft"
                      circle
                    />
                    <div>
                      <h2 className="text-gray-900 mb-1">{dimension.name}</h2>
                      <div className="flex items-center gap-2">
                        <Badge variant="primary" size="sm">
                          Lv.{dimension.level}
                        </Badge>
                        <span className="text-gray-500 text-sm">
                          {dimension.items.filter(i => i.completed).length}/{dimension.items.length} 项已完成
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-purple-600">{dimension.progress}%</p>
                  </div>
                </div>

                <Progress
                  value={dimension.progress}
                  variant="primary"
                  size="lg"
                  animated
                  className="mb-6"
                />

                <div className="space-y-3">
                  {dimension.items.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-start gap-4 p-4 rounded-xl transition-all ${
                        item.completed
                          ? 'bg-green-50 border-2 border-green-200'
                          : 'bg-gray-50 border-2 border-gray-200'
                      }`}
                    >
                      <Icon
                        icon={item.icon}
                        size="md"
                        variant={item.completed ? 'success' : 'default'}
                        background="soft"
                        circle
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-gray-900">{item.title}</h4>
                          {item.completed && (
                            <Badge variant="success" size="sm" icon="✓">
                              已完成
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                        {item.date && (
                          <p className="text-gray-500 text-xs">完成时间：{item.date}</p>
                        )}
                      </div>
                      {!item.completed && (
                        <Button variant="outline" size="sm" rounded="full">
                          开始
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* 成就展示 */}
        {activeTab === 'achievements' && (
          <div>
            <div className="mb-6 text-center">
              <h2 className="text-gray-900 mb-2">🏆 成就殿堂</h2>
              <p className="text-gray-600">已获得 {achievements.length} 个成就</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement) => (
                <Card
                  key={achievement.id}
                  rounded="2xl"
                  padding="lg"
                  hoverable
                  bordered
                  className={`border-2 ${rarityStyles[achievement.rarity].border}`}
                >
                  <div className="text-center">
                    <div
                      className={`w-20 h-20 mx-auto mb-4 rounded-full ${rarityStyles[achievement.rarity].bg} flex items-center justify-center text-4xl`}
                    >
                      {achievement.icon}
                    </div>
                    <h3 className="text-gray-900 mb-2">{achievement.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{achievement.description}</p>
                    <div className="flex justify-center gap-2 mb-3">
                      <Badge
                        variant={
                          achievement.rarity === 'legendary'
                            ? 'warning'
                            : achievement.rarity === 'epic'
                            ? 'primary'
                            : achievement.rarity === 'rare'
                            ? 'secondary'
                            : 'default'
                        }
                        size="sm"
                      >
                        {achievement.rarity === 'legendary' && '传说'}
                        {achievement.rarity === 'epic' && '史诗'}
                        {achievement.rarity === 'rare' && '稀有'}
                        {achievement.rarity === 'common' && '普通'}
                      </Badge>
                    </div>
                    <p className="text-gray-500 text-xs">获得时间：{achievement.earnedDate}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
