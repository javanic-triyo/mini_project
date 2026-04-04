import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import EventDetail from './pages/eventDetail';
import LoginPage from './pages/login';
import Header from './Components/Header';
import RegisterPage from './pages/registerPage';

import { AuthRoute, GuestRoute } from './routes/protectedRoute';

import './App.css';

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<EventDetail />} />
        <Route path="/event" element={<EventDetail />} />

        {/* Login Page - Only for guests (not logged in) */}
        <Route
        path="/register"
          element={
            <RegisterPage /> 
          }
        />
        <Route
          path="/login"
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;