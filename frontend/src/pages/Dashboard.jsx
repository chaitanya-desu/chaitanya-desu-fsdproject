import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-saffron-50 px-8 py-12 text-center sm:text-left sm:flex sm:items-center sm:justify-between border-b border-saffron-100">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome Back, {user?.name}! 🙏</h1>
            <p className="text-lg text-gray-600 max-w-2xl">Manage your Ganesh Temple visits, book new darshan slots, and experience the divine blessings.</p>
          </div>
          <div className="mt-6 sm:mt-0">
            <Link to="/book-slot" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-saffron-600 hover:bg-saffron-700 transition">
              Book New Darshan
              <ArrowRight className="ml-2 -mr-1" size={20} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 p-8 gap-8">
          <div className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-saffron-100 rounded-full flex items-center justify-center mb-4">
              <Calendar className="text-saffron-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Book a Slot</h3>
            <p className="text-gray-600 mb-4">Check available dates and times for peaceful darshan without the hassle of long queues.</p>
            <Link to="/book-slot" className="text-saffron-600 font-medium hover:text-saffron-700 flex items-center">
              View availability <ArrowRight className="ml-1" size={16} />
            </Link>
          </div>

          <div className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Clock className="text-blue-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">My Bookings</h3>
            <p className="text-gray-600 mb-4">View your upcoming and past bookings, check status, and get your darshan passes.</p>
            <Link to="/my-bookings" className="text-blue-600 font-medium hover:text-blue-700 flex items-center">
              View bookings <ArrowRight className="ml-1" size={16} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 p-8 pt-0 gap-8">
          <div className="bg-gray-50 border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b pb-2">Devotee Profile</h3>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-gray-500 block">Name</span>
                <span className="font-medium text-gray-900">{user?.name}</span>
              </div>
              <div>
                <span className="text-sm text-gray-500 block">Email / Contact</span>
                <span className="font-medium text-gray-900">{user?.email}</span>
              </div>
              <div>
                <span className="text-sm text-gray-500 block">Role</span>
                <span className="font-medium text-gray-900 capitalize">{user?.role}</span>
              </div>
            </div>
          </div>

          <div className="bg-saffron-50 border border-saffron-100 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-saffron-900 mb-4 border-b border-saffron-200 pb-2">Temple Administration Contact</h3>
            <p className="text-sm text-gray-700 mb-4">For any urgent queries or special arrangements, please reach out to the temple office.</p>
            <div className="space-y-2">
              <div className="flex items-center text-gray-800">
                <span className="font-medium w-16">Phone:</span>
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center text-gray-800">
                <span className="font-medium w-16">Email:</span>
                <span>admin@sacredtemple.org</span>
              </div>
              <div className="flex items-center text-gray-800">
                <span className="font-medium w-16">Hours:</span>
                <span>6:00 AM - 9:00 PM (Everyday)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
