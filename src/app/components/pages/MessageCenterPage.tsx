import React, { useState } from 'react';
import { Bell, ChevronLeft, Archive } from 'lucide-react';

interface Message {
  id: string;
  type: 'homework' | 'system' | 'activity';
  icon: string;
  title: string;
  subtitle: string;
  time: string;
  isUnread: boolean;
  bgColor: string;
  textColor: string;
}

export const MessageCenterPage: React.FC = () => {
  const [messages] = useState<Message[]>([
    {
      id: '1',
      type: 'homework',
      icon: '📝',
      title: '语文作业【古诗词背诵】已批改！',
      subtitle: '本次作业完成度高，各种点赞的词语很美妙！',
      time: '10分钟前',
      isUnread: true,
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-700',
    },
    {
      id: '2',
      type: 'homework',
      icon: '✏️',
      title: '数学作业【口算题】待完善',
      subtitle: '有 2 道计算题错误，请在思维提升中更多掌握。',
      time: '昨天',
      isUnread: false,
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
    },
    {
      id: '3',
      type: 'system',
      icon: '☀️',
      title: '学习提醒：今天连续学习天数超 30 天！',
      subtitle: '你真的很厉害！保持习惯，继续加油！',
      time: '1小时前',
      isUnread: true,
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
    },
    {
      id: '4',
      type: 'activity',
      icon: '🌳',
      title: '公益活动：故事伴读计划已成功报名！',
      subtitle: '感谢你的参与，你的爱与温暖将传递至他的！',
      time: '3天前',
      isUnread: false,
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
    },
  ]);

  const [unreadCount] = useState({
    homework: 2,
    system: 1,
    activity: 0,
  });

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'homework':
        return '作业反馈';
      case 'system':
        return '系统通知';
      case 'activity':
        return '活动通知';
      default:
        return '';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'homework':
        return '💡';
      case 'system':
        return '🔔';
      case 'activity':
        return '🎪';
      default:
        return '📢';
    }
  };

  const groupedMessages = messages.reduce((acc, message) => {
    if (!acc[message.type]) {
      acc[message.type] = [];
    }
    acc[message.type].push(message);
    return acc;
  }, {} as Record<string, Message[]>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-gray-900">消息中心</h1>
            </div>
            <button className="flex items-center gap-1 text-blue-600 text-sm">
              <Archive className="w-4 h-4" />
              <span>全部标为已读</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        {/* Homework Messages */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{getTypeIcon('homework')}</span>
            <h3 className="text-gray-900">
              作业反馈 ({unreadCount.homework} 条未读)
            </h3>
          </div>

          {groupedMessages.homework?.map((message) => (
            <div
              key={message.id}
              className={`${message.bgColor} rounded-xl p-4 mb-3 transition-all hover:shadow-md cursor-pointer ${
                message.isUnread ? 'border-2 border-yellow-300' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl flex-shrink-0">{message.icon}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className={`${message.textColor} flex-1`}>
                      {message.title}
                    </h4>
                    <span className="text-xs text-gray-500 flex-shrink-0">
                      {message.time}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{message.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* System Notifications */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{getTypeIcon('system')}</span>
            <h3 className="text-gray-900">
              系统通知 ({unreadCount.system} 条未读)
            </h3>
          </div>

          {groupedMessages.system?.map((message) => (
            <div
              key={message.id}
              className={`${message.bgColor} rounded-xl p-4 mb-3 transition-all hover:shadow-md cursor-pointer ${
                message.isUnread ? 'border-2 border-purple-300' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl flex-shrink-0">{message.icon}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className={`${message.textColor} flex-1`}>
                      {message.title}
                    </h4>
                    <span className="text-xs text-gray-500 flex-shrink-0">
                      {message.time}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{message.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Activity Notifications */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{getTypeIcon('activity')}</span>
            <h3 className="text-gray-900">
              活动通知 ({unreadCount.activity} 条未读)
            </h3>
          </div>

          {groupedMessages.activity?.map((message) => (
            <div
              key={message.id}
              className={`${message.bgColor} rounded-xl p-4 mb-3 transition-all hover:shadow-md cursor-pointer`}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl flex-shrink-0">{message.icon}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className={`${message.textColor} flex-1`}>
                      {message.title}
                    </h4>
                    <span className="text-xs text-gray-500 flex-shrink-0">
                      {message.time}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{message.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
