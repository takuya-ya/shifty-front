import { z } from 'zod';

const STORE_NAME_MAX_LENGTH = 255;

export const settingsFormSchema = z.object({
  store_name: z
    .string()
    .max(STORE_NAME_MAX_LENGTH, `店舗名は${STORE_NAME_MAX_LENGTH}文字以内で入力してください`)
    .nullable(),
});

export type SettingsFormValues = z.infer<typeof settingsFormSchema>;
