import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      logout();
      navigate('/');
    }
  };

  return (
    <nav className="bg-saffron-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate(user ? '/dashboard' : '/')}>
             <img src="/logo.png" alt="Ganesh Temple" className="h-10 w-10 object-contain rounded-full bg-white p-1" />
             <span className="font-bold text-2xl tracking-wide">Ganesh Temple</span>
          </div>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-saffron-100 hidden sm:inline-block">Welcome, {user.name}</span>
                {user.role === 'admin' ? (
                  <Link to="/admin" className="hover:bg-saffron-700 px-3 py-2 rounded-md transition font-medium">Admin Panel</Link>
                ) : (
                  <>
                    <Link to="/dashboard" className="hover:bg-saffron-700 px-3 py-2 rounded-md transition font-medium">Dashboard</Link>
                    <Link to="/book-slot" className="hover:bg-saffron-700 px-3 py-2 rounded-md transition font-medium">Book Slot</Link>
                    <Link to="/my-bookings" className="hover:bg-saffron-700 px-3 py-2 rounded-md transition font-medium">My Bookings</Link>
                  </>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-saffron-700 hover:bg-saffron-800 px-4 py-2 rounded-md transition flex items-center space-x-2 shadow"
                >
                  <LogOut size={18} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/" className="hover:text-saffron-100 transition font-medium">Login</Link>
                <Link to="/register" className="bg-white text-saffron-600 hover:bg-gray-100 px-4 py-2 rounded-md transition font-medium shadow">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
