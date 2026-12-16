import { BaseAPIService } from './baseService';
import { API_PATHS } from './config';
import { ChatMessage } from '@/types';

export interface TextMessageRequest {
  userId: string;
  message: string;
  context?: ConversationContext;
  options?: MessageOptions;
}

export interface TextMessageResponse {
  messageId: string;
  response: string;
  sessionId: string;
  timestamp: string;
  suggestions?: string[];
}

export interface ConversationContext {
  sessionId?: string;
  previousMessages?: ChatMessage[];
  currentTopic?: string;
}

export interface MessageOptions {
  temperature?: number;
  maxTokens?: number;
  includeVoice?: boolean;
}

export interface VoiceRecognitionParams {
  userId: string;
  language?: 'zh-CN' | 'en-US';
  continuous?: boolean;
  interimResults?: boolean;
}

export interface VoiceSession {
  sessionId: string;
  userId: string;
  status: 'listening' | 'processing' | 'completed' | 'error';
  startTime: string;
}

export interface AISuggestion {
  id: string;
  text: string;
  type: 'question' | 'topic' | 'action';
  priority: number;
}

export class AIService extends BaseAPIService {
  async sendTextMessage(request: TextMessageRequest): Promise<TextMessageResponse> {
    return this.post<TextMessageResponse>(
      `${API_PATHS[this.apiVersion].AI}/message`,
      request
    );
  }

  async startVoiceRecognition(params: VoiceRecognitionParams): Promise<VoiceSession> {
    return this.post<VoiceSession>(
      `${API_PATHS[this.apiVersion].AI}/voice/start`,
      params
    );
  }

  async stopVoiceRecognition(sessionId: string): Promise<void> {
    return this.post<void>(
      `${API_PATHS[this.apiVersion].AI}/voice/stop`,
      { sessionId }
    );
  }

  async getConversationHistory(
    userId: string,
    params?: { limit?: number; before?: string; after?: string }
  ): Promise<ChatMessage[]> {
    return this.get<ChatMessage[]>(
      `${API_PATHS[this.apiVersion].AI}/conversations/${userId}`,
      params
    );
  }

  async clearConversationHistory(userId: string): Promise<void> {
    return this.delete<void>(
      `${API_PATHS[this.apiVersion].AI}/conversations/${userId}`
    );
  }

  async getAISuggestions(
    userId: string,
    context: Record<string, any>
  ): Promise<AISuggestion[]> {
    return this.post<AISuggestion[]>(
      `${API_PATHS[this.apiVersion].AI}/suggestions/${userId}`,
      context
    );
  }
}

// 创建单例实例
export const aiService = new AIService();
