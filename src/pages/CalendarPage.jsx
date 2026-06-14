import { useState } from 'react';
import { Plus } from 'lucide-react';
import Calendar from '../components/Calendar.jsx';
import EventForm from '../components/EventForm.jsx';
import EventModal from '../components/EventModal.jsx';

function CalendarPage({ events, onAddEvent, onUpdateEvent, onDeleteEvent }) {
  const [view, setView] = useState('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  const openCreateForm = (date) => {
    setEditingEvent(date ? { date, startTime: '09:00', endTime: '10:00', title: '', description: '', category: 'Meetings', location: '', priority: 'Medium' } : null);
    setFormOpen(true);
  };

  const handleSubmit = (event) => {
    if (event.id) onUpdateEvent(event);
    else onAddEvent(event);
    setFormOpen(false);
    setEditingEvent(null);
  };

  const handleDelete = (eventId) => {
    onDeleteEvent(eventId);
    setSelectedEvent(null);
  };

  return (
    <div className="page-stack">
      <div className="page-title-row">
        <div>
          <span>Calendar Management</span>
          <h2>Calendar</h2>
        </div>
        <button className="primary-button" onClick={() => openCreateForm()}>
          <Plus size={17} /> New Event
        </button>
      </div>

      <div className="calendar-layout">
        <section className="content-panel">
          <div className="view-tabs">
            {['month', 'week', 'day'].map((option) => (
              <button key={option} className={view === option ? 'active' : ''} onClick={() => setView(option)}>
                {option}
              </button>
            ))}
          </div>
          <Calendar
            events={events}
            view={view}
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            onSelectEvent={setSelectedEvent}
            onCreateEvent={openCreateForm}
          />
        </section>

        <aside className="content-panel side-form-panel">
          <div className="section-heading">
            <div>
              <span>{formOpen ? 'Scheduling' : 'Quick glance'}</span>
              <h2>{formOpen ? (editingEvent?.id ? 'Edit event' : 'Create event') : 'This week'}</h2>
            </div>
          </div>
          {formOpen ? (
            <EventForm
              event={editingEvent}
              events={events}
              onSubmit={handleSubmit}
              onCancel={() => {
                setFormOpen(false);
                setEditingEvent(null);
              }}
            />
          ) : (
            <div className="mini-agenda">
              {events.slice(0, 6).map((event) => (
                <button key={event.id} onClick={() => setSelectedEvent(event)}>
                  <strong>{event.title}</strong>
                  <span>{event.date} · {event.startTime}</span>
                </button>
              ))}
            </div>
          )}
        </aside>
      </div>

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onEdit={(event) => {
          setSelectedEvent(null);
          setEditingEvent(event);
          setFormOpen(true);
        }}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default CalendarPage;
