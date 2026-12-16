import React, { useMemo } from 'react';
import { GrowthRecord } from '@/types';
import { Card } from '../foundation/Card';
import { Button } from '../foundation/Button';

export interface GrowthCardProps {
  ageStage: string;
  growthData: GrowthRecord;
  onViewDetails?: () => void;
  onEdit?: () => void;
  className?: string;
}

export const GrowthCard: React.FC<GrowthCardProps> = ({
  ageStage,
  growthData,
  onViewDetails,
  onEdit,
  className = '',
}) => {
  const overallProgress = useMemo(() => {
    const totalItems = growthData.dimensions.reduce((sum, dim) => sum + dim.items.length, 0);
    const completedItems = growthData.dimensions.reduce((sum, dim) => sum + dim.items.filter(item => item.completed).length, 0);
    return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  }, [growthData]);

  return (
    <Card className={`growth-card ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
            {growthData.age}
          </div>
          <div>
            <h3>{ageStage}</h3>
            <p className="text-gray-600 text-sm">
              最后更新: {new Date(growthData.lastUpdated).toLocaleDateString('zh-CN')}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-purple-600 text-3xl font-bold">
            {overallProgress}%
          </p>
          <p className="text-gray-500 text-xs">总体进度</p>
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        {growthData.dimensions.slice(0, 3).map((dimension, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm mb-1">
              <span>{dimension.name}</span>
              <span className="font-semibold">{dimension.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${dimension.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      
      {growthData.achievements.length > 0 && (
        <div className="flex gap-2 mb-4">
          {growthData.achievements.slice(0, 4).map((achievement) => (
            <div
              key={achievement.id}
              className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-2xl"
              title={achievement.title}
            >
              {achievement.icon}
            </div>
          ))}
          {growthData.achievements.length > 4 && (
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-600">
              +{growthData.achievements.length - 4}
            </div>
          )}
        </div>
      )}
      
      <div className="flex gap-2">
        <Button variant="outline" size="small" onClick={onViewDetails} fullWidth>
          查看详情
        </Button>
        <Button variant="ghost" size="small" onClick={onEdit}>
          编辑
        </Button>
      </div>
    </Card>
  );
};
