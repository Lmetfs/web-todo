import type { FormEvent } from 'react';
import { useTheme } from '../context/ThemeContext';

export interface TodoFormProps {
  /** 草稿由父组件持有：打字才会触发父组件重渲染，这是本周要观察的现象 */
  value: string;
  onChange: (text: string) => void;
  onAdd: (text: string) => void;
}

export default function TodoForm({ value, onChange, onAdd }: TodoFormProps) {
  const { theme } = useTheme();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (value.trim() === '') return;
    onAdd(value);
    onChange('');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className={`todo-input todo-input--${theme}`}
        type="text"
        value={value}
        placeholder="要做什么？回车或点添加"
        maxLength={120}
        onChange={event => onChange(event.target.value)}
      />
      <button className="btn primary" type="submit">
        添加
      </button>
    </form>
  );
}
