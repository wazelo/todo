import { Todo } from '../types'
import TodoItem from './TodoItem'

interface TodoListProps {
  todos: Todo[]
  onDelete: (id: string) => void
  onToggle: (id: string) => void
  onEdit: (id: string, newText: string) => void
}

function TodoList({ todos, onDelete, onToggle, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8 text-lg">
        暂无待办事项
      </div>
    )
  }

  return (
    <ul className="space-y-2 mb-6">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}

export default TodoList
