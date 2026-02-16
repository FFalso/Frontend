import { NavLink } from 'react-router-dom';

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

type MenuItem = {
  label: string;
  path: string;
  icon: string;
  disabled?: boolean;
};

const menuItems: MenuItem[] = [
  { label: 'Dashboard', path: '/', icon: 'ri-dashboard-line' },
  { label: 'Backtesting', path: '/backtesting', icon: 'ri-line-chart-line' },
  { label: 'Data / Autodata', path: '/data', icon: 'ri-database-2-line' },
  { label: 'Bots', path: '/bots', icon: 'ri-robot-2-line', disabled: true },
  { label: 'Settings', path: '/settings', icon: 'ri-settings-3-line' },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header px-3 py-4">
          <div className="logo-mark">TD</div>
          <div>
            <h1 className="logo-title mb-0">TradeDesk</h1>
            <small className="text-muted">Personal Dashboard</small>
          </div>
        </div>

        <nav className="sidebar-nav px-2">
          <p className="sidebar-section-title px-2">Navigation</p>
          {menuItems.map((item) => {
            if (item.disabled) {
              return (
                <span key={item.path} className="sidebar-link disabled" aria-disabled="true">
                  <i className={item.icon} />
                  <span>{item.label}</span>
                  <span className="badge rounded-pill text-bg-secondary ms-auto">Soon</span>
                </span>
              );
            }

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <i className={item.icon} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <footer className="sidebar-footer mt-auto px-3 py-3">
          <div className="d-flex align-items-center gap-2">
            <div className="user-avatar">JD</div>
            <div>
              <p className="mb-0 small fw-semibold">Juan Dev</p>
              <small className="text-success">● Online</small>
            </div>
          </div>
        </footer>
      </aside>
      <div className={`sidebar-backdrop ${isOpen ? 'show' : ''}`} onClick={onClose} />
    </>
  );
}
