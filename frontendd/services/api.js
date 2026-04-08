import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const moleculeAPI = {
  searchMolecule: async (query) => {
    const response = await api.post('/search', { query });
    return response.data;
  },

  analyzeMolecule: async (query) => {
    const response = await api.post('/analyze', { query });
    return response.data;
  },

  modifyMolecule: async (smiles, oldGroup, newGroup) => {
    const response = await api.post('/modify', {
      smiles,
      old_group: oldGroup,
      new_group: newGroup,
    });
    return response.data;
  },

  findSimilar: async (smiles, threshold = 0.7) => {
    const response = await api.post('/similarity', {
      smiles,
      threshold,
    });
    return response.data;
  },

  generateAnalogs: async (smiles) => {
    const response = await api.post('/analogs', { query: smiles });
    return response.data;
  },

  healthCheck: async () => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;
