import { useState, useEffect } from 'react';
import { getLeaderboard, getLeaderboardByCategory, getLeaderboardByDifficulty } from '../services/api';

const CATEGORIES = ['all', 'quotes', 'code', 'paragraphs'];
const DIFFICULTIES = ['all', 'easy', 'medium', 'hard'];

export default function Leaderboard() {
  const [scores, setScores] = useState([]);
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadLeaderboard();
  }, [category, difficulty]);

  const loadLeaderboard = async () => {
    setLoading(true);
    setError(null);
    try {
      let data;
      if (category !== 'all') {
        data = await getLeaderboardByCategory(category, 15);
      } else if (difficulty !== 'all') {
        data = await getLeaderboardByDifficulty(difficulty, 15);
      } else {
        data = await getLeaderboard(15);
      }
      setScores(data);
    } catch (err) {
      setError('Failed to load leaderboard. Make sure the backend is running.');
      setScores([]);
    }
    setLoading(false);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getRankIcon = (index) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `#${index + 1}`;
  };

  return (
    <div className="leaderboard">
      <div className="leaderboard-header">
        <h2>🏆 Leaderboard</h2>
      </div>

      <div className="leaderboard-filters">
        <label>
          Category:
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
        </label>

        <label>
          Difficulty:
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>
            ))}
          </select>
        </label>
      </div>

      {loading && <div className="loading">Loading scores...</div>}

      {error && <div className="error-message">{error}</div>}

      {!loading && !error && scores.length === 0 && (
        <div className="empty-state">
          No scores yet. Be the first to set a record! 🎯
        </div>
      )}

      {!loading && !error && scores.length > 0 && (
        <div className="leaderboard-table">
          <div className="table-header">
            <span className="col-rank">Rank</span>
            <span className="col-name">Player</span>
            <span className="col-wpm">WPM</span>
            <span className="col-accuracy">Accuracy</span>
            <span className="col-category">Category</span>
            <span className="col-date">Date</span>
          </div>

          {scores.map((score, index) => (
            <div
              key={score.id}
              className={`table-row ${index < 3 ? 'top-three' : ''}`}
            >
              <span className="col-rank">{getRankIcon(index)}</span>
              <span className="col-name">{score.playerName}</span>
              <span className="col-wpm highlight">{score.wpm}</span>
              <span className="col-accuracy">{score.accuracy}%</span>
              <span className="col-category">
                <span className="category-badge">{score.category}</span>
              </span>
              <span className="col-date">{formatDate(score.createdAt)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
