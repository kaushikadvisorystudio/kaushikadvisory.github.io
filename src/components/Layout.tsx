import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/about', label: 'About' },
  { path: '/products', label: 'Products' },
  { path: '/contact', label: 'Contact' },
];

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand">
          <span className="brand-mark">KAS</span>
          <div>
            <p className="brand-name">Kaushik Advisory Studio</p>
            <p className="brand-tag">AI Products · Export · Machinery Sourcing</p>
          </div>
        </div>
        <nav className="site-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="page-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>© 2026 Kaushik Advisory Studio · Built with React + Vite</p>
      </footer>
    </div>
  );
}
