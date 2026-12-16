// Core Type Definitions for Xiaoyu AI Application
// Based on YYC³-XY UI/UX Design Specification

export interface User {
  id: string;
  name: string;
  age: number;
  avatar: string;
  growthStage: string;
}

export interface GrowthRecord {
  id: string;
  age: number;
  stage: string;
  dimensions: GrowthDimension[];
  achievements: Achievement[];
  lastUpdated: string;
}

export interface GrowthDimension {
  name: string;
  progress: number;
  items: GrowthItem[];
}

export interface GrowthItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  date?: string;
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  earnedDate: string;
}

export interface CultureItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  tags?: string[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: number;
  completed: boolean;
  locked: boolean;
}

export interface LearningProgressData {
  subject: string;
  progress: number;
  lessons: Lesson[];
  currentLesson?: Lesson;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  type?: 'text' | 'voice' | 'image';
}

export interface UserData {
  id: string;
  name: string;
  age: number;
  avatar: string;
  growthStage: string;
}

export interface Recommendation {
  id: string;
  type: 'content' | 'action' | 'question';
  title: string;
  description: string;
  image?: string;
}
