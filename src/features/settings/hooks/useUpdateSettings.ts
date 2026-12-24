import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { isApiError } from '@/shared/api/error';
import { updateSettings } from '../api/settings';
import type { Settings } from '../types';
import { settingsQueryKeys } from './useSettings';

export const useUpdateSettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: Settings) => updateSettings(values),
    // 再取得前に入力欄が有効になると、再取得後の値で入力中の内容が上書きされるため完了を待つ
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: settingsQueryKeys.all });
      toast.success('設定を更新しました');
    },
    onError: (error) => {
      const message =
        isApiError(error) && error.type === 'validation' ? error.message : '設定の更新に失敗しました';
      toast.error(message);
    },
  });
};
