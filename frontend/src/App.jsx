import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import TypingTest from './components/TypingTest';
import Results from './components/Results';
import Leaderboard from './components/Leaderboard';
import PracticeMode from './components/PracticeMode';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import { useState } from 'react';
import './App.css';

function AppContent() {
  const [lastResults, setLastResults] = useState(null);
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleTestComplete = (results) => {
    setLastResults(results);
  };

  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="app-logo">
          <h1>⌨️ Typing Test Master</h1>
        </Link>
        <p className="subtitle">Test your typing speed and accuracy</p>
      </header>

      <nav className="app-nav">
        <Link
          to="/"
          className={`nav-btn ${location.pathname === '/' ? 'active' : ''}`}
        >
          🎯 Type Test
        </Link>
        <Link
          to="/practice"
          className={`nav-btn ${location.pathname === '/practice' ? 'active' : ''}`}
        >
          📝 Practice
        </Link>
        <Link
          to="/leaderboard"
          className={`nav-btn ${location.pathname === '/leaderboard' ? 'active' : ''}`}
        >
          🏆 Leaderboard
        </Link>
        {isAuthenticated ? (
          <Link
            to="/profile"
            className={`nav-btn ${location.pathname === '/profile' ? 'active' : ''}`}
          >
            👤 {user?.username}
          </Link>
        ) : (
          <>
            <Link
              to="/login"
              className={`nav-btn ${location.pathname === '/login' ? 'active' : ''}`}
            >
              🔑 Sign In
            </Link>
            <Link
              to="/signup"
              className={`nav-btn ${location.pathname === '/signup' ? 'active' : ''}`}
            >
              ✨ Sign Up
            </Link>
          </>
        )}
      </nav>

      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <div className="test-section">
                <TypingTest onTestComplete={handleTestComplete} />
                {lastResults && <Results results={lastResults} />}
              </div>
            }
          />
          <Route path="/practice" element={<PracticeMode />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>Typing Test Master © 2026 | Made with ⌨️ and ❤️</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
