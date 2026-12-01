import axios from 'axios';
import { useAuthStore } from '@/stores/auth';

// A URL da API vem do ambiente (VITE_API_URL), sem nenhum endereço fixo no código.
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:19003').replace(/\/+$/, '');
axios.defaults.baseURL = `${API_URL}/api/`;

// Rotas de autenticação: não levam o Bearer e não disparam o refresh automático.
const ehRotaDeAuth = (url = '') => /(^|\/)(token|registro)\//.test(url);

axios.interceptors.request.use((config) => {
  const auth = useAuthStore();
  if (auth.access && !ehRotaDeAuth(config.url)) {
    config.headers.Authorization = `Bearer ${auth.access}`;
  }
  return config;
});

// Várias requisições podem receber 401 ao mesmo tempo: o refresh é feito uma vez só.
let renovando = null;

axios.interceptors.response.use(
  (resposta) => resposta,
  async (erro) => {
    const original = erro.config;
    const auth = useAuthStore();
    const deveRenovar =
      erro.response?.status === 401 && original && !original._tentouRenovar && !ehRotaDeAuth(original.url) && auth.refresh;

    if (!deveRenovar) {
      return Promise.reject(erro);
    }

    original._tentouRenovar = true;

    // Se a requisição foi enviada com um token que já foi trocado (outra requisição renovou enquanto
    // esta voltava), basta repeti-la com o token novo, sem pedir outro refresh.
    const tokenEnviado = original.headers?.Authorization;
    if (tokenEnviado && tokenEnviado !== `Bearer ${auth.access}`) {
      return axios(original);
    }

    try {
      renovando = renovando || auth.renovarToken().finally(() => (renovando = null));
      await renovando;
    } catch {
      auth.logout();
      return Promise.reject(erro);
    }
    return axios(original);
  },
);
