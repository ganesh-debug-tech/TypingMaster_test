import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const chartDefaults = {
  color: '#a0a0cc',
  borderColor: '#3a3a6e',
};

const lineChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    intersect: false,
    mode: 'index',
  },
  plugins: {
    legend: {
      display: true,
      labels: { color: chartDefaults.color, usePointStyle: true },
    },
    tooltip: {
      backgroundColor: '#232350',
      titleColor: '#e0e0ff',
      bodyColor: '#a0a0cc',
      borderColor: '#3a3a6e',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { color: 'rgba(58, 58, 110, 0.3)' },
      ticks: { color: chartDefaults.color, maxRotation: 45 },
    },
    y: {
      grid: { color: 'rgba(58, 58, 110, 0.3)' },
      ticks: { color: chartDefaults.color },
    },
  },
};

const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#232350',
      titleColor: '#e0e0ff',
      bodyColor: '#a0a0cc',
      borderColor: '#3a3a6e',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { color: 'rgba(58, 58, 110, 0.3)' },
      ticks: { color: chartDefaults.color },
    },
    y: {
      grid: { color: 'rgba(58, 58, 110, 0.3)' },
      ticks: { color: chartDefaults.color },
    },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'right',
      labels: { color: chartDefaults.color, usePointStyle: true, padding: 16 },
    },
    tooltip: {
      backgroundColor: '#232350',
      titleColor: '#e0e0ff',
      bodyColor: '#a0a0cc',
      borderColor: '#3a3a6e',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
};

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function StatsCharts({ scores }) {
  if (!scores || scores.length === 0) return null;

  // Sort by date ascending
  const sorted = [...scores].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  // 1. WPM Over Time (Line)
  const wpmOverTimeData = {
    labels: sorted.map((s) => formatDate(s.createdAt)),
    datasets: [
      {
        label: 'WPM',
        data: sorted.map((s) => s.wpm),
        borderColor: '#7c4dff',
        backgroundColor: 'rgba(124, 77, 255, 0.15)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#7c4dff',
      },
    ],
  };

  // 2. Accuracy Over Time (Line)
  const accuracyOverTimeData = {
    labels: sorted.map((s) => formatDate(s.createdAt)),
    datasets: [
      {
        label: 'Accuracy %',
        data: sorted.map((s) => s.accuracy),
        borderColor: '#00e676',
        backgroundColor: 'rgba(0, 230, 118, 0.15)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#00e676',
      },
    ],
  };

  // 3. WPM by Category (Bar)
  const categoryMap = {};
  sorted.forEach((s) => {
    if (!categoryMap[s.category]) categoryMap[s.category] = [];
    categoryMap[s.category].push(s.wpm);
  });
  const categoryLabels = Object.keys(categoryMap);
  const categoryAvg = categoryLabels.map(
    (cat) => Math.round(categoryMap[cat].reduce((a, b) => a + b, 0) / categoryMap[cat].length)
  );
  const categoryColors = ['#7c4dff', '#e040fb', '#ff9800', '#00e676'];

  const categoryBarData = {
    labels: categoryLabels.map((l) => l.charAt(0).toUpperCase() + l.slice(1)),
    datasets: [
      {
        label: 'Avg WPM',
        data: categoryAvg,
        backgroundColor: categoryColors.slice(0, categoryLabels.length),
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  // 4. WPM by Difficulty (Bar)
  const difficultyMap = {};
  sorted.forEach((s) => {
    if (!difficultyMap[s.difficulty]) difficultyMap[s.difficulty] = [];
    difficultyMap[s.difficulty].push(s.wpm);
  });
  const difficultyLabels = Object.keys(difficultyMap);
  const difficultyAvg = difficultyLabels.map(
    (d) => Math.round(difficultyMap[d].reduce((a, b) => a + b, 0) / difficultyMap[d].length)
  );
  const difficultyColors = ['#00e676', '#ffab00', '#ff1744'];

  const difficultyBarData = {
    labels: difficultyLabels.map((l) => l.charAt(0).toUpperCase() + l.slice(1)),
    datasets: [
      {
        label: 'Avg WPM',
        data: difficultyAvg,
        backgroundColor: difficultyColors.slice(0, difficultyLabels.length),
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  // 5. Tests per Day (Bar - last 14 days)
  const last14Days = [];
  const now = new Date();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    last14Days.push(d.toISOString().split('T')[0]);
  }

  const testsPerDayMap = {};
  last14Days.forEach((d) => (testsPerDayMap[d] = 0));
  sorted.forEach((s) => {
    const day = s.createdAt.split('T')[0];
    if (testsPerDayMap[day] !== undefined) testsPerDayMap[day]++;
  });

  const testsPerDayData = {
    labels: last14Days.map((d) => {
      const date = new Date(d);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }),
    datasets: [
      {
        label: 'Tests',
        data: last14Days.map((d) => testsPerDayMap[d]),
        backgroundColor: 'rgba(124, 77, 255, 0.6)',
        hoverBackgroundColor: '#7c4dff',
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  // 6. Category Distribution (Doughnut)
  const categoryCount = {};
  sorted.forEach((s) => {
    categoryCount[s.category] = (categoryCount[s.category] || 0) + 1;
  });

  const doughnutData = {
    labels: Object.keys(categoryCount).map((l) => l.charAt(0).toUpperCase() + l.slice(1)),
    datasets: [
      {
        data: Object.values(categoryCount),
        backgroundColor: ['#7c4dff', '#e040fb', '#ff9800', '#00e676'],
        borderColor: '#1a1a3e',
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  // Calculate trend
  const half = Math.floor(sorted.length / 2);
  const firstHalf = sorted.slice(0, half);
  const secondHalf = sorted.slice(half);
  const avgFirst = firstHalf.length > 0
    ? Math.round(firstHalf.reduce((a, s) => a + s.wpm, 0) / firstHalf.length)
    : 0;
  const avgSecond = secondHalf.length > 0
    ? Math.round(secondHalf.reduce((a, s) => a + s.wpm, 0) / secondHalf.length)
    : 0;
  const trend = avgSecond - avgFirst;

  return (
    <div className="stats-charts">
      {/* Trend Summary */}
      <div className="trend-summary">
        <div className="trend-card">
          <span className="trend-label">Progress Trend</span>
          <span className={`trend-value ${trend >= 0 ? 'positive' : 'negative'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)} WPM
          </span>
          <span className="trend-sublabel">
            {trend >= 0 ? 'Improving!' : 'Keep practicing!'}
          </span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* WPM Over Time */}
        <div className="chart-card wide">
          <h4>📈 WPM Over Time</h4>
          <div className="chart-container">
            <Line data={wpmOverTimeData} options={lineChartOptions} />
          </div>
        </div>

        {/* Accuracy Over Time */}
        <div className="chart-card wide">
          <h4>🎯 Accuracy Over Time</h4>
          <div className="chart-container">
            <Line data={accuracyOverTimeData} options={lineChartOptions} />
          </div>
        </div>

        {/* WPM by Category */}
        <div className="chart-card">
          <h4>📊 Avg WPM by Category</h4>
          <div className="chart-container">
            <Bar data={categoryBarData} options={barChartOptions} />
          </div>
        </div>

        {/* WPM by Difficulty */}
        <div className="chart-card">
          <h4>🔥 Avg WPM by Difficulty</h4>
          <div className="chart-container">
            <Bar data={difficultyBarData} options={barChartOptions} />
          </div>
        </div>

        {/* Tests Per Day */}
        <div className="chart-card wide">
          <h4>📅 Tests Per Day (Last 14 Days)</h4>
          <div className="chart-container">
            <Bar data={testsPerDayData} options={barChartOptions} />
          </div>
        </div>

        {/* Category Distribution */}
        <div className="chart-card">
          <h4>🍩 Category Distribution</h4>
          <div className="chart-container doughnut-container">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
