import { useState, useRef, useEffect, KeyboardEvent } from 'react'
import { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onDelete: (id: string) => void
  onToggle: (id: string) => void
  onEdit: (id: string, newText: string) => void
}

function TodoItem({ todo, onDelete, onToggle, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  // 进入编辑模式时自动聚焦输入框
  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  const handleDoubleClick = () => {
    setEditing(true)
    setEditText(todo.text)
  }

  const confirmEdit = () => {
    const trimmed = editText.trim()
    if (trimmed === '') {
      // 内容为空，取消编辑
      setEditing(false)
      setEditText(todo.text)
      return
    }
    onEdit(todo.id, trimmed)
    setEditing(false)
  }

  const cancelEdit = () => {
    setEditing(false)
    setEditText(todo.text)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      confirmEdit()
    } else if (e.key === 'Escape') {
      cancelEdit()
    }
  }

  return (
    <li className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      {/* 复选框 */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-5 h-5 text-blue-500 rounded border-gray-300 focus:ring-blue-400 cursor-pointer"
      />

      {/* 文本区域 */}
      {editing ? (
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={confirmEdit}
          className="flex-1 px-2 py-1 border border-blue-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-700"
        />
      ) : (
        <span
          onDoubleClick={handleDoubleClick}
          className={`flex-1 text-gray-700 cursor-default select-none ${
            todo.completed ? 'line-through text-gray-400' : ''
          }`}
        >
          {todo.text}
        </span>
      )}

      {/* 删除按钮 */}
      <button
        onClick={() => onDelete(todo.id)}
        className="text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg px-2 py-1 transition-colors font-medium shrink-0"
        title="删除"
      >
        删除
      </button>
    </li>
  )
}

export default TodoItem
