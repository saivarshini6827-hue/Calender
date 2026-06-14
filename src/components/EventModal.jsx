import { Calendar, Clock, MapPin, Pencil, Trash2, X } from 'lucide-react';

function EventModal({ event, onClose, onEdit, onDelete }) {
  if (!event) return null;

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="event-modal" role="dialog" aria-modal="true" aria-label="Event details">
        <div className="modal-header">
          <div>
            <span className={`category-pill ${event.category.replace(/\s+/g, '-').toLowerCase()}`}>{event.category}</span>
            <h2>{event.title}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close event details">
            <X size={18} />
          </button>
        </div>
        <p>{event.description}</p>
        <div className="detail-list">
          <span>
            <Calendar size={17} /> {event.date}
          </span>
          <span>
            <Clock size={17} /> {event.startTime} - {event.endTime}
          </span>
          <span>
            <MapPin size={17} /> {event.location}
          </span>
          <span className={`priority-badge ${event.priority.toLowerCase()}`}>{event.priority} Priority</span>
        </div>
        <div className="modal-actions">
          <button className="secondary-button" onClick={() => onEdit(event)}>
            <Pencil size={16} /> Edit
          </button>
          <button className="danger-button" onClick={() => onDelete(event.id)}>
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </section>
    </div>
  );
}

export default EventModal;
