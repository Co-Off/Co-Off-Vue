import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

import AuthService from '@/services/auth';

const authService = new AuthService();

const CHAVE_ACCESS = 'coff_access';
const CHAVE_REFRESH = 'coff_refresh';

export const useAuthStore = defineStore('auth', () => {
  const access = ref(localStorage.getItem(CHAVE_ACCESS) || '');
  const refresh = ref(localStorage.getItem(CHAVE_REFRESH) || '');
  const user = ref(null);

  const isLogged = computed(() => Boolean(access.value && user.value));
  // `administrador` vem da API (superusuário, equipe ou grupo "administradores").
  const isAdmin = computed(() => Boolean(user.value?.administrador));

  function guardarTokens(novoAccess, novoRefresh = refresh.value) {
    access.value = novoAccess || '';
    refresh.value = novoRefresh || '';
    if (access.value) localStorage.setItem(CHAVE_ACCESS, access.value);
    else localStorage.removeItem(CHAVE_ACCESS);
    if (refresh.value) localStorage.setItem(CHAVE_REFRESH, refresh.value);
    else localStorage.removeItem(CHAVE_REFRESH);
  }

  async function carregarUsuario() {
    user.value = await authService.me();
  }

  async function login(email, password) {
    const tokens = await authService.login(email, password);
    guardarTokens(tokens.access, tokens.refresh);
    await carregarUsuario();
  }

  async function registrar(dados) {
    await authService.registrar(dados);
    await login(dados.email, dados.password);
  }

  async function renovarToken() {
    const { access: novoAccess } = await authService.renovar(refresh.value);
    guardarTokens(novoAccess);
  }

  function logout() {
    user.value = null;
    guardarTokens('', '');
  }

  // Recupera a sessão guardada no navegador. Chamar várias vezes só consulta a API uma vez.
  let iniciando = null;
  function init() {
    if (!iniciando) {
      iniciando = (async () => {
        if (!access.value) return;
        try {
          await carregarUsuario();
        } catch {
          logout();
        }
      })();
    }
    return iniciando;
  }

  return { access, refresh, user, isLogged, isAdmin, init, login, registrar, renovarToken, logout };
});
