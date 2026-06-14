import { Calendar, Clock, MapPin, Pencil, Trash2 } from 'lucide-react';

function EventCard({ event, onSelect, onEdit, onDelete }) {
  return (
    <article className="event-card" onClick={() => onSelect?.(event)}>
      <div className="event-card-top">
        <span className={`category-pill ${event.category.replace(/\s+/g, '-').toLowerCase()}`}>{event.category}</span>
        <span className={`priority-dot ${event.priority.toLowerCase()}`}>{event.priority}</span>
      </div>
      <h3>{event.title}</h3>
      <p>{event.description}</p>
      <div className="event-meta">
        <span>
          <Calendar size={15} /> {event.date}
        </span>
        <span>
          <Clock size={15} /> {event.startTime} - {event.endTime}
        </span>
        <span>
          <MapPin size={15} /> {event.location}
        </span>
      </div>
      <div className="card-actions" onClick={(eventObject) => eventObject.stopPropagation()}>
        <button className="ghost-button" onClick={() => onEdit?.(event)}>
          <Pencil size={15} /> Edit
        </button>
        <button className="ghost-button danger" onClick={() => onDelete?.(event.id)}>
          <Trash2 size={15} /> Delete
        </button>
      </div>
    </article>
  );
}

export default EventCard;
