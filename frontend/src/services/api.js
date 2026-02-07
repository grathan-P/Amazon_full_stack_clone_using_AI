import axios from 'axios';

const API_URL = import.meta.env.VITE_BACKEND_API_URL || 'http://localhost:5002';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

const request = async (method, url, data = {}) => {
  try {
    const response = await api({
      method,
      url,
      data
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export default {
  get: (url) => request('get', url),
  post: (url, data) => request('post', url, data),
  put: (url, data) => request('put', url, data),
  delete: (url) => request('delete', url)
};
