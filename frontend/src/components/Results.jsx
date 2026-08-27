export default function Results({ results }) {
  if (!results) return null;

  const getRating = () => {
    if (results.wpm >= 80 && results.accuracy >= 95) return { text: 'Incredible!', emoji: '🏆', color: '#ffd700' };
    if (results.wpm >= 60 && results.accuracy >= 90) return { text: 'Excellent!', emoji: '⭐', color: '#4caf50' };
    if (results.wpm >= 40 && results.accuracy >= 85) return { text: 'Great Job!', emoji: '👍', color: '#2196f3' };
    if (results.wpm >= 30 && results.accuracy >= 80) return { text: 'Good!', emoji: '✋', color: '#ff9800' };
    return { text: 'Keep Practicing!', emoji: '💪', color: '#9e9e9e' };
  };

  const rating = getRating();

  return (
    <div className="results">
      <div className="results-header">
        <span className="results-emoji">{rating.emoji}</span>
        <h2 style={{ color: rating.color }}>{rating.text}</h2>
      </div>

      <div className="results-grid">
        <div className="result-card wpm-card">
          <div className="result-icon">⚡</div>
          <div className="result-value">{results.wpm}</div>
          <div className="result-label">Words Per Minute</div>
        </div>

        <div className="result-card accuracy-card">
          <div className="result-icon">🎯</div>
          <div className="result-value">{results.accuracy}%</div>
          <div className="result-label">Accuracy</div>
        </div>

        <div className="result-card time-card">
          <div className="result-icon">⏱️</div>
          <div className="result-value">{results.timeSeconds}s</div>
          <div className="result-label">Duration</div>
        </div>

        <div className="result-card chars-card">
          <div className="result-icon">📝</div>
          <div className="result-value">{results.correctCharacters}/{results.totalCharacters}</div>
          <div className="result-label">Characters</div>
        </div>
      </div>

      <div className="result-details">
        <span className="detail-badge">{results.category}</span>
        <span className="detail-badge">{results.difficulty}</span>
      </div>
    </div>
  );
}
