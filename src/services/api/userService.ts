import { BaseAPIService } from './baseService';
import { API_PATHS } from './config';
import { UserData, GrowthRecord } from '@/types';

export interface UserInfo extends UserData {
  preferences: UserPreferences;
  statistics: UserStatistics;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  language: 'zh-CN' | 'en-US';
  theme: 'light' | 'dark' | 'auto';
  voiceEnabled: boolean;
  voiceSpeed: number;
  fontSize: 'small' | 'medium' | 'large';
  culturalPreference?: string[];
}

export interface UserStatistics {
  totalInteractionTime: number;
  totalMessages: number;
  totalVoiceInteractions: number;
  favoriteTopics: string[];
  learningProgress: Record<string, number>;
}

export interface CreateUserRequest {
  name: string;
  age: number;
  guardian?: string;
  initialPreferences?: Partial<UserPreferences>;
}

export interface GrowthRecordQuery {
  startDate?: string;
  endDate?: string;
  limit?: number;
}

export class UserService extends BaseAPIService {
  async getUserInfo(userId: string): Promise<UserInfo> {
    return this.get<UserInfo>(
      `${API_PATHS[this.apiVersion].USERS}/${userId}`
    );
  }

  async updateUserInfo(userId: string, data: Partial<UserInfo>): Promise<UserInfo> {
    return this.put<UserInfo>(
      `${API_PATHS[this.apiVersion].USERS}/${userId}`,
      data
    );
  }

  async createUser(data: CreateUserRequest): Promise<UserInfo> {
    return this.post<UserInfo>(
      API_PATHS[this.apiVersion].USERS,
      data
    );
  }

  async deleteUser(userId: string): Promise<void> {
    return this.delete<void>(
      `${API_PATHS[this.apiVersion].USERS}/${userId}`
    );
  }

  async getGrowthRecords(
    userId: string,
    params: GrowthRecordQuery
  ): Promise<GrowthRecord[]> {
    return this.get<GrowthRecord[]>(
      `${API_PATHS[this.apiVersion].USERS}/${userId}/growth-records`,
      params
    );
  }

  async updateUserPreferences(
    userId: string,
    preferences: UserPreferences
  ): Promise<void> {
    return this.put<void>(
      `${API_PATHS[this.apiVersion].USERS}/${userId}/preferences`,
      preferences
    );
  }
}

// 创建单例实例
export const userService = new UserService();
