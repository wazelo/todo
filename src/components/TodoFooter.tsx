import { FilterType } from '../types'

interface TodoFooterProps {
  filter: FilterType
  onFilterChange: (filter: FilterType) => void
  activeCount: number
}

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'active', label: '进行中' },
  { key: 'completed', label: '已完成' },
]

function TodoFooter({ filter, onFilterChange, activeCount }: TodoFooterProps) {
  return (
    <div className="flex items-center justify-between bg-white rounded-lg px-4 py-3 shadow-sm border border-gray-100">
      {/* 统计信息 */}
      <span className="text-gray-500 text-sm">
        还有 <strong className="text-blue-600">{activeCount}</strong> 项待完成
      </span>

      {/* 筛选按钮 */}
      <div className="flex gap-1">
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => onFilterChange(f.key)}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filter === f.key
                ? 'bg-blue-500 text-white'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TodoFooter
