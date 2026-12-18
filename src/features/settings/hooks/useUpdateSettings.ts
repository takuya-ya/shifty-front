import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { updateSettings } from '../api/settings';
import type { Settings } from '../types';
import { settingsQueryKeys } from './useSettings';

export const useUpdateSettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: Settings) => updateSettings(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: settingsQueryKeys.all });
      toast.success('設定を更新しました');
    },
    onError: () => {
      toast.error('設定の更新に失敗しました');
    },
  });
};
