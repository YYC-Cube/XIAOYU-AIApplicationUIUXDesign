/**
 * Notification Type Definitions
 * 通知系统类型定义
 *
 * @module types/notification
 * @version 1.0.0
 */

import type { MessageLevel } from './common';

/** 应用内通知 */
export interface Notification {
  id: string;
  type: MessageLevel;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}
