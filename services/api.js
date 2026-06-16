import axios from 'axios';

// Ganti angka ini dengan IP Address Laptop kamu + Port backend kamu
const BASE_URL = 'http://192.168.1.15/api'; 

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // waktu tunggu maksimal 10 detik
  headers: {
    'Content-Type': 'application/json',
  }
});

export default api;