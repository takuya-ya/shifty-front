import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient } from '@tanstack/react-query';
import { createWrapper } from '@/test/utils';
import { fetchSettings } from '../../api/settings';
import type { Settings } from '../../types';
import { useSettings } from '../useSettings';

vi.mock('../../api/settings', () => ({
  fetchSettings: vi.fn(),
}));

const mockFetchSettings = vi.mocked(fetchSettings);

const settings: Settings = { store_name: 'テスト店' };

describe('useSettings', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    vi.clearAllMocks();
  });

  it('設定の値を取得できる', async () => {
    mockFetchSettings.mockResolvedValue(settings);

    const { result } = renderHook(() => useSettings(), {
      wrapper: createWrapper(queryClient),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(settings);
  });
});
