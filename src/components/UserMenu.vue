<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import Account from 'vue-material-design-icons/Account.vue';

import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const router = useRouter();

const primeiroNome = computed(() => (auth.user?.name || '').split(' ')[0]);

function sair() {
  auth.logout();
  router.push({ name: 'Home' });
}
</script>

<template>
  <div class="menu-usuario">
    <template v-if="auth.isLogged">
      <router-link v-if="auth.isAdmin" :to="{ name: 'Admin' }" class="link-admin">Admin</router-link>
      <span class="ola">Olá, {{ primeiroNome }}</span>
      <button class="botao" @click="sair">Sair</button>
    </template>
    <router-link v-else :to="{ name: 'Login' }" class="rota">
      <button class="botao">
        <div>Login</div>
        <Account class="icon-login" />
      </button>
    </router-link>
  </div>
</template>

<style scoped>
.menu-usuario {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #fff;
  font-size: 0.9rem;
  line-height: 1;
}

.ola {
  color: #fff;
  white-space: nowrap;
  max-width: 12ch;
  overflow: hidden;
  text-overflow: ellipsis;
}

.link-admin {
  color: #fff;
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px solid #fff;
}

.rota {
  text-decoration: none;
}

.botao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  height: 36px;
  padding: 0 1rem;
  background-color: transparent;
  color: #fff;
  font-size: 0.9rem;
  border: 1px solid #fff;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.botao:hover,
.botao:focus-visible {
  background-color: #fff;
  color: #000;
}

@media (max-width: 600px) {
  .ola {
    display: none;
  }
}
</style>
