import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useTodos, type TodoFilter } from '../hooks/useTodos';
import { loadTodos, saveTodos } from '../lib/storage';

/** 优化前基线：用 ?raw=1 关掉 memo，其余代码完全相同 */
function useRawMode(): boolean {
  return new URLSearchParams(useLocation().search).get('raw') === '1';
}

export default function TodoPage() {
  // useMemo 让初始数据只在首次渲染时读一次
  const initial = useMemo(() => loadTodos(), []);
  const {
    todos, visible, filter, setFilter, add, toggle, remove, clear, total, remaining, finished,
  } = useTodos(initial);
  const [draft, setDraft] = useState('');
  const optimized = !useRawMode();

  // 持久化仍在页面层：Hook 只复用逻辑，不替页面决定要不要写存储
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  return (
    <main className="app">
      <header className="app-header">
        <div className="app-title">
          <h1>待办清单</h1>
          <p className="app-sub">V4.0 · useTodos({optimized ? 'memo 开启' : 'memo 关闭'})</p>
        </div>
      </header>

      <TodoForm value={draft} onChange={setDraft} onAdd={add} />
      <TodoList todos={visible} onToggle={toggle} onRemove={remove} optimized={optimized} />

      <div className="filter-row">
        {(['all', 'active', 'done'] as TodoFilter[]).map(item => (
          <button
            key={item}
            type="button"
            className={filter === item ? 'btn small active' : 'btn small'}
            onClick={() => setFilter(item)}
          >
            {item === 'all' ? '全部' : item === 'active' ? '待办' : '已完成'}
          </button>
        ))}
      </div>

      <footer className="app-footer">
        <span className="counter">
          共 {total} 项 · 待办 {remaining} · 已完成 {finished}
        </span>
        <button type="button" className="btn ghost" onClick={clear} disabled={finished === 0}>
          清空已完成
        </button>
      </footer>
    </main>
  );
}
