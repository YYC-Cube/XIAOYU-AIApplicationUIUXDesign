import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export interface CardProps {
  title?: string;
  subtitle?: string;
  image?: string;
  actions?: React.ReactNode;
  onClick?: () => void;
  hoverable?: boolean;
  bordered?: boolean;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  variant?: 'default' | 'gradient' | 'outline' | 'glass' | 'glass-green';
  glassVariant?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  children?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  image,
  actions,
  onClick,
  hoverable = true,
  bordered = false,
  rounded = 'xl',
  padding = 'md',
  variant = 'glass',
  glassVariant,
  className = '',
  children,
}) => {
  const { theme, isDark } = useTheme();
  const isCyber = theme === 'cyberpunk';
  const isAurora = theme === 'aurora';

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  const getCardClass = () => {
    if (isCyber) {
      const base = 'cyber-card';
      switch (variant) {
        case 'glass-green':
        case 'gradient':
          return `${base} cyber-gradient-cyan`;
        case 'outline':
          return `${base} cyber-card-subtle`;
        default:
          return base;
      }
    }

    if (isAurora) {
      const base = 'aurora-card';
      const gradientMap: Record<number, string> = { 1: 'aurora-gradient-1', 2: 'aurora-gradient-2', 3: 'aurora-gradient-3', 4: 'aurora-gradient-4', 5: 'aurora-gradient-5' };
      switch (variant) {
        case 'glass-green':
        case 'gradient':
          return `${base} ${gradientMap[glassVariant || 1] || 'aurora-gradient-1'}`;
        case 'outline':
          return `${base} aurora-card-subtle`;
        default:
          return glassVariant ? `${base} ${gradientMap[glassVariant] || ''}` : base;
      }
    }

    // Liquid glass (default)
    const base = 'glass-card';
    const greenClass = glassVariant ? ` glass-green-${glassVariant}` : '';

    switch (variant) {
      case 'glass':
        return `${base}${greenClass}`;
      case 'glass-green':
        return `${base} glass-green-${glassVariant || 1}`;
      case 'gradient':
        return `${base} glass-green-3`;
      case 'outline':
        return `${base} glass-card-subtle`;
      default:
        return base;
    }
  };

  const hoverStyles = hoverable ? '' : 'hover:!transform-none hover:!shadow-none';
  const clickStyles = onClick ? 'cursor-pointer' : '';
  const borderStyles = bordered
    ? (isCyber ? 'border border-cyan-500/30' : isDark ? 'border border-white/10' : 'border border-white/40')
    : '';

  return (
    <div
      className={`
        ${getCardClass()}
        ${hoverStyles}
        ${clickStyles}
        ${borderStyles}
        overflow-hidden
        ${className}
      `}
      onClick={onClick}
    >
      {image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className={`absolute inset-0 ${isCyber ? 'bg-gradient-to-t from-black/40 to-transparent' : 'bg-gradient-to-t from-black/20 to-transparent'}`} />
        </div>
      )}
      <div className={paddingStyles[padding]}>
        {title && (
          <h3 className={`mb-1 ${isCyber ? 'text-cyan-300' : isDark ? 'text-white/90' : 'text-gray-800'}`}>{title}</h3>
        )}
        {subtitle && (
          <p className={`text-sm mb-2 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>{subtitle}</p>
        )}
        {children}
        {actions && (
          <div className="mt-4 flex gap-2 justify-end">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};
