import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_USER_API_AND_POINT,
  withCredentials: true, // 🔥 COOKIE ALLOW
});

export default api;
