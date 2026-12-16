/**
 * GrowthRecordPage - 成长记录页面
 * 重构UI设计，采用简洁的卡片式布局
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

interface GrowthRecord {
  id: string;
  title: string;
  date: string;
  type: '认知' | '语言' | '社交' | '创造' | '运动' | '习惯';
  description: string;
  images?: string[];
  progress: number;
  tags: string[];
}

export const GrowthRecordPage: React.FC<{ onBack?: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'cognitive' | 'language' | 'social' | 'creative' | 'physical'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // 获取当前角色
  const currentCharacter = characterManager.getCurrentCharacter();
  const characterName = currentCharacter?.name || '小朋友';

  // 模拟成长记录数据
  const [records] = useState<GrowthRecord[]>([
    {
      id: '1',
      title: '第一次独立完成拼图',
      date: '2025-01-28',
      type: '认知',
      description: '今天宝贝独立完成了一个60片的拼图，专注力和空间想象力都有很大提升！',
      images: [],
      progress: 100,
      tags: ['拼图', '专注力', '逻辑思维'],
    },
    {
      id: '2',
      title: '学会了10个新单词',
      date: '2025-01-27',
      type: '语言',
      description: '通过阅读绘本，学会了10个新单词，能够准确发音并理解意思。',
      images: [],
      progress: 100,
      tags: ['词汇', '阅读', '理解'],
    },
    {
      id: '3',
      title: '主动帮助小朋友',
      date: '2025-01-26',
      type: '社交',
      description: '在幼儿园主动帮助摔倒的小朋友，展现出良好的同理心。',
      images: [],
      progress: 100,
      tags: ['同理心', '友善', '帮助'],
    },
    {
      id: '4',
      title: '创作了一幅画',
      date: '2025-01-25',
      type: '创造',
      description: '用彩笔画了一幅"我的家"，色彩搭配很有想法。',
      images: [],
      progress: 100,
      tags: ['绘画', '创意', '色彩'],
    },
  ]);

  const tabs = [
    { id: 'all', label: '全部记录', icon: '📊' },
    { id: 'cognitive', label: '认知能力', icon: '🧠' },
    { id: 'language', label: '语言表达', icon: '💬' },
    { id: 'social', label: '社交能力', icon: '👥' },
    { id: 'creative', label: '创造力', icon: '🎨' },
    { id: 'physical', label: '运动协调', icon: '⚽' },
  ];

  const getTypeColor = (type: string) => {
    const colors = {
      '认知': { bg: 'bg-purple-100', text: 'text-purple-700', icon: '🧠' },
      '语言': { bg: 'bg-blue-100', text: 'text-blue-700', icon: '💬' },
      '社交': { bg: 'bg-green-100', text: 'text-green-700', icon: '👥' },
      '创造': { bg: 'bg-pink-100', text: 'text-pink-700', icon: '🎨' },
      '运动': { bg: 'bg-orange-100', text: 'text-orange-700', icon: '⚽' },
      '习惯': { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: '🌟' },
    };
    return colors[type as keyof typeof colors] || colors['认知'];
  };

  const filteredRecords = activeTab === 'all' 
    ? records 
    : records.filter(r => {
        const typeMap: Record<string, string> = {
          'cognitive': '认知',
          'language': '语言',
          'social': '社交',
          'creative': '创造',
          'physical': '运动',
        };
        return r.type === typeMap[activeTab];
      });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 max-w-6xl">
          <div className="flex items-center gap-3 mb-4">
            {onBack && (
              <button 
                onClick={onBack}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                返回
              </button>
            )}
            <div className="flex-1">
              <h1 className="text-gray-900 mb-1">成长记录</h1>
              <p className="text-gray-500 text-sm">记录每一个成长的精彩瞬间</p>
            </div>
            <button 
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {viewMode === 'grid' ? '☰' : '▦'}
            </button>
          </div>

          {/* 标签导航 */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all flex-shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 创建新记录按钮 */}
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group">
          <span className="text-xl group-hover:scale-110 transition-transform">📝</span>
          <span className="font-medium">创建新记录</span>
        </button>
      </div>

      {/* 内容区 */}
      <div className="container mx-auto px-4 pb-20 max-w-6xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-gray-900">
            {tabs.find(t => t.id === activeTab)?.label} 
            <span className="text-gray-400 ml-2">({filteredRecords.length})</span>
          </h2>
        </div>

        {/* 空状态 */}
        {filteredRecords.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-5xl text-gray-300">📝</span>
            </div>
            <p className="text-gray-400 mb-6">还没有记录</p>
            <button className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:shadow-lg transition-all">
              创建第一个记录
            </button>
          </div>
        )}

        {/* 网格视图 */}
        {filteredRecords.length > 0 && viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRecords.map((record) => {
              const typeStyle = getTypeColor(record.type);
              return (
                <div
                  key={record.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                >
                  {/* 卡片头部 */}
                  <div className={`${typeStyle.bg} p-4`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{typeStyle.icon}</span>
                        <Badge variant="default" size="sm" className="bg-white/50 backdrop-blur-sm">
                          {record.type}
                        </Badge>
                      </div>
                      <span className="text-xs text-gray-600">{record.date}</span>
                    </div>
                    <h3 className={`${typeStyle.text} font-medium group-hover:scale-105 transition-transform`}>
                      {record.title}
                    </h3>
                  </div>

                  {/* 卡片内容 */}
                  <div className="p-4">
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {record.description}
                    </p>

                    {/* 标签 */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {record.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {record.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-400 rounded-lg text-xs">
                          +{record.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* 底部操作 */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-1 text-green-600">
                        <span className="text-sm">✓</span>
                        <span className="text-xs">已完成</span>
                      </div>
                      <button className="text-purple-600 text-sm hover:text-purple-700">
                        查看详情 →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 列表视图 */}
        {filteredRecords.length > 0 && viewMode === 'list' && (
          <div className="space-y-3">
            {filteredRecords.map((record) => {
              const typeStyle = getTypeColor(record.type);
              return (
                <div
                  key={record.id}
                  className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    {/* 图标 */}
                    <div className={`${typeStyle.bg} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <span className="text-2xl">{typeStyle.icon}</span>
                    </div>

                    {/* 内容 */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-gray-900 font-medium">{record.title}</h3>
                        <Badge variant="default" size="sm" className={typeStyle.bg}>
                          {record.type}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-1">
                        {record.description}
                      </p>
                      <div className="flex items-center gap-2">
                        {record.tags.slice(0, 4).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 右侧信息 */}
                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                      <span className="text-xs text-gray-400">{record.date}</span>
                      <div className="flex items-center gap-1 text-green-600">
                        <span className="text-sm">✓</span>
                        <span className="text-xs">已完成</span>
                      </div>
                      <button className="text-purple-600 text-sm hover:text-purple-700">
                        查看 →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};