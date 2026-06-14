import { RotateCcw, Trash2 } from 'lucide-react';
import { initialEvents } from '../data/eventsData.js';

function Settings({ events, setEvents }) {
  const categoryCount = new Set(events.map((event) => event.category)).size;

  return (
    <div className="page-stack">
      <div className="page-title-row">
        <div>
          <span>Preferences</span>
          <h2>Settings</h2>
        </div>
      </div>
      <section className="settings-grid">
        <article className="content-panel">
          <h2>Local storage</h2>
          <p>Events are persisted in this browser with local storage. You can restore the demo data or clear the calendar.</p>
          <div className="settings-actions">
            <button className="secondary-button" onClick={() => setEvents(initialEvents)}>
              <RotateCcw size={16} /> Restore demo data
            </button>
            <button className="danger-button" onClick={() => setEvents([])}>
              <Trash2 size={16} /> Clear events
            </button>
          </div>
        </article>
        <article className="content-panel settings-summary">
          <span>Total events</span>
          <strong>{events.length}</strong>
          <span>Active categories</span>
          <strong>{categoryCount}</strong>
        </article>
      </section>
    </div>
  );
}

export default Settings;
