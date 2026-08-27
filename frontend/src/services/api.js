import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Don't redirect here to avoid infinite loops
    }
    return Promise.reject(error);
  }
);

// Text API
export const getRandomText = async (category = 'quotes', difficulty = null) => {
  const params = { category };
  if (difficulty) params.difficulty = difficulty;
  const response = await api.get('/texts/random', { params });
  return response.data;
};

export const getTextsByCategory = async (category) => {
  const response = await api.get(`/texts/category/${category}`);
  return response.data;
};

// Results API
export const saveResult = async (result) => {
  const response = await api.post('/results', result);
  return response.data;
};

export const getLeaderboard = async (limit = 10) => {
  const response = await api.get('/results/leaderboard', { params: { limit } });
  return response.data;
};

export const getLeaderboardByCategory = async (category, limit = 10) => {
  const response = await api.get(`/results/leaderboard/category/${category}`, { params: { limit } });
  return response.data;
};

export const getLeaderboardByDifficulty = async (difficulty, limit = 10) => {
  const response = await api.get(`/results/leaderboard/difficulty/${difficulty}`, { params: { limit } });
  return response.data;
};

export const getPlayerScores = async (playerName) => {
  const response = await api.get(`/results/player/${playerName}`);
  return response.data;
};

export const getPlayerBestScores = async (playerName, limit = 10) => {
  const response = await api.get(`/results/player/${playerName}/best`, { params: { limit } });
  return response.data;
};

// User scores API (requires auth)
export const getMyScores = async () => {
  const response = await api.get('/results/my/scores');
  return response.data;
};

export const getMyBestScores = async (limit = 10) => {
  const response = await api.get('/results/my/best', { params: { limit } });
  return response.data;
};

export default api;
