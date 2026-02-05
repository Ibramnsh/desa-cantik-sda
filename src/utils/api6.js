import axios from "axios";

const api6 = axios.create({
  baseURL: "https://backend-sidokepung.vercel.app",
});

// Add a request interceptor
api6.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token-sidokepung");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api6;
