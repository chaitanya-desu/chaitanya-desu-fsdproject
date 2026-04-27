import { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [loginType, setLoginType] = useState('user');

  useEffect(() => {
    if (user) {
      if(user.role === 'admin') navigate('/admin');
      else navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/auth/login', { email, password });
      login(data);
      toast.success('Login successful!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] bg-saffron-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl transition-all hover:shadow-2xl border border-saffron-100">
        
        {/* Portal Toggle */}
        <div className="flex mb-8 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setLoginType('user')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition ${
              loginType === 'user' ? 'bg-white shadow-sm text-saffron-700' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Devotee Portal
          </button>
          <button
            onClick={() => setLoginType('admin')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition ${
              loginType === 'admin' ? 'bg-white shadow-sm text-saffron-700' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Admin Portal
          </button>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">
            {loginType === 'admin' ? 'Admin Sign In' : 'Sign in to Ganesh Temple'}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {loginType === 'admin' ? 'to manage bookings and slots' : 'to book your sacred darshan slot'}
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email address</label>
            <input
              type="email"
              required
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-saffron-500 focus:border-saffron-500 transition shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={loginType === 'admin' ? 'admin@temple.com' : 'devotee@example.com'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              required
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-saffron-500 focus:border-saffron-500 transition shadow-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-saffron-600 hover:bg-saffron-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-saffron-500 transition-colors"
          >
            {loginType === 'admin' ? 'Login as Admin' : 'Sign in'}
          </button>
        </form>

        {loginType === 'user' && (
          <p className="mt-8 text-center text-sm text-gray-600">
            Not registered yet?{' '}
            <Link to="/register" className="font-medium text-saffron-600 hover:text-saffron-500 transition">
              Create an account
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Home;
