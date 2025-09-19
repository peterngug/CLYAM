const Events = () => {
  const events = [
    { id: 1, title: 'Youth Revival Night', date: '2025-10-05', description: 'Join us for worship and fellowship.' },
    { id: 2, title: 'Bible Study Series', date: '2025-10-12', description: 'Deep dive into Scripture.' },
    { id: 3, title: 'Community Outreach', date: '2025-10-19', description: 'Serving Nairobi together.' },
  ];

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen bg-gray-50">
      <h1 className="text-4xl font-bold text-center mb-8 text-primary">Upcoming Events</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map(event => (
          <div key={event.id} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
            <p className="text-gray-600 mb-4">{event.date}</p>
            <p>{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;