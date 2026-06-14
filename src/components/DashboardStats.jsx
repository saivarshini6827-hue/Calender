import { CalendarCheck, Clock, Flame, Users } from 'lucide-react';

function DashboardStats({ events }) {
  const today = new Date().toISOString().slice(0, 10);
  const highPriority = events.filter((event) => event.priority === 'High').length;
  const todayCount = events.filter((event) => event.date === today).length;
  const categories = new Set(events.map((event) => event.category)).size;

  const stats = [
    { label: 'Total Events', value: events.length, icon: CalendarCheck, tone: 'teal' },
    { label: "Today's Schedule", value: todayCount, icon: Clock, tone: 'blue' },
    { label: 'High Priority', value: highPriority, icon: Flame, tone: 'rose' },
    { label: 'Categories', value: categories, icon: Users, tone: 'amber' },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <article key={stat.label} className={`stat-card ${stat.tone}`}>
            <div>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
            <Icon size={24} />
          </article>
        );
      })}
    </div>
  );
}

export default DashboardStats;
