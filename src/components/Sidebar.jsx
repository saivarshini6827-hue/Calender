import { CalendarDays, LayoutDashboard, Settings, X, ListChecks } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/events', label: 'Events', icon: ListChecks },
  { to: '/settings', label: 'Settings', icon: Settings },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand-mark">ES</div>
          <div>
            <h1>EventSync</h1>
            <span>Calendar Management</span>
          </div>
          <button className="icon-button mobile-only" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} onClick={onClose}>
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        <div className="sidebar-card">
          <p>Next Focus</p>
          <strong>Keep high-priority events visible across every view.</strong>
        </div>
      </aside>
      {isOpen && <button className="sidebar-backdrop" onClick={onClose} aria-label="Close menu backdrop" />}
    </>
  );
}

export default Sidebar;
