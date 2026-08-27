import { useState, useEffect, useRef, useCallback } from 'react';
import { getRandomText, saveResult } from '../services/api';
import { useAuth } from '../context/AuthContext';

const TEST_DURATIONS = [15, 30, 60, 120];
const CATEGORIES = ['quotes', 'code', 'paragraphs'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];

export default function TypingTest({ onTestComplete }) {
  const { user, isAuthenticated } = useAuth();
  const [text, setText] = useState('');
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);
  const [testDuration, setTestDuration] = useState(30);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [category, setCategory] = useState('quotes');
  const [difficulty, setDifficulty] = useState('medium');
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [correctChars, setCorrectChars] = useState(0);
  const [totalCharsTyped, setTotalCharsTyped] = useState(0);
  const [playerName, setPlayerName] = useState('');
  const [loading, setLoading] = useState(false);
  const [charStates, setCharStates] = useState([]);
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  // Auto-fill player name when user is authenticated
  useEffect(() => {
    if (isAuthenticated && user?.username) {
      setPlayerName(user.username);
    }
  }, [isAuthenticated, user]);

  const loadNewText = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getRandomText(category, difficulty);
      setText(data.content);
      setCharStates(new Array(data.content.length).fill('pending'));
    } catch (err) {
      // Fallback text if API is down
      const fallback = {
        quotes: 'The only way to do great work is to love what you do.',
        code: 'const hello = () => console.log("Hello World");',
        paragraphs: 'Technology is best when it brings people together. Computers and smartphones help us stay connected across the globe.'
      };
      setText(fallback[category] || fallback.quotes);
      setCharStates(new Array(fallback[category].length).fill('pending'));
    }
    setLoading(false);
  }, [category, difficulty]);

  useEffect(() => {
    loadNewText();
  }, [loadNewText]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            finishTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const startTest = () => {
    setIsRunning(true);
    setIsFinished(false);
    setInput('');
    setTimeLeft(testDuration);
    setWpm(0);
    setAccuracy(100);
    setCorrectChars(0);
    setTotalCharsTyped(0);
    setCharStates(new Array(text.length).fill('pending'));
    inputRef.current?.focus();
  };

  const finishTest = useCallback(async () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setIsFinished(true);

    const elapsedSeconds = testDuration;
    const correctCount = charStates.filter((s) => s === 'correct').length;
    const totalTyped = input.length;
    const wordCount = input.trim().split(/\s+/).filter(Boolean).length;
    const calculatedWpm = Math.round((wordCount / elapsedSeconds) * 60);
    const calculatedAccuracy = totalTyped > 0 ? Math.round((correctCount / totalTyped) * 100) : 0;

    setWpm(calculatedWpm);
    setAccuracy(calculatedAccuracy);
    setCorrectChars(correctCount);
    setTotalCharsTyped(totalTyped);

    // Use authenticated username or manual entry
    const name = isAuthenticated ? user.username : playerName.trim();
    if (name) {
      try {
        await saveResult({
          playerName: name,
          wpm: calculatedWpm,
          accuracy: calculatedAccuracy,
          timeSeconds: elapsedSeconds,
          category,
          difficulty,
          totalCharacters: totalTyped,
          correctCharacters: correctCount,
        });
      } catch (err) {
        console.error('Failed to save result:', err);
      }
    }

    onTestComplete?.({
      wpm: calculatedWpm,
      accuracy: calculatedAccuracy,
      timeSeconds: elapsedSeconds,
      category,
      difficulty,
      totalCharacters: totalTyped,
      correctCharacters: correctCount,
    });
  }, [input, charStates, testDuration, playerName, category, difficulty, text, onTestComplete, isAuthenticated, user]);

  const handleInputChange = (e) => {
    if (!isRunning) return;

    const newValue = e.target.value;
    setInput(newValue);

    // Update character states
    const newStates = text.split('').map((char, i) => {
      if (i < newValue.length) {
        return newValue[i] === char ? 'correct' : 'incorrect';
      }
      return 'pending';
    });
    setCharStates(newStates);

    // Calculate live stats
    const correctCount = newStates.filter((s) => s === 'correct').length;
    const accuracyCalc = newValue.length > 0 ? Math.round((correctCount / newValue.length) * 100) : 100;
    setAccuracy(accuracyCalc);

    const elapsed = testDuration - timeLeft;
    if (elapsed > 0) {
      const wordCount = newValue.trim().split(/\s+/).filter(Boolean).length;
      const wpmCalc = Math.round((wordCount / elapsed) * 60);
      setWpm(wpmCalc);
    }

    // Auto-finish if all text typed
    if (newValue.length >= text.length) {
      finishTest();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      startTest();
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="typing-test">
      {/* Configuration */}
      <div className="config-panel">
        <div className="config-row">
          {!isAuthenticated && (
            <label>
              Player Name:
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter your name"
                disabled={isRunning}
                className="player-input"
              />
            </label>
          )}

          {isAuthenticated && (
            <div className="logged-in-badge">
              Playing as <strong>{user?.username}</strong>
            </div>
          )}

          <label>
            Category:
            <select value={category} onChange={(e) => setCategory(e.target.value)} disabled={isRunning}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </label>

          <label>
            Difficulty:
            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} disabled={isRunning}>
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>
              ))}
            </select>
          </label>

          <label>
            Duration:
            <select value={testDuration} onChange={(e) => setTestDuration(Number(e.target.value))} disabled={isRunning}>
              {TEST_DURATIONS.map((d) => (
                <option key={d} value={d}>{d}s</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat">
          <span className="stat-label">Time</span>
          <span className={`stat-value ${timeLeft <= 5 && isRunning ? 'warning' : ''}`}>
            {formatTime(timeLeft)}
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">WPM</span>
          <span className="stat-value highlight">{wpm}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Accuracy</span>
          <span className="stat-value">{accuracy}%</span>
        </div>
      </div>

      {/* Text Display */}
      <div className="text-display" onClick={() => inputRef.current?.focus()}>
        {loading ? (
          <div className="loading">Loading text...</div>
        ) : (
          text.split('').map((char, i) => {
            let className = 'char';
            if (charStates[i] === 'correct') className += ' correct';
            else if (charStates[i] === 'incorrect') className += ' incorrect';
            if (i === input.length && isRunning) className += ' cursor';

            return (
              <span key={i} className={className}>
                {char}
              </span>
            );
          })
        )}
      </div>

      {/* Input */}
      <textarea
        ref={inputRef}
        value={input}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        disabled={!isRunning}
        placeholder={isRunning ? 'Start typing...' : 'Press "Start Test" or Tab to begin'}
        className="typing-input"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
      />

      {/* Controls */}
      <div className="controls">
        {!isRunning && !isFinished && (
          <button onClick={startTest} className="btn btn-primary">
            Start Test
          </button>
        )}
        {isRunning && (
          <button onClick={finishTest} className="btn btn-secondary">
            Stop Test
          </button>
        )}
        {isFinished && (
          <button onClick={loadNewText} className="btn btn-primary">
            New Text
          </button>
        )}
      </div>
    </div>
  );
}
