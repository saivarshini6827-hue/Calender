import DashboardStats from '../components/DashboardStats.jsx';
import EventCard from '../components/EventCard.jsx';

function Dashboard({ events }) {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter((event) => event.date >= today).slice(0, 3);
  const todayEvents = events.filter((event) => event.date === today);
  const recent = [...events].slice(-5).reverse();

  return (
    <div className="page-stack">
      <section className="welcome-section">
        <div>
          <span>Good to see you</span>
          <h2>Plan the day without losing the week.</h2>
          <p>Your calendar is organized across meetings, personal time, academic work, and event programs.</p>
        </div>
        <div className="welcome-date">
          <strong>{new Date().toLocaleDateString('en-US', { weekday: 'long' })}</strong>
          <span>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </section>

      <DashboardStats events={events} />

      <div className="dashboard-grid">
        <section className="content-panel large-panel">
          <div className="section-heading">
            <div>
              <span>Upcoming</span>
              <h2>Next events</h2>
            </div>
          </div>
          <div className="event-list compact">
            {upcoming.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>

        <section className="content-panel">
          <div className="section-heading">
            <div>
              <span>Today</span>
              <h2>Schedule</h2>
            </div>
          </div>
          <div className="timeline-list">
            {todayEvents.length === 0 && <p className="empty-copy">No events scheduled today.</p>}
            {todayEvents.map((event) => (
              <article key={event.id}>
                <time>{event.startTime}</time>
                <div>
                  <strong>{event.title}</strong>
                  <span>{event.location}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-panel activity-panel">
          <div className="section-heading">
            <div>
              <span>Activity</span>
              <h2>Recent updates</h2>
            </div>
          </div>
          {recent.map((event) => (
            <article key={event.id} className="activity-row">
              <span className={`priority-marker ${event.priority.toLowerCase()}`} />
              <div>
                <strong>{event.title}</strong>
                <small>Updated {event.updatedAt}</small>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
