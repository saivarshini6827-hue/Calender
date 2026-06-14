import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import EventCard from '../components/EventCard.jsx';
import EventForm from '../components/EventForm.jsx';
import EventModal from '../components/EventModal.jsx';
import { categories as defaultCategories, priorities } from '../data/eventsData.js';

function Events({ events, onAddEvent, onUpdateEvent, onDeleteEvent }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [priority, setPriority] = useState('All');
  const [date, setDate] = useState('');
  const [sortBy, setSortBy] = useState('dateAsc');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  const categories = Array.from(new Set([...defaultCategories, ...events.map((event) => event.category)]));

  const filteredEvents = useMemo(() => {
    return events
      .filter((event) => event.title.toLowerCase().includes(query.toLowerCase()))
      .filter((event) => (category === 'All' ? true : event.category === category))
      .filter((event) => (priority === 'All' ? true : event.priority === priority))
      .filter((event) => (date ? event.date === date : true))
      .sort((a, b) => {
        if (sortBy === 'dateDesc') return `${b.date}${b.startTime}`.localeCompare(`${a.date}${a.startTime}`);
        if (sortBy === 'priority') return priorities.indexOf(b.priority) - priorities.indexOf(a.priority);
        return `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`);
      });
  }, [events, query, category, priority, date, sortBy]);

  const submitForm = (event) => {
    if (event.id) onUpdateEvent(event);
    else onAddEvent(event);
    setFormOpen(false);
    setEditingEvent(null);
  };

  const removeEvent = (eventId) => {
    onDeleteEvent(eventId);
    setSelectedEvent(null);
  };

  return (
    <div className="page-stack">
      <div className="page-title-row">
        <div>
          <span>Scheduling</span>
          <h2>Events</h2>
        </div>
        <button className="primary-button" onClick={() => { setEditingEvent(null); setFormOpen(true); }}>
          <Plus size={17} /> New Event
        </button>
      </div>

      <section className="content-panel filters-panel">
        <label className="search-field">
          <Search size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search events by title" />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option>All</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={priority} onChange={(event) => setPriority(event.target.value)}>
          <option>All</option>
          {priorities.map((item) => <option key={item}>{item}</option>)}
        </select>
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
          <option value="dateAsc">Date ascending</option>
          <option value="dateDesc">Date descending</option>
          <option value="priority">Priority</option>
        </select>
      </section>

      {formOpen && (
        <section className="content-panel">
          <EventForm
            event={editingEvent}
            events={events}
            onSubmit={submitForm}
            onCancel={() => {
              setFormOpen(false);
              setEditingEvent(null);
            }}
          />
        </section>
      )}

      <div className="event-list">
        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onSelect={setSelectedEvent}
            onEdit={(item) => {
              setEditingEvent(item);
              setFormOpen(true);
            }}
            onDelete={onDeleteEvent}
          />
        ))}
      </div>

      {filteredEvents.length === 0 && <p className="empty-copy center">No events match your filters.</p>}

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onEdit={(event) => {
          setSelectedEvent(null);
          setEditingEvent(event);
          setFormOpen(true);
        }}
        onDelete={removeEvent}
      />
    </div>
  );
}

export default Events;
