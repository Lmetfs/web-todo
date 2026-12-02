import { useEffect, useState } from 'react';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { addTodo, clearCompleted, removeTodo, toggleTodo, type Todo } from '../lib/todo';
import { loadTodos, saveTodos } from '../lib/storage';

/**
 * TodoPage：从 W12 的 TodoApp 原样接管状态与持久化，业务组件一行没改。
 * 与 W12 唯一的区别是——这里不再是应用根，而是一个路由页面；
 * 离开这个页面时组件会被卸载，回来时靠惰性初始化从 localStorage 恢复。
 */
export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const handleAdd = (text: string) => setTodos(prev => addTodo(prev, text));
  const handleToggle = (id: number) => setTodos(prev => toggleTodo(prev, id));
  const handleRemove = (id: number) => setTodos(prev => removeTodo(prev, id));
  const handleClearCompleted = () => setTodos(prev => clearCompleted(prev));

  const remaining = todos.filter(todo => !todo.completed).length;
  const finished = todos.length - remaining;

  return (
    <main className="app">
      <header className="app-header">
        <div className="app-title">
          <h1>待办清单</h1>
          <p className="app-sub">V4.0 RC · 路由页面 /todos</p>
        </div>
      </header>

      <TodoForm onAdd={handleAdd} />

      <TodoList todos={todos} onToggle={handleToggle} onRemove={handleRemove} />

      <footer className="app-footer">
        <span className="counter">
          共 {todos.length} 项 · 待办 {remaining} · 已完成 {finished}
        </span>
        <button
          type="button"
          className="btn ghost"
          onClick={handleClearCompleted}
          disabled={finished === 0}
        >
          清空已完成
        </button>
      </footer>
    </main>
  );
}
