import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getMyScores, getMyBestScores } from '../services/api';
import StatsCharts from '../components/StatsCharts';

export default function Profile() {
  const { user, logout } = useAuth();
  const [scores, setScores] = useState([]);
  const [bestScores, setBestScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadUserScores();
  }, []);

  const loadUserScores = async () => {
    try {
      const [scoresRes, bestRes] = await Promise.all([
        getMyScores(),
        getMyBestScores(5),
      ]);
      setScores(scoresRes);
      setBestScores(bestRes);
    } catch (err) {
      console.error('Failed to load scores:', err);
    }
    setLoading(false);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getAvgWpm = () => {
    if (scores.length === 0) return 0;
    const sum = scores.reduce((acc, s) => acc + s.wpm, 0);
    return Math.round(sum / scores.length);
  };

  const getAvgAccuracy = () => {
    if (scores.length === 0) return 0;
    const sum = scores.reduce((acc, s) => acc + s.accuracy, 0);
    return Math.round(sum / scores.length);
  };

  const getBestWpm = () => {
    if (scores.length === 0) return 0;
    return Math.max(...scores.map((s) => s.wpm));
  };

  const getBestAccuracy = () => {
    if (scores.length === 0) return 0;
    const highAccScores = scores.filter((s) => s.accuracy === 100);
    return highAccScores.length;
  };

  const getRecentTrend = () => {
    if (scores.length < 2) return { direction: 'neutral', value: 0 };
    const sorted = [...scores].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    const recent = sorted.slice(-5);
    const older = sorted.slice(0, Math.max(1, sorted.length - 5));
    const recentAvg = Math.round(recent.reduce((a, s) => a + s.wpm, 0) / recent.length);
    const olderAvg = Math.round(older.reduce((a, s) => a + s.wpm, 0) / older.length);
    const diff = recentAvg - olderAvg;
    return {
      direction: diff > 0 ? 'up' : diff < 0 ? 'down' : 'neutral',
      value: Math.abs(diff),
    };
  };

  const trend = getRecentTrend();

  return (
    <div className="profile-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.username?.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h2>{user?.username}</h2>
          <p>{user?.email}</p>
        </div>
        <button onClick={logout} className="btn btn-secondary logout-btn">
          Sign Out
        </button>
      </div>

      {/* Stats Overview */}
      <div className="profile-stats">
        <div className="profile-stat-card">
          <div className="stat-value">{scores.length}</div>
          <div className="stat-label">Tests Taken</div>
        </div>
        <div className="profile-stat-card">
          <div className="stat-value highlight">{getAvgWpm()}</div>
          <div className="stat-label">Avg WPM</div>
        </div>
        <div className="profile-stat-card">
          <div className="stat-value">{getAvgAccuracy()}%</div>
          <div className="stat-label">Avg Accuracy</div>
        </div>
        <div className="profile-stat-card">
          <div className="stat-value" style={{ color: '#00e676' }}>{getBestWpm()}</div>
          <div className="stat-label">Best WPM</div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="profile-tabs">
        <button
          className={`profile-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button
          className={`profile-tab ${activeTab === 'charts' ? 'active' : ''}`}
          onClick={() => setActiveTab('charts')}
        >
          📈 Charts
        </button>
        <button
          className={`profile-tab ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          📋 History
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="profile-content">
          {/* Personal Best */}
          {bestScores.length > 0 && (
            <div className="profile-section">
              <h3>🏆 Personal Best</h3>
              <div className="best-scores-list">
                {bestScores.map((score, i) => (
                  <div key={score.id} className="best-score-item">
                    <span className="rank">#{i + 1}</span>
                    <span className="wpm">{score.wpm} WPM</span>
                    <span className="accuracy">{score.accuracy}%</span>
                    <span className="category-badge">{score.category}</span>
                    <span className="difficulty">{score.difficulty}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Stats */}
          <div className="profile-section">
            <h3>📋 Quick Stats</h3>
            <div className="quick-stats-grid">
              <div className="quick-stat">
                <span className="quick-stat-label">Perfect Tests (100% accuracy)</span>
                <span className="quick-stat-value">{getBestAccuracy()}</span>
              </div>
              <div className="quick-stat">
                <span className="quick-stat-label">Recent Trend</span>
                <span className={`quick-stat-value trend-${trend.direction}`}>
                  {trend.direction === 'up' && '↑'}
                  {trend.direction === 'down' && '↓'}
                  {trend.direction === 'neutral' && '→'}
                  {' '}{trend.value} WPM
                </span>
              </div>
              <div className="quick-stat">
                <span className="quick-stat-label">Total Characters Typed</span>
                <span className="quick-stat-value">
                  {scores.reduce((a, s) => a + s.totalCharacters, 0).toLocaleString()}
                </span>
              </div>
              <div className="quick-stat">
                <span className="quick-stat-label">Total Time Practiced</span>
                <span className="quick-stat-value">
                  {Math.round(scores.reduce((a, s) => a + s.timeSeconds, 0) / 60)} min
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charts Tab */}
      {activeTab === 'charts' && (
        <div className="profile-content">
          {scores.length > 0 ? (
            <StatsCharts scores={scores} />
          ) : (
            <div className="empty-state">
              <p>Complete some typing tests to see your stats charts! 📊</p>
            </div>
          )}
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div className="profile-content">
          {scores.length > 0 ? (
            <div className="profile-section">
              <h3>📋 All Tests ({scores.length})</h3>
              <div className="recent-scores-list">
                {scores.map((score) => (
                  <div key={score.id} className="recent-score-item">
                    <div className="score-main">
                      <span className="wpm">{score.wpm} WPM</span>
                      <span className="accuracy">{score.accuracy}%</span>
                    </div>
                    <div className="score-meta">
                      <span className="category-badge">{score.category}</span>
                      <span className="difficulty">{score.difficulty}</span>
                      <span className="time">{score.timeSeconds}s</span>
                      <span className="chars">{score.correctCharacters}/{score.totalCharacters} chars</span>
                      <span className="date">{formatDate(score.createdAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <p>No tests taken yet. Start typing to build your stats! 🎯</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
