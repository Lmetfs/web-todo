import { memo } from 'react';
import type { Todo } from '../lib/todo';

export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}

function ItemBody({ todo, onToggle, onRemove }: TodoItemProps) {
  return (
    <li className={todo.completed ? 'todo-item done' : 'todo-item'}>
      <span className="todo-text" onClick={() => onToggle(todo.id)}>
        {todo.text}
      </span>
      <span className="todo-actions">
        <button type="button" className="btn small" onClick={() => onToggle(todo.id)}>
          {todo.completed ? '取消完成' : '完成'}
        </button>
        <button type="button" className="btn small danger" onClick={() => onRemove(todo.id)}>
          删除
        </button>
      </span>
    </li>
  );
}

/** 未优化版：父组件每次渲染都跟着渲染，用来记录优化前的基线 */
export function TodoItemRaw({ todo, onToggle, onRemove }: TodoItemProps) {
  console.log('[render] TodoItem', todo.id, todo.text);
  return <ItemBody todo={todo} onToggle={onToggle} onRemove={onRemove} />;
}

/**
 * 优化版：memo 对 props 做浅比较。
 * todo 对象与两个回调引用都不变时，输入文字不会带着列表一起重渲染。
 */
const TodoItem = memo(TodoItemRaw);
export default TodoItem;
