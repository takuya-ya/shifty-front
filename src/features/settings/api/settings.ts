import { get, put } from '@/shared/api/client';
import { parseJsonOrThrow, throwIfNotOk } from '@/shared/api/error';
import type { Settings } from '../types';

export const fetchSettings = async (): Promise<Settings> => {
  const response = await get('/api/v1/settings');
  const body = await parseJsonOrThrow<{ data: Settings }>(response, '設定の取得に失敗しました');
  return body.data;
};

export const updateSettings = async (values: Settings): Promise<void> => {
  const response = await put<Settings>('/api/v1/settings', values);
  await throwIfNotOk(response, '設定の更新に失敗しました');
};
