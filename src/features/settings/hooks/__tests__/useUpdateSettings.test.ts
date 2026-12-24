import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { QueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { createWrapper } from '@/test/utils';
import { updateSettings } from '../../api/settings';
import type { Settings } from '../../types';
import { settingsQueryKeys } from '../useSettings';
import { useUpdateSettings } from '../useUpdateSettings';

vi.mock('../../api/settings', () => ({
  updateSettings: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

const mockUpdateSettings = vi.mocked(updateSettings);

const settings: Settings = { store_name: 'テスト店' };

describe('useUpdateSettings', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    vi.clearAllMocks();
  });

  const renderUseUpdateSettings = () =>
    renderHook(() => useUpdateSettings(), { wrapper: createWrapper(queryClient) });

  it('updateSettings が入力値で呼び出される', async () => {
    mockUpdateSettings.mockResolvedValue(undefined);
    const { result } = renderUseUpdateSettings();

    await act(async () => {
      await result.current.mutateAsync(settings);
    });

    expect(mockUpdateSettings).toHaveBeenCalledWith(settings);
  });

  it('更新成功時に設定のキャッシュが無効化される', async () => {
    mockUpdateSettings.mockResolvedValue(undefined);
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries');
    const { result } = renderUseUpdateSettings();

    await act(async () => {
      await result.current.mutateAsync(settings);
    });

    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: settingsQueryKeys.all });
  });

  it('更新成功時に成功トーストが表示される', async () => {
    mockUpdateSettings.mockResolvedValue(undefined);
    const { result } = renderUseUpdateSettings();

    await act(async () => {
      await result.current.mutateAsync(settings);
    });

    expect(toast.success).toHaveBeenCalledWith('設定を更新しました');
  });

  it('更新失敗時にエラートーストが表示される', async () => {
    mockUpdateSettings.mockRejectedValue(new TypeError('Failed to fetch'));
    const { result } = renderUseUpdateSettings();

    act(() => {
      result.current.mutate(settings);
    });

    await waitFor(() => expect(toast.error).toHaveBeenCalledWith('設定の更新に失敗しました'));
  });
});
