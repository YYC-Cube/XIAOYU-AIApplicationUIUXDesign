/**
 * Type Definitions - Barrel Re-export Hub
 * 小语AI应用 - 类型定义统一入口
 *
 * 分类结构:
 *   common.ts      - 通用基础类型（ValidationResult, MessageLevel 等）
 *   user.ts        - 用户 / 儿童档案
 *   character.ts   - AI角色系统（主题、表情、性格、语音）
 *   learning.ts    - 课程 / 学习进度 / 推荐
 *   ai.ts          - 聊天消息 / AI交互
 *   notification.ts- 通知
 *   navigation.ts  - 导航页面 / 上下文
 *   growth.ts      - 成长树（GrowthNode / Timeline / AIAnalysis）
 *   growth-system.ts - 沫语成长守护体系
 *   badge.ts       - 勋章系统
 *   culture.ts     - 文化探索
 *   activity.ts    - 活动 / 任务
 *
 * @module types
 * @version 2.0.0
 */

// ─── 通用基础类型 ────────────────────────────────────────────
export type {
  ValidationMessage,
  ValidationResult,
  PaginationParams,
  PaginatedResponse,
  TimestampedEntity,
  SortDirection,
  OperationStatus,
  DifficultyLevel,
  TrendDirection,
  MessageLevel,
} from './common';

// ─── 用户类型 ────────────────────────────────────────────────
export type {
  UserData,
  Child,
} from './user';

// 向后兼容：User 是 UserData 的别名
export { type UserData as User } from './user';

// ─── 角色系统类型 ────────────────────────────────────────────
export type {
  BirthdayInfo,
  ThemeColors,
  ThemeFontSize,
  ThemeFontWeight,
  ThemeTypography,
  ThemeConfig,
  ExpressionTrigger,
  ExpressionConfig,
  PersonalityTraits,
  PersonalityConfig,
  VoiceSettings,
  CharacterImages,
  CharacterConfig,
} from './character';

// ─── 学习模块类型 ────────────────────────────────────────────
export type {
  Lesson,
  LearningProgressData,
  Recommendation,
} from './learning';

// ─── AI 系统类型 ─────────────────────────────────────────────
export type {
  ChatMessageType,
  ChatRole,
  ChatMessage,
  AIInteractionData,
  AIInteractionType,
} from './ai';

// ─── 通知类型 ────────────────────────────────────────────────
export type { Notification } from './notification';

// ─── 导航类型 ────────────────────────────────────────────────
export type {
  AppPage,
  NavigationData,
  NavigationContextType,
} from './navigation';

// ─── 成长核心类型（直接定义以避免跨模块冲突） ───────────────
/** 成长维度条目 */
export interface GrowthItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  date?: string;
}

/** 成长维度 */
export interface GrowthDimension {
  name: string;
  progress: number;
  items: GrowthItem[];
}

/** 成就/徽章 */
export interface Achievement {
  id: string;
  title: string;
  icon: string;
  earnedDate: string;
}

/** 成长记录（首页/卡片用） */
export interface GrowthRecord {
  id: string;
  age: number;
  stage: string;
  dimensions: GrowthDimension[];
  achievements: Achievement[];
  lastUpdated: string;
}

/** 文化条目（列表/轮播用） */
export interface CultureItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  tags?: string[];
}

// ─── 成长树类型 ──────────────────────────────────────────────
export type {
  GrowthNode,
  GrowthContent,
  Attachment,
  Milestone,
  Evidence,
  CulturalElement,
  GrowthMetadata,
  AIAnalysis,
  Insight,
  GrowthRecommendation,
  Pattern,
  Prediction,
  GrowthTimeline,
  GrowthStatistics,
  AIAssistantConfig,
} from './growth';

// ─── 沫语成长守护体系类型 ───────────────────────────────────
export {
  GrowthStage,
} from './growth-system';

export type {
  DevelopmentDimension,
  RoleType,
  GrowthCulturalElement,
  AgeStageConfig,
  MilestoneRecord,
  GrowthSystemRecord,
  DimensionProgress,
  DimensionItem,
  AIAnalysisResult,
  GrowthTrendPrediction,
  CulturalSuggestion,
  SystemConfig,
  AnnualSummary,
  HealthRecord,
  CulturalExperience,
  RoleRecord,
  SystemHealth,
  SystemReport,
} from './growth-system';

// ─── 勋章系统类型 ───────────────────────────────────────────
export type {
  Badge,
  BadgeSeries,
  BadgeLevel,
  BadgeCategory,
  BadgeRarity,
  UnlockCondition,
  ConditionType,
  ShareContent,
  BadgeMetadata,
  SeriesProgress,
  SeriesMilestone,
  BadgeReward,
  BadgeGroup,
  BadgeStats,
} from './badge';

// ─── 文化探索类型 ───────────────────────────────────────────
export type {
  CultureType,
  InteractiveElement,
  KnowledgePoint,
  CultureMultimedia,
  CultureContent,
  CultureCategory,
  CultureProgress,
} from './culture';

// ─── 活动/任务类型 ──────────────────────────────────────────
export type {
  Activity,
  ActivityType,
  ActivityStatus,
  Participant,
  Reward,
  Requirement,
  ActivityFilter,
  ActivityStats,
} from './activity';
