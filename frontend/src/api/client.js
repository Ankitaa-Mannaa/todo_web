import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://116.202.210.102:9000", 
});

client.interceptors.request.use((config) => { 
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default client;
