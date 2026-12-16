import React, { useState } from 'react';
import { Button } from '../foundation/Button';
import { Card } from '../foundation/Card';
import { AvatarCustomizer } from '../business/AvatarCustomizer';
import { useUserProfile } from '@/hooks/useUserProfile';
import { UserInformation } from '@/services/userProfile/userInformationManager';
import { GlobalAvatar } from '@/services/avatar/avatarSystem';

export interface SettingsPageProps {
  userId: string;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ userId }) => {
  const { userInfo, loading, updatePreferences, updateAvatar } = useUserProfile(userId);
  const [showAvatarCustomizer, setShowAvatarCustomizer] = useState(false);
  const [activeTab, setActiveTab] = useState<'general' | 'avatar' | 'preferences'>('general');

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⏳</div>
          <p className="text-gray-600">加载设置中...</p>
        </div>
      </div>
    );
  }

  if (!userInfo) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">无法加载用户信息</p>
      </div>
    );
  }

  const handleThemeChange = async (theme: 'light' | 'dark' | 'auto') => {
    try {
      await updatePreferences({ theme });
    } catch (error) {
      console.error('Failed to update theme:', error);
    }
  };

  const handleFontSizeChange = async (fontSize: 'small' | 'medium' | 'large') => {
    try {
      await updatePreferences({ fontSize });
    } catch (error) {
      console.error('Failed to update font size:', error);
    }
  };

  const handleVoiceToggle = async () => {
    try {
      await updatePreferences({ voiceEnabled: !userInfo.preferences.voiceEnabled });
    } catch (error) {
      console.error('Failed to toggle voice:', error);
    }
  };

  const handleAvatarSave = async (avatar: GlobalAvatar) => {
    try {
      await updateAvatar(avatar);
      setShowAvatarCustomizer(false);
    } catch (error) {
      console.error('Failed to save avatar:', error);
    }
  };

  if (showAvatarCustomizer) {
    return (
      <div className="container mx-auto px-4 py-8">
        <AvatarCustomizer
          userId={userId}
          currentAvatar={userInfo.globalAvatar}
          onSave={handleAvatarSave}
          onCancel={() => setShowAvatarCustomizer(false)}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">设置</h1>
        <p className="text-gray-600">管理您的个人偏好和应用设置</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b">
        {[
          { id: 'general', label: '常规' },
          { id: 'avatar', label: '头像' },
          { id: 'preferences', label: '偏好' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* General Settings */}
      {activeTab === 'general' && (
        <div className="space-y-6">
          <Card>
            <h3 className="mb-4">基本信息</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  姓名
                </label>
                <div className="text-gray-900">{userInfo.basicInfo.name}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  年龄
                </label>
                <div className="text-gray-900">{userInfo.basicInfo.age}岁</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  成长阶段
                </label>
                <div className="text-gray-900">{userInfo.growthInfo.stageName}</div>
                <p className="text-gray-600 text-sm mt-1">
                  {userInfo.growthInfo.stageDescription}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="mb-4">统计信息</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">
                  {userInfo.statistics.totalMessages}
                </p>
                <p className="text-gray-600 text-sm">总消息数</p>
              </div>
              <div className="p-4 bg-pink-50 rounded-lg">
                <p className="text-2xl font-bold text-pink-600">
                  {userInfo.statistics.totalVoiceInteractions}
                </p>
                <p className="text-gray-600 text-sm">语音交互</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">
                  {Math.floor(userInfo.statistics.totalInteractionTime / 60)}
                </p>
                <p className="text-gray-600 text-sm">互动时长(分钟)</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <p className="text-2xl font-bold text-orange-600">
                  {userInfo.statistics.favoriteTopics.length}
                </p>
                <p className="text-gray-600 text-sm">喜爱主题</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Avatar Settings */}
      {activeTab === 'avatar' && (
        <div className="space-y-6">
          <Card>
            <h3 className="mb-4">当前头像</h3>
            <div className="flex items-center gap-6 mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-5xl shadow-lg">
                {userInfo.globalAvatar.avatarImage}
              </div>
              <div>
                <h4 className="mb-1">{userInfo.globalAvatar.avatarName}</h4>
                <p className="text-gray-600 text-sm">
                  类型: {userInfo.globalAvatar.avatarType === '2d' ? '2D卡通' : '表情符号'}
                </p>
              </div>
            </div>
            <Button
              variant="primary"
              onClick={() => setShowAvatarCustomizer(true)}
            >
              自定义头像
            </Button>
          </Card>
        </div>
      )}

      {/* Preferences Settings */}
      {activeTab === 'preferences' && (
        <div className="space-y-6">
          <Card>
            <h3 className="mb-4">主题设置</h3>
            <div className="grid grid-cols-3 gap-4">
              {(['light', 'dark', 'auto'] as const).map((theme) => (
                <button
                  key={theme}
                  onClick={() => handleThemeChange(theme)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    userInfo.preferences.theme === theme
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">
                    {theme === 'light' ? '☀️' : theme === 'dark' ? '🌙' : '🔄'}
                  </div>
                  <p className="font-medium">
                    {theme === 'light' ? '浅色' : theme === 'dark' ? '深色' : '自动'}
                  </p>
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="mb-4">字体大小</h3>
            <div className="grid grid-cols-3 gap-4">
              {(['small', 'medium', 'large'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => handleFontSizeChange(size)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    userInfo.preferences.fontSize === size
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className={`font-medium ${
                    size === 'small' ? 'text-sm' : size === 'large' ? 'text-lg' : ''
                  }`}>
                    {size === 'small' ? '小' : size === 'medium' ? '中' : '大'}
                  </p>
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="mb-4">语音设置</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">启用语音交互</p>
                <p className="text-gray-600 text-sm">允许使用语音与AI助手对话</p>
              </div>
              <button
                onClick={handleVoiceToggle}
                className={`w-14 h-8 rounded-full transition-colors ${
                  userInfo.preferences.voiceEnabled
                    ? 'bg-purple-500'
                    : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${
                    userInfo.preferences.voiceEnabled
                      ? 'translate-x-7'
                      : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </Card>

          <Card>
            <h3 className="mb-4">语言设置</h3>
            <div className="grid grid-cols-2 gap-4">
              {(['zh-CN', 'en-US'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => updatePreferences({ language: lang })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    userInfo.preferences.language === lang
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="font-medium">
                    {lang === 'zh-CN' ? '简体中文' : 'English'}
                  </p>
                </button>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
