import { useCallback, useMemo, useState } from 'react';
import { addTodo, clearCompleted, removeTodo, toggleTodo, type Todo } from '../lib/todo';

export type TodoFilter = 'all' | 'active' | 'done';

export interface UseTodosResult {
  todos: Todo[];
  visible: Todo[];
  filter: TodoFilter;
  setFilter: (filter: TodoFilter) => void;
  add: (text: string) => void;
  toggle: (id: number) => void;
  remove: (id: number) => void;
  clear: () => void;
  total: number;
  remaining: number;
  finished: number;
}

/**
 * 只复用「逻辑」，不复用「状态」。
 *
 * useState 写在 Hook 内部 —— 每次调用 useTodos() 都各自拿到一份 state。
 * 想让两个页面共享数据，靠「调同一个 Hook」做不到，必须把状态提升到共同祖先。
 *
 * 三个操作函数用 useCallback 包住（依赖为空，引用恒定），传给 memo 子组件时引用稳定。
 */
export function useTodos(initial: Todo[] = []): UseTodosResult {
  const [todos, setTodos] = useState<Todo[]>(() => initial);
  const [filter, setFilter] = useState<TodoFilter>('all');

  const add = useCallback((text: string) => setTodos(prev => addTodo(prev, text)), []);
  const toggle = useCallback((id: number) => setTodos(prev => toggleTodo(prev, id)), []);
  const remove = useCallback((id: number) => setTodos(prev => removeTodo(prev, id)), []);
  const clear = useCallback(() => setTodos(prev => clearCompleted(prev)), []);

  // 过滤结果缓存：todos 或筛选条件不变就不重算
  const visible = useMemo(() => {
    if (filter === 'active') return todos.filter(todo => !todo.completed);
    if (filter === 'done') return todos.filter(todo => todo.completed);
    return todos;
  }, [todos, filter]);

  const total = todos.length;
  // remaining 只是一次 filter + length 的廉价计算，按课上要求「简单计算不必缓存」：
  // 缓存本身要建数组、比依赖，成本可能比重算还高。只有 visible 那份过滤结果才值得 useMemo。
  const remaining = todos.filter(todo => !todo.completed).length;

  return {
    todos, visible, filter, setFilter, add, toggle, remove, clear,
    total, remaining, finished: total - remaining,
  };
}
