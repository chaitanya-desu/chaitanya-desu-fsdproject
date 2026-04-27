import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Calendar as CalendarIcon, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [printingId, setPrintingId] = useState(null);
  const [allSlots, setAllSlots] = useState([]);
  const [rescheduleData, setRescheduleData] = useState({ bookingId: null, dateStr: null });

  useEffect(() => {
    fetchBookings();
    fetchSlots();
    
    // Fallback cleanup if afterprint doesn't fire
    const onAfterPrint = () => setPrintingId(null);
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get('/bookings/my-bookings');
      setBookings(data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const fetchSlots = async () => {
    try {
      const { data } = await axios.get('/slots');
      setAllSlots(data);
    } catch (error) {
      console.error('Failed to load slots');
    }
  };

  const handlePrint = (id) => {
    setPrintingId(id);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleReschedule = async (bookingId, newSlotId) => {
    try {
      await axios.put(`/bookings/${bookingId}/reschedule`, { newSlotId });
      toast.success('Booking rescheduled successfully and is pending approval.');
      setRescheduleData({ bookingId: null, dateStr: null });
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reschedule');
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-500">Loading your bookings...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #ticket-${printingId}, #ticket-${printingId} * {
            visibility: visible;
          }
          #ticket-${printingId} {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="mb-8 no-print">
        <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
        <p className="mt-2 text-gray-600">Your upcoming and past darshan reservations</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center border">
          <div className="w-16 h-16 bg-saffron-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CalendarIcon className="text-saffron-600" size={32} />
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No bookings found</h3>
          <p className="text-gray-500 mb-6">You haven't booked any darshan slots yet.</p>
          <Link to="/book-slot" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-saffron-600 hover:bg-saffron-700 transition">
            Book a Slot
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bookings.map((booking) => {
            const formattedDate = new Date(booking.slot.date).toLocaleDateString('en-US', {
              weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
            });

            return (
              <div key={booking._id} id={`ticket-${booking._id}`} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden flex flex-col relative group transition hover:-translate-y-1">
                {/* Ticket Header */}
                <div className={`text-white px-6 py-4 flex justify-between items-center bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjYjQ1MzA5IiBmaWxsLW9wYWNpdHk9IjAuMSI+PC9yZWN0Pgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iI2Q5NzcwNiIgc3Ryb2tlLW9wYWNpdHk9IjAuNCI+PC9wYXRoPgo8L3N2Zz4=')] ${
                  booking.status === 'confirmed' ? 'bg-green-600' : 
                  booking.status === 'rejected' ? 'bg-red-600' : 'bg-yellow-600'
                }`}>
                  <h3 className="font-bold text-lg tracking-wide">GANESH TEMPLE E-DARSHAN PASS</h3>
                  <span className={`text-xs bg-white px-2 py-1 rounded font-bold no-print ${
                    booking.status === 'confirmed' ? 'text-green-700' : 
                    booking.status === 'rejected' ? 'text-red-700' : 'text-yellow-700'
                  }`}>
                    {booking.status.toUpperCase()}
                  </span>
                </div>
                
                {/* Perforation effect */}
                <div className="border-t-[3px] border-dashed border-gray-300 relative no-print">
                  <div className="absolute -top-3 -left-3 w-6 h-6 bg-gray-50 rounded-full border-r border-gray-200"></div>
                  <div className="absolute -top-3 -right-3 w-6 h-6 bg-gray-50 rounded-full border-l border-gray-200"></div>
                </div>

                {/* Ticket Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="mb-4">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Pass No.</p>
                      <p className="font-mono font-medium text-gray-800 text-sm">{booking._id.toUpperCase()}</p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Date</p>
                        <p className="font-semibold text-gray-900 flex items-center">
                          <CalendarIcon size={14} className="mr-1 text-saffron-600 no-print" />
                          {new Date(booking.slot.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Time</p>
                        <p className="font-semibold text-gray-900 flex items-center">
                          <Clock size={14} className="mr-1 text-saffron-600 no-print" />
                          {booking.slot.time}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Pass Type</p>
                        <p className="font-semibold text-gray-900">
                          {booking.ticketType || 'Free Darshan'} (₹{booking.price || 0})
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-sm font-medium text-gray-600">
                      Admit: 1 Person
                    </div>
                    <div className="flex gap-3 no-print items-center">
                      {rescheduleData.bookingId === booking._id ? (
                        <div className="flex gap-2 items-center w-full sm:w-auto">
                          <select 
                            className="text-sm border rounded p-1 flex-1"
                            onChange={(e) => {
                              if(e.target.value) handleReschedule(booking._id, e.target.value);
                            }}
                          >
                            <option value="">Select new slot...</option>
                            {allSlots.filter(s => {
                              if(!rescheduleData.dateStr || !s.date) return false;
                              const bDate = new Date(rescheduleData.dateStr);
                              const sDate = new Date(s.date);
                              const diffDays = Math.abs(sDate - bDate) / (1000 * 60 * 60 * 24);
                              return diffDays <= 2 && s.bookedCount < s.maxVisitors && s._id !== booking.slot._id;
                            }).map(s => (
                              <option key={s._id} value={s._id}>{new Date(s.date).toLocaleDateString()} - {s.time}</option>
                            ))}
                          </select>
                          <button onClick={() => setRescheduleData({bookingId: null})} className="text-xs text-gray-500 underline">Cancel</button>
                        </div>
                      ) : (
                        <>
                          {booking.status !== 'cancelled' && (
                            <button 
                              className="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center transition"
                              onClick={() => setRescheduleData({ bookingId: booking._id, dateStr: booking.slot?.date })}
                            >
                              Reschedule
                            </button>
                          )}
                          {booking.status === 'confirmed' ? (
                            <button className="text-saffron-600 hover:text-saffron-800 text-sm font-semibold flex items-center transition" onClick={() => handlePrint(booking._id)}>
                              Print Ticket 
                            </button>
                          ) : (
                            <span className="text-sm font-semibold text-gray-500 italic">
                              {booking.status === 'pending' ? 'Awaiting Approval' : booking.status === 'rejected' ? 'Rejected' : 'Cancelled'}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
