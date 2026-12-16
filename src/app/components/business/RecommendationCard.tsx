import React from 'react';
import { Recommendation } from '@/types';
import { Card } from '../foundation/Card';

export interface RecommendationCardProps extends Recommendation {
  onClick?: () => void;
  className?: string;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  type,
  title,
  description,
  image,
  onClick,
  className = '',
}) => {
  const getTypeIcon = () => {
    switch (type) {
      case 'content': return '📖';
      case 'action': return '✅';
      case 'question': return '❓';
      default: return '💡';
    }
  };

  const getTypeBadge = () => {
    switch (type) {
      case 'content': return '内容推荐';
      case 'action': return '行动建议';
      case 'question': return '趣味问答';
      default: return '推荐';
    }
  };

  return (
    <Card
      image={image}
      onClick={onClick}
      className={className}
    >
      <div className="mb-2">
        <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
          <span>{getTypeIcon()}</span>
          <span>{getTypeBadge()}</span>
        </span>
      </div>
      <h4 className="mb-2">{title}</h4>
      <p className="text-gray-600 text-sm">{description}</p>
    </Card>
  );
};
