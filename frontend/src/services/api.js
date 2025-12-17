import axios from 'axios';

// Use your PC's IPv4 from ipconfig so the phone can reach the backend
// Update this IP if your network changes
const BASE_URL = 'http://10.35.177.31:7000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export default api;
