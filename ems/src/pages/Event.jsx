import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Event() {
  const [events, setEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', event: '' });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/events')
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  const filteredEvents = events.filter((event) =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.event_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRegisterClick = (event) => {
    setSelectedEvent(event);
    setFormData({
      name: '',
      email: '',
      event: event.name,
    });
    setShowModal(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({
  name: formData.name,
  email: formData.email,
  event: {
    event_id: selectedEvent.event_id,
    name: selectedEvent.name,
    location: selectedEvent.location,
    date: selectedEvent.date,
    time: selectedEvent.time
  }
}),

      });
      if (response.ok) {
        alert('Registered successfully!');
        setShowModal(false);
      } else {
        alert('Registration failed.');
      }
    } catch (err) {
      console.error(err);
      alert('Error submitting form.');
    }
  };

  return (
    <section className="bg-blue-100 py-10 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* Header and Search */}
        <div className="flex flex-col md:flex-row items-start justify-between mb-8 gap-4">
          <h2 className="text-3xl font-bold text-blue-800">Events</h2>
          <div className="w-full md:w-auto">
            <input
              type="text"
              placeholder="Search by name, location, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-80 px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Event Cards */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div
                key={event._id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{event.name}</h3>
                  <p className="text-gray-600 mb-1"><strong>Date:</strong> {event.date}</p>
                  <p className="text-gray-600 mb-1"><strong>Time:</strong> {event.time}</p>
                  <p className="text-gray-600 mb-1"><strong>Location:</strong> {event.location}</p>
                  <p className="text-gray-600 mb-3"><strong>Event ID:</strong> {event.event_id}</p>
                </div>
                <button
                  onClick={() => handleRegisterClick(event)}
                  className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
                >
                  Register
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600">No matching events found.</p>
        )}

        {/* Modal for Registration */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg relative">
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl"
              >
                ×
              </button>
              <h3 className="text-xl font-bold mb-4 text-blue-700">
                Register for {selectedEvent.name}
              </h3>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
                <input
                  type="text"
                  value={selectedEvent.name}
                  disabled
                  className="w-full px-4 py-2 border bg-gray-100 rounded"
                />
                <input
                  type="text"
                  value={selectedEvent.event_id}
                  disabled
                  className="w-full px-4 py-2 border bg-gray-100 rounded"
                />
                <input
                  type="text"
                  value={selectedEvent.location}
                  disabled
                  className="w-full px-4 py-2 border bg-gray-100 rounded"
                />
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Event;
