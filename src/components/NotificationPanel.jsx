import { AlertCircle, CalendarClock, CheckCircle2, X } from 'lucide-react';

function NotificationPanel({ events, onClose }) {
  const today = new Date(new Date().toDateString());
  const upcoming = events
    .filter((event) => new Date(event.date) >= today)
    .slice(0, 5);

  return (
    <section className="notification-panel" aria-label="Notifications">
      <div className="panel-header">
        <div>
          <h2>Notifications</h2>
          <p>{upcoming.length} upcoming reminders</p>
        </div>
        <button className="icon-button" onClick={onClose} aria-label="Close notifications">
          <X size={18} />
        </button>
      </div>
      <div className="notification-list">
        {upcoming.map((event) => (
          <article key={event.id} className="notification-item">
            <CalendarClock size={18} />
            <div>
              <strong>{event.title}</strong>
              <span>
                {event.date} at {event.startTime}
              </span>
            </div>
            {event.priority === 'High' && <AlertCircle className="alert-icon" size={17} />}
          </article>
        ))}
        <article className="notification-item success">
          <CheckCircle2 size={18} />
          <div>
            <strong>Calendar synced</strong>
            <span>All event updates are saved locally.</span>
          </div>
        </article>
      </div>
    </section>
  );
}

export default NotificationPanel;
