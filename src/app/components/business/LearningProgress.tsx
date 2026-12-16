import React from 'react';
import { LearningProgressData, Lesson } from '@/types';
import { Button } from '../foundation/Button';

export interface LearningProgressProps extends LearningProgressData {
  onContinue?: () => void;
  className?: string;
}

export const LearningProgress: React.FC<LearningProgressProps> = ({
  subject,
  progress,
  lessons,
  currentLesson,
  onContinue,
  className = '',
}) => {
  const completedLessons = lessons.filter(l => l.completed).length;
  const totalLessons = lessons.length;

  return (
    <div className={`learning-progress ${className}`}>
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3>{subject}</h3>
          <p className="text-gray-600 text-sm">
            {completedLessons}/{totalLessons} 课时
          </p>
        </div>
        
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span>学习进度</span>
            <span className="font-semibold text-purple-600">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        
        {currentLesson && (
          <div className="mb-4 p-4 bg-purple-50 rounded-lg">
            <p className="text-purple-900 text-sm font-medium mb-1">当前课程</p>
            <h4 className="mb-2">{currentLesson.title}</h4>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>⏱ {currentLesson.duration}分钟</span>
              <span>📚 进行中</span>
            </div>
          </div>
        )}
        
        <div className="space-y-2 max-h-48 overflow-y-auto mb-4">
          {lessons.slice(0, 5).map((lesson, index) => (
            <div
              key={lesson.id}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                lesson.completed 
                  ? 'bg-green-50' 
                  : lesson.locked 
                  ? 'bg-gray-50 opacity-60' 
                  : 'bg-white border border-gray-200'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                lesson.completed 
                  ? 'bg-green-500 text-white' 
                  : lesson.locked 
                  ? 'bg-gray-300 text-gray-600' 
                  : 'bg-purple-100 text-purple-600'
              }`}>
                {lesson.completed ? '✓' : lesson.locked ? '🔒' : index + 1}
              </div>
              <div className="flex-1">
                <p className={`text-sm ${lesson.locked ? 'text-gray-500' : 'text-gray-800'}`}>
                  {lesson.title}
                </p>
              </div>
              <p className="text-gray-500 text-xs">
                {lesson.duration}分钟
              </p>
            </div>
          ))}
        </div>
        
        {onContinue && currentLesson && (
          <Button
            variant="primary"
            fullWidth
            onClick={onContinue}
          >
            继续学习
          </Button>
        )}
      </div>
    </div>
  );
};
