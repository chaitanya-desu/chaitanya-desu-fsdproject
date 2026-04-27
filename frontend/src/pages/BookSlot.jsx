import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Calendar as CalendarIcon, Users, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BookSlot = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [filterDate, setFilterDate] = useState('');
  const [ticketType, setTicketType] = useState('Free Darshan');
  
  // Payment States
  const [checkoutSlot, setCheckoutSlot] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const getPrice = (type) => {
    if (type === 'Special Darshan') return 100;
    if (type === 'VIP Darshan') return 500;
    return 0;
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    try {
      const { data } = await axios.get('/slots');
      setSlots(data);
    } catch (error) {
      toast.error('Failed to load slots');
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (slotId) => {
    const price = getPrice(ticketType);
    if (price > 0) {
      // Open Payment Modal
      setCheckoutSlot(slotId);
    } else {
      // Direct booking for Free Darshan
      if(window.confirm('Confirm your Free Darshan slot?')) {
        await confirmBooking(slotId, ticketType, price);
      }
    }
  };

  const confirmBooking = async (slotId, type, price) => {
    try {
      await axios.post('/bookings', { slotId, ticketType: type, price });
      toast.success('Slot requested! Awaiting admin approval.');
      fetchSlots(); // Refresh capacity
      navigate('/my-bookings');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book slot');
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-500">Loading slots...</div>;

  let validSlots = slots.filter(s => new Date(s.date) >= new Date().setHours(0,0,0,0));
  
  if (filterDate) {
    validSlots = validSlots.filter(s => new Date(s.date).toISOString().split('T')[0] === filterDate);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Available Darshan Slots</h1>
          <p className="mt-2 text-gray-600">Select a convenient date and time for your visit</p>
        </div>
        <div className="mt-4 md:mt-0 flex flex-col sm:flex-row gap-4">
           {/* Ticket Type Selector */}
           <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200">
             <label className="text-sm font-medium text-gray-700 mr-3">Ticket:</label>
             <select 
               value={ticketType}
               onChange={(e) => setTicketType(e.target.value)}
               className="px-3 py-2 border border-gray-300 rounded-md focus:ring-saffron-500 focus:border-saffron-500 text-sm"
             >
               <option value="Free Darshan">Free Darshan (₹0)</option>
               <option value="Special Darshan">Special Darshan (₹100)</option>
               <option value="VIP Darshan">VIP Darshan (₹500)</option>
             </select>
           </div>
           
           {/* Date Filter */}
           <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200">
             <label className="text-sm font-medium text-gray-700 mr-3">Date:</label>
             <input 
               type="date" 
               value={filterDate}
               onChange={(e) => setFilterDate(e.target.value)}
               className="px-3 py-2 border border-gray-300 rounded-md focus:ring-saffron-500 focus:border-saffron-500 text-sm"
             />
             {filterDate && (
               <button onClick={() => setFilterDate('')} className="ml-2 text-sm text-red-500 hover:text-red-700">Clear</button>
             )}
           </div>
        </div>
      </div>

      {validSlots.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-8 text-center border">
          <p className="text-gray-500 text-lg">No slots available right now. Please check back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {validSlots.map((slot) => {
            const isFull = slot.bookedCount >= slot.maxVisitors;
            const formattedDate = new Date(slot.date).toLocaleDateString('en-US', {
              weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
            });

            return (
              <div key={slot._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
                <div className={`p-6 border-b ${isFull ? 'bg-red-50' : 'bg-saffron-50'}`}>
                  <div className="flex items-center text-gray-900 mb-2">
                    <CalendarIcon size={20} className="mr-2 text-saffron-600" />
                    <span className="font-semibold text-lg">{formattedDate}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Clock size={18} className="mr-2 text-gray-500" />
                    <span>{slot.time}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center text-gray-600 text-sm">
                      <Users size={16} className="mr-1" />
                      <span>Capacity</span>
                    </div>
                    <span className={`font-medium ${isFull ? 'text-red-600' : 'text-green-600'}`}>
                      {slot.bookedCount} / {slot.maxVisitors} Filled
                    </span>
                  </div>

                  <button
                    onClick={() => handleBook(slot._id)}
                    disabled={isFull}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition ${
                      isFull 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-saffron-600 hover:bg-saffron-700 text-white shadow-sm'
                    }`}
                  >
                    {isFull ? 'Fully Booked' : 'Book Now'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Dummy Payment Modal */}
      {checkoutSlot && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 overflow-hidden relative">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Checkout</h2>
            <p className="text-gray-600 mb-6 flex justify-between border-b pb-4">
              <span>{ticketType}</span>
              <span className="font-semibold text-lg text-saffron-600">₹{getPrice(ticketType)}</span>
            </p>

            <form onSubmit={(e) => {
               e.preventDefault();
               setIsProcessing(true);
               setTimeout(async () => {
                 await confirmBooking(checkoutSlot, ticketType, getPrice(ticketType));
                 setIsProcessing(false);
                 setCheckoutSlot(null);
               }, 1500); // Simulate 1.5s gateway delay
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Card Number</label>
                  <input type="text" placeholder="1234 5678 9101 1121" required
                         className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-saffron-500 focus:border-saffron-500 transition font-mono" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                    <input type="text" placeholder="MM/YY" required
                           className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-saffron-500 focus:border-saffron-500 transition font-mono" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">CVV</label>
                    <input type="password" placeholder="•••" required maxLength="4"
                           className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-saffron-500 focus:border-saffron-500 transition font-mono tracking-widest" />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex space-x-3">
                <button type="button" onClick={() => !isProcessing && setCheckoutSlot(null)}
                        className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition">
                  Cancel
                </button>
                <button type="submit" disabled={isProcessing}
                        className={`flex-1 text-white py-3 rounded-xl font-medium transition ${isProcessing ? 'bg-saffron-400 cursor-wait' : 'bg-saffron-600 hover:bg-saffron-700 shadow-md hover:shadow-lg'}`}>
                  {isProcessing ? 'Processing...' : `Pay ₹${getPrice(ticketType)}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookSlot;
