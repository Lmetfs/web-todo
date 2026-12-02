import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TodoPage from './pages/TodoPage';
import NotFoundPage from './pages/NotFoundPage';
import ThemeToggle from './components/ThemeToggle';

/**
 * 应用根：只做两件事——提供 Router，把路径映射到页面。
 * 导航条放在 Routes 外面，切页时它不会被卸载，主题按钮也就一直挂在那儿。
 */
export default function App() {
  return (
    <BrowserRouter>
      <div className="shell">
        <nav className="topnav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}>
            首页
          </NavLink>
          <NavLink
            to="/todos"
            className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
          >
            待办
          </NavLink>
          <ThemeToggle />
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/todos" element={<TodoPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
