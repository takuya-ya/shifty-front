import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { useSettings } from '../hooks/useSettings'
import { useUpdateSettings } from '../hooks/useUpdateSettings'
import { settingsFormSchema, type SettingsFormValues } from '../schemas/settingsFormSchema'

const STORE_NAME_INPUT_ID = 'store-name'

interface BasicSettingsFormFieldsProps {
  defaultValues: SettingsFormValues
}

function BasicSettingsFormFields({ defaultValues }: BasicSettingsFormFieldsProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    values: defaultValues,
  })
  const { mutate: updateSettings, isPending } = useUpdateSettings()

  function onSubmit(values: SettingsFormValues) {
    updateSettings(values)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>店舗情報</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Label htmlFor={STORE_NAME_INPUT_ID}>店舗名</Label>
          <Input
            id={STORE_NAME_INPUT_ID}
            type="text"
            className="max-w-md"
            disabled={isPending}
            {...register('store_name')}
          />
          {errors.store_name && <p className="text-sm text-red-500">{errors.store_name.message}</p>}
          <p className="text-sm text-gray-500">全画面のヘッダーに表示されます</p>
        </CardContent>
      </Card>
      <div className="flex justify-end">
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700 px-8" disabled={isPending}>
          保存する
        </Button>
      </div>
    </form>
  )
}

export function BasicSettingsForm() {
  const { data, isPending, isError } = useSettings()

  useEffect(() => {
    if (isError && data) toast.error('設定の再取得に失敗しました')
  }, [isError, data])

  if (isPending) return <p className="text-gray-500">読み込み中...</p>
  if (isError && !data) return <p className="text-red-600">設定の取得に失敗しました</p>

  return <BasicSettingsFormFields defaultValues={data} />
}
