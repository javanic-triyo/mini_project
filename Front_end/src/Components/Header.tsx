import { useAuthStore } from '../routes/AuthRoute';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const { isLoggedIn, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo - Clickable to Home */}
        <div 
          className="text-3xl font-bold text-blue-600 cursor-pointer"
          onClick={() => navigate('/')}
        >
          Ticket2U
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-8">
          <a 
            href="/" 
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Home
          </a>
          <a 
            href="/about" 
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            About
          </a>

          {isLoggedIn ? (
            // When user is logged in
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-medium text-sm text-gray-800">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="text-sm px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                Logout
              </button>
            </div>
          ) : (
            // When user is NOT logged in
            <button
              onClick={() => navigate('/login')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition"
            >
              Login
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}