import TodoItem, { TodoItemRaw } from './TodoItem';
import type { Todo } from '../lib/todo';

export interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
  /** false 时使用未 memo 的组件，便于在同一页面对比优化前后 */
  optimized?: boolean;
}

/** 只负责把数组铺成列表，不持有状态。key 用 todo.id，不用下标 */
export default function TodoList({
  todos,
  onToggle,
  onRemove,
  optimized = true,
}: TodoListProps) {
  if (todos.length === 0) {
    return <p className="empty">还没有任务，先在上面加一条。</p>;
  }

  const Item = optimized ? TodoItem : TodoItemRaw;

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <Item key={todo.id} todo={todo} onToggle={onToggle} onRemove={onRemove} />
      ))}
    </ul>
  );
}
