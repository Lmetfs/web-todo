import { Link } from 'react-router-dom';
import { loadTodos } from '../lib/storage';

/** 首页：只做入口与概览，不持有 Todo 状态（数据由 TodoPage 管，首页只读一次做展示） */
export default function HomePage() {
  const total = loadTodos().length;

  return (
    <main className="app">
      <header className="app-header">
        <div className="app-title">
          <h1>Todo · V4.0 RC</h1>
          <p className="app-sub">React + TypeScript + Vite + Router</p>
        </div>
      </header>

      <section className="home-body">
        <p>
          这是首页。待办清单已经拆成独立路由页面，点击下面的链接进入；离开再回来，数据靠
          localStorage 恢复，不会丢。
        </p>
        <p className="home-meta">当前已保存 {total} 条任务</p>
        <Link className="btn primary" to="/todos">
          进入待办清单
        </Link>
      </section>
    </main>
  );
}
