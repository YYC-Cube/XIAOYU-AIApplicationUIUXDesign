import React from 'react';

export interface SectionTitleProps {
  title: string;
  subtitle?: string;
  onMore?: () => void;
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  onMore,
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      <div>
        <h2 className="text-gray-900">{title}</h2>
        {subtitle && (
          <p className="text-gray-600 text-sm mt-1">{subtitle}</p>
        )}
      </div>
      {onMore && (
        <button
          onClick={onMore}
          className="text-purple-600 hover:text-purple-700 font-medium text-sm flex items-center gap-1"
        >
          查看更多
          <span>›</span>
        </button>
      )}
    </div>
  );
};
