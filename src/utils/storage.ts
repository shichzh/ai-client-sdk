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

/**
 * localStorage 访问封装：宿主禁用存储（部分 WebView、隐私设置、禁用第三方存储）
 * 时 getItem/setItem 会抛 SecurityError。历史记录的持久化属于非关键能力，
 * 失败时只记录日志，不影响面板当前会话的可用性
 */
export const getStorageItem = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.error(`[ai-client-sdk] 读取 localStorage 失败（${key}）：`, error);
    return null;
  }
};

export const setStorageItem = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.error(`[ai-client-sdk] 写入 localStorage 失败（${key}）：`, error);
  }
};
