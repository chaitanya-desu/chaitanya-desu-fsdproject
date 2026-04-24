import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Trash2, PlusCircle, Users } from 'lucide-react';

const AdminPanel = () => {
  const [slots, setSlots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('slots');

  // New Slot Form State
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [maxVisitors, setMaxVisitors] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [slotsRes, bookingsRes] = await Promise.all([
        axios.get('/slots'),
        axios.get('/bookings')
      ]);
      setSlots(slotsRes.data);
      setBookings(bookingsRes.data);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSlot = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/slots', { date, time, maxVisitors: Number(maxVisitors) });
      toast.success('Slot created successfully!');
      setDate(''); setTime(''); setMaxVisitors('');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create slot');
    }
  };

  const handleDeleteSlot = async (id) => {
    if(!window.confirm('Are you sure you want to delete this slot?')) return;
    try {
      await axios.delete(`/slots/${id}`);
      toast.success('Slot deleted');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete slot');
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-500">Loading admin panel...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          <button
            autoFocus
            onClick={() => setActiveTab('slots')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg focus:outline-none transition ${
              activeTab === 'slots' ? 'border-saffron-500 text-saffron-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Manage Slots
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg focus:outline-none transition ${
              activeTab === 'bookings' ? 'border-saffron-500 text-saffron-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            All Bookings
          </button>
        </nav>
      </div>

      {activeTab === 'slots' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Create Slot Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <PlusCircle className="mr-2 text-saffron-600" size={20} /> Create New Slot
              </h2>
              <form onSubmit={handleCreateSlot} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date</label>
                  <input type="date" required value={date} onChange={e => setDate(e.target.value)}
                         className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-saffron-500 focus:border-saffron-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Time Range</label>
                  <input type="text" required value={time} onChange={e => setTime(e.target.value)} placeholder="06:00 AM - 08:00 AM"
                         className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-saffron-500 focus:border-saffron-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Max Visitors</label>
                  <input type="number" required min="1" value={maxVisitors} onChange={e => setMaxVisitors(e.target.value)} placeholder="100"
                         className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-saffron-500 focus:border-saffron-500" />
                </div>
                <button type="submit" className="w-full bg-saffron-600 text-white py-2 px-4 rounded-md hover:bg-saffron-700 transition font-medium">
                  Add Slot
                </button>
              </form>
            </div>
          </div>

          {/* Slots List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <ul className="divide-y divide-gray-200">
                {slots.length === 0 ? (
                  <li className="p-6 text-center text-gray-500">No slots available. Create one to get started.</li>
                ) : slots.map((slot) => (
                  <li key={slot._id} className="p-4 hover:bg-gray-50 flex items-center justify-between transition">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {new Date(slot.date).toLocaleDateString()} &middot; {slot.time}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center mt-1">
                        <Users size={14} className="mr-1" /> Capacity: {slot.bookedCount} / {slot.maxVisitors}
                      </div>
                    </div>
                    <button onClick={() => handleDeleteSlot(slot._id)} className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition border border-transparent hover:border-red-100">
                      <Trash2 size={20} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Devotee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slot Details</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ticket Info</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booked At</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {bookings.length === 0 ? (
                  <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">No bookings found.</td></tr>
                ) : bookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{booking.user?.name || 'Unknown'}</div>
                      <div className="text-sm text-gray-500">{booking.user?.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{booking.slot ? new Date(booking.slot.date).toLocaleDateString() : 'N/A'}</div>
                      <div className="text-sm text-gray-500">{booking.slot?.time}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 font-medium">{booking.ticketType || 'Free Darshan'}</div>
                      <div className="text-sm text-gray-500">₹{booking.price || 0}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
