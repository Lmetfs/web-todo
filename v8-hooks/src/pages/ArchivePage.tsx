import { useState } from 'react';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useTodos } from '../hooks/useTodos';
import type { Todo } from '../lib/todo';

/** 最小演示页：纯内存，不做归档流程，也不写 localStorage */
const DEMO: Todo[] = [
  { id: 101, text: '归档示例 A', completed: false },
  { id: 102, text: '归档示例 B', completed: true },
];

export default function ArchivePage() {
  const { visible, add, toggle, remove, total, remaining, finished } = useTodos(DEMO);
  const [draft, setDraft] = useState('');

  return (
    <main className="app">
      <header className="app-header">
        <div className="app-title">
          <h1>归档演示</h1>
          <p className="app-sub">V4.0 · 纯内存，与 TodoPage 状态独立</p>
        </div>
      </header>

      <p className="home-meta">这页只演示「同一个 Hook 调两次，各自一份 State」——在这里加任务，TodoPage 不会出现。</p>

      <TodoForm value={draft} onChange={setDraft} onAdd={add} />
      <TodoList todos={visible} onToggle={toggle} onRemove={remove} />

      <footer className="app-footer">
        <span className="counter">
          共 {total} 项 · 待办 {remaining} · 已完成 {finished}
        </span>
      </footer>
    </main>
  );
}
