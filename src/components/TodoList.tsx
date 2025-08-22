import { useState } from 'react'
import './TodoList.css'

interface Todo {
  id: number
  text: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
}

function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: '测试 stagewise 框架', completed: false, priority: 'high' },
    { id: 2, text: '修改组件样式', completed: false, priority: 'medium' },
    { id: 3, text: '添加新功能', completed: true, priority: 'low' }
  ])
  const [newTodo, setNewTodo] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  const addTodo = () => {
    if (newTodo.trim()) {
      const todo: Todo = {
        id: Date.now(),
        text: newTodo.trim(),
        completed: false,
        priority
      }
      setTodos([...todos, todo])
      setNewTodo('')
    }
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#dc3545'
      case 'medium': return '#ffc107'
      case 'low': return '#28a745'
      default: return '#6c757d'
    }
  }

  return (
    <div className="todo-container">
      <h2>📝 待办事项列表</h2>
      <p>这是一个功能完整的待办事项应用，非常适合用 stagewise 来进行修改和扩展</p>
      
      <div className="todo-input-section">
        <div className="input-group">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="添加新的待办事项..."
            className="todo-input"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
            className="priority-select"
          >
            <option value="low">低优先级</option>
            <option value="medium">中优先级</option>
            <option value="high">高优先级</option>
          </select>
          <button onClick={addTodo} className="add-btn">
            添加
          </button>
        </div>
      </div>

      <div className="filter-section">
        <button
          onClick={() => setFilter('all')}
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        >
          全部 ({todos.length})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
        >
          未完成 ({todos.filter(t => !t.completed).length})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        >
          已完成 ({todos.filter(t => t.completed).length})
        </button>
      </div>

      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            <p>没有待办事项</p>
            <p className="hint">💡 尝试让 stagewise 添加一些示例数据或修改空状态的样式！</p>
          </div>
        ) : (
          filteredTodos.map(todo => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-content">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="todo-checkbox"
                />
                <span className="todo-text">{todo.text}</span>
                <span
                  className="priority-badge"
                  style={{ backgroundColor: getPriorityColor(todo.priority) }}
                >
                  {todo.priority === 'high' ? '高' : todo.priority === 'medium' ? '中' : '低'}
                </span>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="delete-btn"
              >
                删除
              </button>
            </div>
          ))
        )}
      </div>

      <div className="todo-stats">
        <p>总计: {todos.length} 项任务</p>
        <p>已完成: {todos.filter(t => t.completed).length} 项</p>
        <p>待完成: {todos.filter(t => !t.completed).length} 项</p>
      </div>
    </div>
  )
}

export default TodoList
