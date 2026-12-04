/**
 * Copyright 2026 shichzh
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import type {Message, AssistantMessage} from '../models/Message';
import type {HistoryItem} from '../models/HistoryItem';
import type {ToolCallDelta} from '../types';

export const isAssistantMessage = (message: Message): message is AssistantMessage => {
  return message.role === 'assistant' || message.role === null;
};

/**
 * 校验 localStorage 反序列化结果，避免脏数据在渲染期（historyList.map）抛出。
 * 需校验到 messages 元素：历史项被选中后 messages 会直接展开为 completedMessages，
 * 元素为 null/非对象时 Messages 组件读取 role 会抛错
 */
export const isHistoryItemArray = (value: unknown): value is HistoryItem[] => {
  return (
    Array.isArray(value) &&
    value.every(
      (item: unknown) =>
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        typeof item.id === 'string' &&
        'createdAt' in item &&
        typeof item.createdAt === 'number' &&
        'messages' in item &&
        Array.isArray(item.messages) &&
        item.messages.every(isMessage),
    )
  );
};

const isMessage = (value: unknown): value is Message => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('id' in value) || typeof value.id !== 'string') {
    return false;
  }
  if (!('content' in value) || typeof value.content !== 'string') {
    return false;
  }
  if (!('role' in value)) {
    return false;
  }
  if (
    value.role === 'system' ||
    value.role === 'user' ||
    value.role === 'assistant' ||
    value.role === null
  ) {
    return true;
  }
  return value.role === 'tool' && 'tool_call_id' in value && typeof value.tool_call_id === 'string';
};

/** 聚合只依赖 index，其余字段在 #mergeToolCalls / 归一化阶段再判空 */
export const isToolCallDeltaArray = (value: unknown): value is ToolCallDelta[] => {
  return (
    Array.isArray(value) &&
    value.every(
      (item: unknown) =>
        typeof item === 'object' &&
        item !== null &&
        'index' in item &&
        typeof item.index === 'number',
    )
  );
};
