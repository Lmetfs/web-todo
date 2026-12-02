import { Link, useLocation } from 'react-router-dom';

/** 404：path="*" 兜底。显示当前访问的路径，并给一条回首页的路 */
export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <main className="app">
      <header className="app-header">
        <div className="app-title">
          <h1>404</h1>
          <p className="app-sub">没有这个页面</p>
        </div>
      </header>

      <section className="home-body">
        <p>
          路径 <code>{pathname}</code> 没有匹配到任何路由。
        </p>
        <Link className="btn primary" to="/">
          回到首页
        </Link>
      </section>
    </main>
  );
}
