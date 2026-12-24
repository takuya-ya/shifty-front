import type { ReactNode } from 'react'
import { Calendar } from 'lucide-react'

interface PageHeaderProps {
  title: string
  center?: ReactNode
  children?: ReactNode
}

export function PageHeader({ title, center, children }: PageHeaderProps) {
  // min-h: 中身が一番高いシフト管理（期間表示）に合わせ、全画面のヘッダーの高さをそろえる
  return (
    <header className="min-h-[75px] bg-white border-b border-gray-200 px-6 py-4 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <span className="font-bold text-gray-900">Shifty</span>
        </div>
        <h1 className="text-gray-900">{title}</h1>
      </div>
      {/* center がなくても空の div を置き、children が中央の列に入らないようにする */}
      <div>{center}</div>
      <div className="flex justify-end">{children}</div>
    </header>
  )
}
