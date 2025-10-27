

const events = [
  {
    image: "/Event_1.jpg",
    title: 'Tech WorkShop',
    date: 'Dec 15, 2024',
    location: 'madurai',
  },
  {
    image: '/Event_2.jpg',
    title: 'Football match',
    date: 'Dec 20, 2024',
    location: 'Main Auditorium,chennai ',
  },
  {
    image: '/Event_3.jpg',
    title: 'Product Launch',
    date: 'Jan 10, 2025',
    location: 'coimbatore',
  },
];



function UpcomingEvents() {
  return (
    <section className="py-16 bg-white px-4 text-center">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Popular Events</h2>

      <div className="grid gap-6 lg:grid-cols-3 max-w-7xl mx-auto">
        {events.map((event, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow hover:shadow-lg transition duration-300 overflow-hidden"
          >
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5 text-left">
              <div className="flex justify-between items-center mb-2 text-sm">
                
                <span className="text-gray-500">{event.date}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">{event.title}</h3>
              <p className="text-gray-600 text-sm">
                 {event.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default UpcomingEvents;
