import { queryOptions, useQuery } from '@tanstack/react-query';
import { fetchSettings } from '../api/settings';

const ONE_HOUR = 60 * 60 * 1000;

export const settingsQueryKeys = {
  all: ['settings'] as const,
};

export const settingsQueryOptions = () =>
  queryOptions({
    queryKey: settingsQueryKeys.all,
    queryFn: fetchSettings,
    // 設定は変更頻度が低いため、自動再フェッチを抑制
    staleTime: ONE_HOUR,
  });

export const useSettings = () => useQuery(settingsQueryOptions());
