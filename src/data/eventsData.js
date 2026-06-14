const today = new Date();

const formatDate = (offset = 0) => {
  const date = new Date(today);
  date.setDate(today.getDate() + offset);
  return date.toISOString().slice(0, 10);
};

export const categories = [
  'Meetings',
  'Workshops',
  'Conferences',
  'Personal Events',
  'Academic Events',
];

export const priorities = ['Low', 'Medium', 'High'];

export const initialEvents = [
  {
    id: 'evt-001',
    title: 'Product Roadmap Sync',
    description: 'Align on launch milestones, blockers, and upcoming release priorities.',
    date: formatDate(0),
    startTime: '09:30',
    endTime: '10:30',
    category: 'Meetings',
    location: 'Conference Room A',
    priority: 'High',
    updatedAt: 'Today',
  },
  {
    id: 'evt-002',
    title: 'Design Systems Workshop',
    description: 'Hands-on session for component tokens, accessibility states, and layout patterns.',
    date: formatDate(1),
    startTime: '13:00',
    endTime: '15:00',
    category: 'Workshops',
    location: 'Innovation Lab',
    priority: 'Medium',
    updatedAt: 'Yesterday',
  },
  {
    id: 'evt-003',
    title: 'AI in Education Conference',
    description: 'Keynotes and breakout sessions on adaptive learning technology.',
    date: formatDate(4),
    startTime: '10:00',
    endTime: '16:30',
    category: 'Conferences',
    location: 'Grand Hall',
    priority: 'High',
    updatedAt: '2 days ago',
  },
  {
    id: 'evt-004',
    title: 'Yoga and Recovery',
    description: 'Personal wellness block with guided stretching and breathing.',
    date: formatDate(0),
    startTime: '18:00',
    endTime: '19:00',
    category: 'Personal Events',
    location: 'Wellness Studio',
    priority: 'Low',
    updatedAt: 'Today',
  },
  {
    id: 'evt-005',
    title: 'Research Methods Seminar',
    description: 'Review survey design, literature mapping, and data collection ethics.',
    date: formatDate(7),
    startTime: '11:00',
    endTime: '12:30',
    category: 'Academic Events',
    location: 'Room 204',
    priority: 'Medium',
    updatedAt: 'Last week',
  },
  {
    id: 'evt-006',
    title: 'Client Renewal Review',
    description: 'Prepare renewal strategy, stakeholder map, and next-quarter success plan.',
    date: formatDate(2),
    startTime: '15:30',
    endTime: '16:15',
    category: 'Meetings',
    location: 'Zoom',
    priority: 'High',
    updatedAt: 'Today',
  },
];
