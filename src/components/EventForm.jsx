import { useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';
import { categories as defaultCategories, priorities } from '../data/eventsData.js';

const blankEvent = {
  title: '',
  description: '',
  date: new Date().toISOString().slice(0, 10),
  startTime: '09:00',
  endTime: '10:00',
  category: 'Meetings',
  location: '',
  priority: 'Medium',
};

function EventForm({ event, events, onSubmit, onCancel }) {
  const [form, setForm] = useState(blankEvent);
  const [customCategory, setCustomCategory] = useState('');
  const isEditing = Boolean(event?.id);

  const categories = Array.from(new Set([...defaultCategories, ...events.map((item) => item.category)]));

  useEffect(() => {
    setForm(event ? { ...blankEvent, ...event } : blankEvent);
    setCustomCategory('');
  }, [event]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (submitEvent) => {
    submitEvent.preventDefault();
    const category = form.category === 'Custom' ? customCategory.trim() : form.category;
    if (!category) return;
    onSubmit({ ...form, category });
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Event title
          <input value={form.title} onChange={(eventObject) => updateField('title', eventObject.target.value)} required />
        </label>
        <label>
          Date
          <input type="date" value={form.date} onChange={(eventObject) => updateField('date', eventObject.target.value)} required />
        </label>
        <label>
          Start time
          <input
            type="time"
            value={form.startTime}
            onChange={(eventObject) => updateField('startTime', eventObject.target.value)}
            required
          />
        </label>
        <label>
          End time
          <input type="time" value={form.endTime} onChange={(eventObject) => updateField('endTime', eventObject.target.value)} required />
        </label>
        <label>
          Category
          <select value={form.category} onChange={(eventObject) => updateField('category', eventObject.target.value)}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
            <option value="Custom">Custom category</option>
          </select>
        </label>
        <label>
          Priority
          <select value={form.priority} onChange={(eventObject) => updateField('priority', eventObject.target.value)}>
            {priorities.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </label>
        {form.category === 'Custom' && (
          <label>
            Custom category name
            <input value={customCategory} onChange={(eventObject) => setCustomCategory(eventObject.target.value)} required />
          </label>
        )}
        <label>
          Location
          <input value={form.location} onChange={(eventObject) => updateField('location', eventObject.target.value)} required />
        </label>
        <label className="full-span">
          Description
          <textarea value={form.description} onChange={(eventObject) => updateField('description', eventObject.target.value)} rows="4" required />
        </label>
      </div>
      <div className="form-actions">
        <button type="button" className="secondary-button" onClick={onCancel}>
          <X size={16} /> Cancel
        </button>
        <button type="submit" className="primary-button">
          <Save size={16} /> {isEditing ? 'Save Changes' : 'Create Event'}
        </button>
      </div>
    </form>
  );
}

export default EventForm;
