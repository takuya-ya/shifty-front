import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "../api/auth";
import { settingsQueryKeys } from "@/features/settings/hooks/useSettings";
import { shiftQueryKeys } from "@/features/shift/hooks/useShifts";
import { staffQueryKeys } from "@/features/staff/hooks/useStaffs";
import { authQueryKeys } from "./useCurrentUser";

/**
 * ログアウトミューテーションフック。
 * 成功後に currentUser キャッシュを null にセットし、
 * 業務データのキャッシュを削除する。
 */
export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.setQueryData(authQueryKeys.currentUser, null);
      queryClient.removeQueries({ queryKey: settingsQueryKeys.all });
      queryClient.removeQueries({ queryKey: staffQueryKeys.all });
      queryClient.removeQueries({ queryKey: shiftQueryKeys.all });
    },
  });
};
