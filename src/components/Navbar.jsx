import { Bell, Menu, Search } from 'lucide-react';
import NotificationPanel from './NotificationPanel.jsx';
import { useState } from 'react';

function Navbar({ events, onMenuClick }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const upcomingCount = events.filter((event) => new Date(event.date) >= new Date(new Date().toDateString())).length;

  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenuClick} aria-label="Open menu">
        <Menu size={20} />
      </button>
      <div className="topbar-search">
        <Search size={18} />
        <input type="search" placeholder="Search the workspace" aria-label="Search workspace" />
      </div>
      <div className="topbar-actions">
        <button
          className="notification-button"
          onClick={() => setNotificationsOpen((open) => !open)}
          aria-label="Open notifications"
        >
          <Bell size={19} />
          {upcomingCount > 0 && <span>{upcomingCount}</span>}
        </button>
        <div className="user-chip">
          <span>AB</span>
          <div>
            <strong>Admin</strong>
            <small>Scheduler</small>
          </div>
        </div>
      </div>
      {notificationsOpen && <NotificationPanel events={events} onClose={() => setNotificationsOpen(false)} />}
    </header>
  );
}

export default Navbar;
