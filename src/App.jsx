import { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CalendarPage from './pages/CalendarPage.jsx';
import Events from './pages/Events.jsx';
import Settings from './pages/Settings.jsx';
import { initialEvents } from './data/eventsData.js';

const STORAGE_KEY = 'event_scheduler_events';

function App() {
  const [events, setEvents] = useState(() => {
    const savedEvents = localStorage.getItem(STORAGE_KEY);
    return savedEvents ? JSON.parse(savedEvents) : initialEvents;
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }, [events]);

  const sortedEvents = useMemo(
    () =>
      [...events].sort((a, b) => {
        const first = `${a.date}T${a.startTime}`;
        const second = `${b.date}T${b.startTime}`;
        return first.localeCompare(second);
      }),
    [events]
  );

  const addEvent = (event) => {
    setEvents((current) => [
      ...current,
      {
        ...event,
        id: crypto.randomUUID(),
        updatedAt: 'Just now',
      },
    ]);
  };

  const updateEvent = (updatedEvent) => {
    setEvents((current) =>
      current.map((event) =>
        event.id === updatedEvent.id ? { ...updatedEvent, updatedAt: 'Just now' } : event
      )
    );
  };

  const deleteEvent = (eventId) => {
    setEvents((current) => current.filter((event) => event.id !== eventId));
  };

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-main">
        <Navbar events={sortedEvents} onMenuClick={() => setSidebarOpen(true)} />
        <main className="page-container">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard events={sortedEvents} />} />
            <Route
              path="/calendar"
              element={
                <CalendarPage
                  events={sortedEvents}
                  onAddEvent={addEvent}
                  onUpdateEvent={updateEvent}
                  onDeleteEvent={deleteEvent}
                />
              }
            />
            <Route
              path="/events"
              element={
                <Events
                  events={sortedEvents}
                  onAddEvent={addEvent}
                  onUpdateEvent={updateEvent}
                  onDeleteEvent={deleteEvent}
                />
              }
            />
            <Route path="/settings" element={<Settings events={sortedEvents} setEvents={setEvents} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
