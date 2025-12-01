import axios from "axios";
import auth from "../security/auth";

const api = axios.create({
  baseURL: "https://aricrimes-api.gabiruka.duckdns.org",
});

api.interceptors.request.use(
  async (config) => {
    try {
      const token = await auth.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error("Erro ao obter token", error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// (Opcional) Interceptor de resposta para pegar 401 e forçar login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn("Sessão expirada ou inválida. Redirecionando...");
      auth.login();
    }
    return Promise.reject(error);
  }
);

export default api;