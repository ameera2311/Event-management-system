import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';

function AdminDashboard() {
  const [analytics, setAnalytics] = useState({ studentCount: 0, eventCount: 0 });
  const [activeTab, setActiveTab] = useState('overview');
  const [students, setStudents] = useState([]);
  const [events, setEvents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null);
  const [formData, setFormData] = useState({ name: '', date: '', location: '', event_id: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      alert('Access denied. Please log in as admin.');
      navigate('/login');
    } else {
      fetchAnalytics();
      fetchEvents();
      fetchStudents();
    }
  }, [navigate]);

  const fetchAnalytics = () => {
    fetch('http://localhost:5000/api/analytics', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Unauthorized');
        return res.json();
      })
      .then((data) => setAnalytics(data))
      .catch((err) => console.error('Analytics fetch error:', err));
  };

  const fetchStudents = () => {
    fetch('http://localhost:5000/api/registrations', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setFilteredStudents(data);
      })
      .catch((err) => console.error('Fetch students error:', err));
  };

  const fetchEvents = () => {
    fetch('http://localhost:5000/api/events', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setFilteredEvents(data);
      })
      .catch((err) => console.error('Fetch events error:', err));
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login');
  };

  const openCreateForm = () => {
    setFormData({ name: '', date: '', location: '', event_id: '' });
    setIsEditing(false);
    setEditingEventId(null);
    setShowForm(true);
  };

  const handleEdit = (event) => {
    setFormData({
      name: event.name,
      date: event.date.split('T')[0], // Format date properly
      location: event.location,
      event_id: event.event_id,
    });
    setIsEditing(true);
    setEditingEventId(event._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    const res = await fetch(`http://localhost:5000/api/events/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
      },
    });
    if (res.ok) {
      alert('Event deleted');
      fetchAnalytics();
      fetchEvents();
    } else {
      alert('Failed to delete event');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isEditing
      ? `http://localhost:5000/api/events/${editingEventId}`
      : 'http://localhost:5000/api/events';

    const method = isEditing ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (res.ok) {
      alert(isEditing ? 'Event updated successfully' : 'Event created successfully');
      setShowForm(false);
      setFormData({ name: '', date: '', location: '', event_id: '' });
      setIsEditing(false);
      setEditingEventId(null);
      fetchAnalytics();
      fetchEvents();
    } else {
      alert(data.message || 'Action failed');
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    if (activeTab === 'events') {
      const filtered = events.filter((event) =>
        event.name.toLowerCase().includes(term) || event.event_id.toLowerCase().includes(term)
      );
      setFilteredEvents(filtered);
    } else if (activeTab === 'students') {
      const filtered = students.filter((student) =>
        student.name.toLowerCase().includes(term) || student.email.toLowerCase().includes(term)
      );
      setFilteredStudents(filtered);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 text-gray-800 font-sans">
      <aside className="w-64 bg-white shadow-lg p-6 flex flex-col">
        <div className="text-2xl font-bold text-blue-700 mb-10">Event Admin</div>
        <nav className="space-y-4">
          <button onClick={() => setActiveTab('overview')} className="w-full text-left px-4 py-2 rounded-md hover:bg-blue-100">Overview</button>
          <button onClick={() => setActiveTab('events')} className="w-full text-left px-4 py-2 rounded-md hover:bg-blue-100">Events</button>
          <button onClick={() => setActiveTab('students')} className="w-full text-left px-4 py-2 rounded-md hover:bg-blue-100">Students</button>
        </nav>
        <div className="mt-auto">
          <button onClick={handleLogout} className="w-full mt-10 bg-red-500 text-white py-2 rounded-md hover:bg-red-600">Logout</button>
        </div>
      </aside>

      <main className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-500">Welcome back, Admin!</p>
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
              <h3 className="text-lg text-gray-600">Registered Students</h3>
              <p className="text-4xl font-bold text-blue-600 mt-2">{analytics.studentCount}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
              <h3 className="text-lg text-gray-600">Total Events</h3>
              <p className="text-4xl font-bold text-green-600 mt-2">{analytics.eventCount}</p>
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Event List</h2>
              <button onClick={openCreateForm} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Create Event</button>
            </div>
            <input type="text" placeholder="Search events by name or ID..." value={searchTerm} onChange={handleSearch} className="w-full p-2 border rounded mb-4" />
            <div className="overflow-x-auto rounded-lg shadow">
              <table className="min-w-full divide-y divide-gray-200 bg-white">
                <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
                  <tr>
                    <th className="px-6 py-3 text-left">Event Name</th>
                    <th className="px-6 py-3 text-left">Date</th>
                    <th className="px-6 py-3 text-left">Location</th>
                    <th className="px-6 py-3 text-left">Event ID</th>
                    <th className="px-6 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-gray-100">
                  {filteredEvents.map((event) => (
                    <tr key={event._id} className="hover:bg-gray-50 even:bg-gray-50">
                      <td className="px-6 py-4">{event.name}</td>
                      <td className="px-6 py-4">{event.date?.split('T')[0]}</td>
                      <td className="px-6 py-4">{event.location}</td>
                      <td className="px-6 py-4">{event.event_id}</td>
                      <td className="px-6 py-4 flex gap-3">
                        <button onClick={() => handleEdit(event)} className="text-blue-600 hover:text-blue-800"><Pencil size={18} /></button>
                        <button onClick={() => handleDelete(event._id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div>
            <h2 className="text-2xl font-bold mb-2">Registered Students</h2>
            <input type="text" placeholder="Search students by name or email..." value={searchTerm} onChange={handleSearch} className="w-full p-2 border rounded mb-4" />
            <div className="overflow-x-auto rounded-lg shadow">
              <table className="min-w-full divide-y divide-gray-200 bg-white">
                <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
                  <tr>
                    <th className="px-6 py-3 text-left">Student Name</th>
                    <th className="px-6 py-3 text-left">Email</th>
                    <th className="px-6 py-3 text-left">Event Name</th>
                    <th className="px-6 py-3 text-left">Registration ID</th>
                    <th className="px-6 py-3 text-left">Registered At</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-gray-100">
                  {filteredStudents.map((student, index) => (
                    <tr key={index} className="hover:bg-gray-50 even:bg-gray-50">
                      <td className="px-6 py-4">{student.name}</td>
                      <td className="px-6 py-4">{student.email}</td>
                      <td className="px-6 py-4">{student.event?.name}</td>
                      <td className="px-6 py-4">{student.user_id}</td>
                      <td className="px-6 py-4">{new Date(student.registeredAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
              <h2 className="text-xl font-bold mb-4">{isEditing ? 'Edit Event' : 'Create Event'}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Event Name"
                  className="w-full border px-4 py-2 rounded"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <input
                  type="date"
                  className="w-full border px-4 py-2 rounded"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Location"
                  className="w-full border px-4 py-2 rounded"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Event ID"
                  className="w-full border px-4 py-2 rounded"
                  value={formData.event_id}
                  onChange={(e) => setFormData({ ...formData, event_id: e.target.value })}
                  required
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    {isEditing ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
