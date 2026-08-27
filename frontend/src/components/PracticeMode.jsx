import { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';

const PRESET_TEXTS = [
  {
    id: 1,
    label: 'JavaScript Arrow Function',
    category: 'code',
    text: 'const double = (x) => x * 2;\nconst names = ["Alice", "Bob", "Charlie"];\nconst greeting = (name) => `Hello, ${name}!`;\nconst sum = (a, b) => a + b;',
  },
  {
    id: 2,
    label: 'React Component',
    category: 'code',
    text: 'import { useState, useEffect } from "react";\n\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n\n  useEffect(() => {\n    document.title = `Count: ${count}`;\n  }, [count]);\n\n  return (\n    <button onClick={() => setCount(c => c + 1)}>\n      Clicked {count} times\n    </button>\n  );\n}',
  },
  {
    id: 3,
    label: 'API Fetch Pattern',
    category: 'code',
    text: 'async function fetchData(url) {\n  try {\n    const response = await fetch(url);\n    if (!response.ok) throw new Error("Network error");\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error("Fetch failed:", error.message);\n    return null;\n  }\n}',
  },
  {
    id: 4,
    label: 'CSS Grid Layout',
    category: 'code',
    text: '.container {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 20px;\n  padding: 20px;\n}\n\n.card {\n  background: white;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n}',
  },
  {
    id: 5,
    label: 'TypeScript Interface',
    category: 'code',
    text: 'interface User {\n  id: number;\n  name: string;\n  email: string;\n  role: "admin" | "user" | "guest";\n  createdAt: Date;\n}\n\nfunction greetUser(user: User): string {\n  return `Welcome back, ${user.name}!`;\n}',
  },
  {
    id: 6,
    label: 'Famous Quote - Einstein',
    category: 'quotes',
    text: 'Imagination is more important than knowledge. Knowledge is limited. Imagination encircles the world. The important thing is not to stop questioning. Curiosity has its own reason for existing.',
  },
  {
    id: 7,
    label: 'Famous Quote - Steve Jobs',
    category: 'quotes',
    text: 'Your time is limited, do not waste it living someone else\'s life. Do not be trapped by dogma, which is living with the results of other people\'s thinking. Stay hungry, stay foolish.',
  },
  {
    id: 8,
    label: 'Famous Quote - Maya Angelou',
    category: 'quotes',
    text: 'There is no greater agony than bearing an untold story inside you. I\'ve learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.',
  },
  {
    id: 9,
    label: 'Technology Paragraph',
    category: 'paragraphs',
    text: 'The rapid advancement of artificial intelligence has transformed how we interact with technology. From voice assistants that understand natural language to algorithms that can diagnose diseases, AI is reshaping industries at an unprecedented pace. As these systems become more sophisticated, the line between human and machine capabilities continues to blur, raising important questions about ethics, employment, and the future of human creativity.',
  },
  {
    id: 10,
    label: 'Space Exploration',
    category: 'paragraphs',
    text: 'Space exploration represents humanity\'s eternal quest to understand our place in the universe. From the first moon landing to the Mars rovers, each mission pushes the boundaries of what we thought possible. The discovery of water on distant moons and the search for exoplanets in habitable zones fuel our dreams of becoming a multi-planetary species.',
  },
  {
    id: 11,
    label: 'Keyboard Practice - Common Words',
    category: 'practice',
    text: 'the quick brown fox jumps over the lazy dog and runs through the forest where the tall trees sway in the gentle breeze creating a peaceful atmosphere for all living creatures',
  },
  {
    id: 12,
    label: 'Numbers and Symbols',
    category: 'practice',
    text: '123 456 789 012 345 678 901\nemail@test.com https://example.com\ncost = $19.99 (20% off) = $15.99\nprice: €100, £85, ¥1500',
  },
];

export default function PracticeMode() {
  const { user, isAuthenticated } = useAuth();
  const [customText, setCustomText] = useState('');
  const [activeText, setActiveText] = useState('');
  const [activeLabel, setActiveLabel] = useState('');
  const [input, setInput] = useState('');
  const [charStates, setCharStates] = useState([]);
  const [isActive, setIsActive] = useState(false);
  const [stats, setStats] = useState({ wpm: 0, accuracy: 100, correctChars: 0, totalChars: 0 });
  const [filter, setFilter] = useState('all');
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  // Filter presets
  const filteredPresets = PRESET_TEXTS.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  // Select a preset text
  const selectPreset = (preset) => {
    setActiveText(preset.text);
    setActiveLabel(preset.label);
    setInput('');
    setCharStates(new Array(preset.text.length).fill('pending'));
    setIsActive(false);
    setStartTime(null);
    setElapsedTime(0);
    setStats({ wpm: 0, accuracy: 100, correctChars: 0, totalChars: 0 });
    clearInterval(timerRef.current);
  };

  // Use custom text
  const useCustomText = () => {
    if (customText.trim().length < 10) return;
    setActiveText(customText.trim());
    setActiveLabel('Custom Text');
    setInput('');
    setCharStates(new Array(customText.trim().length).fill('pending'));
    setIsActive(false);
    setStartTime(null);
    setElapsedTime(0);
    setStats({ wpm: 0, accuracy: 100, correctChars: 0, totalChars: 0 });
    clearInterval(timerRef.current);
  };

  // Start typing
  const startTyping = () => {
    setIsActive(true);
    setInput('');
    setStartTime(Date.now());
    setCharStates(new Array(activeText.length).fill('pending'));
    setStats({ wpm: 0, accuracy: 100, correctChars: 0, totalChars: 0 });
    inputRef.current?.focus();
  };

  // Stop typing
  const stopTyping = useCallback(() => {
    clearInterval(timerRef.current);
    setIsActive(false);
    calculateStats();
  }, [input, activeText, startTime]);

  // Timer
  useEffect(() => {
    if (isActive && startTime) {
      timerRef.current = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isActive, startTime]);

  // Calculate stats
  const calculateStats = useCallback(() => {
    const correctCount = charStates.filter((s) => s === 'correct').length;
    const totalTyped = input.length;
    const accuracyCalc = totalTyped > 0 ? Math.round((correctCount / totalTyped) * 100) : 0;

    const elapsed = Math.max(1, Math.floor((Date.now() - startTime) / 1000));
    const wordCount = input.trim().split(/\s+/).filter(Boolean).length;
    const wpmCalc = Math.round((wordCount / elapsed) * 60);

    setStats({
      wpm: wpmCalc,
      accuracy: accuracyCalc,
      correctChars: correctCount,
      totalChars: totalTyped,
    });
  }, [charStates, input, startTime]);

  // Handle input change
  const handleInputChange = (e) => {
    if (!isActive) return;

    const newValue = e.target.value;
    setInput(newValue);

    const newStates = activeText.split('').map((char, i) => {
      if (i < newValue.length) {
        return newValue[i] === char ? 'correct' : 'incorrect';
      }
      return 'pending';
    });
    setCharStates(newStates);

    // Live stats
    const correctCount = newStates.filter((s) => s === 'correct').length;
    const accuracyCalc = newValue.length > 0 ? Math.round((correctCount / newValue.length) * 100) : 100;
    const elapsed = Math.max(1, Math.floor((Date.now() - startTime) / 1000));
    const wordCount = newValue.trim().split(/\s+/).filter(Boolean).length;
    const wpmCalc = Math.round((wordCount / elapsed) * 60);

    setStats((prev) => ({ ...prev, wpm: wpmCalc, accuracy: accuracyCalc, correctChars: correctCount, totalChars: newValue.length }));

    // Auto-complete when all text typed
    if (newValue.length >= activeText.length) {
      stopTyping();
    }
  };

  // Format time
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Reset practice
  const resetPractice = () => {
    setInput('');
    setCharStates(new Array(activeText.length).fill('pending'));
    setIsActive(false);
    setStartTime(null);
    setElapsedTime(0);
    setStats({ wpm: 0, accuracy: 100, correctChars: 0, totalChars: 0 });
    clearInterval(timerRef.current);
  };

  // Check if practice is complete
  const isComplete = !isActive && input.length > 0 && input.length >= activeText.length;

  return (
    <div className="practice-mode">
      <div className="practice-header">
        <h2>🎯 Practice Mode</h2>
        <p className="practice-subtitle">Practice with custom text or choose from presets — no time pressure</p>
      </div>

      {!activeText && (
        <div className="practice-setup">
          {/* Custom Text Input */}
          <div className="custom-text-section">
            <h3>✍️ Enter Your Own Text</h3>
            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Paste or type any text you want to practice with..."
              className="custom-text-input"
              rows={5}
            />
            <button
              onClick={useCustomText}
              className="btn btn-primary"
              disabled={customText.trim().length < 10}
            >
              Practice This Text
            </button>
            {customText.trim().length > 0 && customText.trim().length < 10 && (
              <span className="text-hint">Minimum 10 characters</span>
            )}
          </div>

          <div className="divider">
            <span>or choose a preset</span>
          </div>

          {/* Preset Filters */}
          <div className="preset-filters">
            {['all', 'code', 'quotes', 'paragraphs', 'practice'].map((f) => (
              <button
                key={f}
                className={`filter-btn ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? '📋 All' : f === 'code' ? '💻 Code' : f === 'quotes' ? '💬 Quotes' : f === 'paragraphs' ? '📝 Paragraphs' : '🏋️ Practice'}
              </button>
            ))}
          </div>

          {/* Preset List */}
          <div className="preset-list">
            {filteredPresets.map((preset) => (
              <div
                key={preset.id}
                className="preset-card"
                onClick={() => selectPreset(preset)}
              >
                <div className="preset-info">
                  <span className="preset-category-badge">{preset.category}</span>
                  <h4>{preset.label}</h4>
                  <p className="preset-preview">{preset.text.substring(0, 100)}...</p>
                </div>
                <span className="preset-arrow">→</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Practice */}
      {activeText && (
        <div className="practice-active">
          <div className="practice-info-bar">
            <div className="practice-label">
              <span className="preset-category-badge">{activeLabel}</span>
            </div>
            <div className="practice-stats-inline">
              <span>⏱ {formatTime(elapsedTime)}</span>
              <span>⚡ {stats.wpm} WPM</span>
              <span>🎯 {stats.accuracy}%</span>
              <span>📝 {stats.correctChars}/{activeText.length}</span>
            </div>
          </div>

          {/* Text Display */}
          <div className="text-display practice-text" onClick={() => inputRef.current?.focus()}>
            {activeText.split('').map((char, i) => {
              let className = 'char';
              if (charStates[i] === 'correct') className += ' correct';
              else if (charStates[i] === 'incorrect') className += ' incorrect';
              if (i === input.length && isActive) className += ' cursor';

              return (
                <span key={i} className={className}>
                  {char}
                </span>
              );
            })}
          </div>

          {/* Input */}
          <textarea
            ref={inputRef}
            value={input}
            onChange={handleInputChange}
            disabled={!isActive}
            placeholder={isActive ? 'Start typing...' : 'Press Start to begin practice'}
            className="typing-input"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />

          {/* Controls */}
          <div className="controls">
            {!isActive && !isComplete && (
              <button onClick={startTyping} className="btn btn-primary">
                ▶ Start Practice
              </button>
            )}
            {isActive && (
              <>
                <button onClick={stopTyping} className="btn btn-secondary">
                  ⏹ Stop
                </button>
                <button onClick={resetPractice} className="btn btn-ghost">
                  🔄 Reset
                </button>
              </>
            )}
            {isComplete && (
              <>
                <button onClick={resetPractice} className="btn btn-primary">
                  🔄 Try Again
                </button>
                <button onClick={() => { setActiveText(''); setActiveLabel(''); setInput(''); }} className="btn btn-secondary">
                  📋 Choose Another
                </button>
              </>
            )}
          </div>

          {/* Completion Stats */}
          {isComplete && (
            <div className="practice-results">
              <h3>🎉 Practice Complete!</h3>
              <div className="practice-results-grid">
                <div className="practice-result-item">
                  <span className="result-emoji">⚡</span>
                  <span className="result-num">{stats.wpm}</span>
                  <span className="result-text">WPM</span>
                </div>
                <div className="practice-result-item">
                  <span className="result-emoji">🎯</span>
                  <span className="result-num">{stats.accuracy}%</span>
                  <span className="result-text">Accuracy</span>
                </div>
                <div className="practice-result-item">
                  <span className="result-emoji">⏱️</span>
                  <span className="result-num">{formatTime(elapsedTime)}</span>
                  <span className="result-text">Time</span>
                </div>
                <div className="practice-result-item">
                  <span className="result-emoji">✅</span>
                  <span className="result-num">{stats.correctChars}/{activeText.length}</span>
                  <span className="result-text">Correct</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
