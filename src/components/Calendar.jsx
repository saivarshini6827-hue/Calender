import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const toDateKey = (date) => date.toISOString().slice(0, 10);

function Calendar({ events, view, currentDate, setCurrentDate, onSelectEvent, onCreateEvent }) {
  const todayKey = toDateKey(new Date());
  const monthLabel = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const getEventsForDate = (dateKey) => events.filter((event) => event.date === dateKey);

  const moveDate = (direction) => {
    const next = new Date(currentDate);
    if (view === 'month') next.setMonth(currentDate.getMonth() + direction);
    if (view === 'week') next.setDate(currentDate.getDate() + direction * 7);
    if (view === 'day') next.setDate(currentDate.getDate() + direction);
    setCurrentDate(next);
  };

  const renderMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const blanks = Array.from({ length: firstDay.getDay() });
    const days = Array.from({ length: daysInMonth }, (_, index) => new Date(year, month, index + 1));

    return (
      <div className="calendar-month">
        {weekDays.map((day) => (
          <strong key={day} className="calendar-weekday">
            {day}
          </strong>
        ))}
        {blanks.map((_, index) => (
          <div key={`blank-${index}`} className="calendar-day muted" />
        ))}
        {days.map((date) => {
          const key = toDateKey(date);
          const dayEvents = getEventsForDate(key);
          return (
            <button key={key} className={`calendar-day ${key === todayKey ? 'today' : ''}`} onClick={() => onCreateEvent(key)}>
              <span>{date.getDate()}</span>
              <div className="date-events">
                {dayEvents.slice(0, 3).map((event) => (
                  <span key={event.id} onClick={(clickEvent) => { clickEvent.stopPropagation(); onSelectEvent(event); }}>
                    {event.title}
                  </span>
                ))}
                {dayEvents.length > 3 && <small>+{dayEvents.length - 3} more</small>}
              </div>
            </button>
          );
        })}
      </div>
    );
  };

  const renderWeek = () => {
    const start = new Date(currentDate);
    start.setDate(currentDate.getDate() - currentDate.getDay());
    const days = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });

    return (
      <div className="calendar-week">
        {days.map((date) => {
          const key = toDateKey(date);
          const dayEvents = getEventsForDate(key);
          return (
            <section key={key} className={`week-column ${key === todayKey ? 'today' : ''}`}>
              <button className="week-header" onClick={() => onCreateEvent(key)}>
                <span>{weekDays[date.getDay()]}</span>
                <strong>{date.getDate()}</strong>
              </button>
              {dayEvents.map((event) => (
                <button key={event.id} className="agenda-chip" onClick={() => onSelectEvent(event)}>
                  <strong>{event.startTime}</strong>
                  <span>{event.title}</span>
                </button>
              ))}
            </section>
          );
        })}
      </div>
    );
  };

  const renderDay = () => {
    const key = toDateKey(currentDate);
    const dayEvents = getEventsForDate(key);

    return (
      <div className="daily-agenda">
        <div className="agenda-date">
          <span>{currentDate.toLocaleDateString('en-US', { weekday: 'long' })}</span>
          <strong>{currentDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</strong>
        </div>
        {dayEvents.length === 0 && (
          <button className="empty-state" onClick={() => onCreateEvent(key)}>
            <Plus size={18} /> Add the first event for this day
          </button>
        )}
        {dayEvents.map((event) => (
          <button key={event.id} className="daily-row" onClick={() => onSelectEvent(event)}>
            <span>{event.startTime} - {event.endTime}</span>
            <div>
              <strong>{event.title}</strong>
              <small>{event.location}</small>
            </div>
            <em className={`priority-badge ${event.priority.toLowerCase()}`}>{event.priority}</em>
          </button>
        ))}
      </div>
    );
  };

  return (
    <section className="calendar-shell">
      <div className="calendar-toolbar">
        <button className="icon-button" onClick={() => moveDate(-1)} aria-label="Previous period">
          <ChevronLeft size={18} />
        </button>
        <h2>{view === 'month' ? monthLabel : currentDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</h2>
        <button className="icon-button" onClick={() => moveDate(1)} aria-label="Next period">
          <ChevronRight size={18} />
        </button>
      </div>
      {view === 'month' && renderMonth()}
      {view === 'week' && renderWeek()}
      {view === 'day' && renderDay()}
    </section>
  );
}

export default Calendar;
