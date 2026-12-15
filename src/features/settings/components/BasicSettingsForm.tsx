import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const STORE_NAME_INPUT_ID = 'store-name'

export function BasicSettingsForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>店舗情報</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Label htmlFor={STORE_NAME_INPUT_ID}>店舗名</Label>
        <Input id={STORE_NAME_INPUT_ID} type="text" className="max-w-md" />
        <p className="text-sm text-gray-500">全画面のヘッダーに表示されます</p>
      </CardContent>
    </Card>
  )
}
