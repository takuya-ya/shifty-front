import { useState } from 'react'
import { Settings as SettingsIcon } from 'lucide-react'

type SettingsTab = 'basic'

const menuItems: { id: SettingsTab; label: string }[] = [
  { id: 'basic', label: '基本設定' },
]

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('basic')

  return (
    <div className="flex h-full">
      <div className="w-[264px] bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200 flex items-center gap-2">
          <SettingsIcon className="w-5 h-5 text-gray-900" />
          <span className="text-gray-900">設定</span>
        </div>
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <SettingsIcon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1 overflow-auto p-8">
        {activeTab === 'basic' && <p>基本設定</p>}
      </div>
    </div>
  )
}
