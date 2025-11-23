import axios from "axios";

// Backend adresin muhtemelen böyle, gerekirse sonra değiştiririz:
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // ileride cookie / session gerekirse işimize yarar
});

// İstekten önce token eklemek istersen ileride buraya interceptor koyarız:
// apiClient.interceptors.request.use((config) => {
//   const token = localStorage.getItem("accessToken");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });
