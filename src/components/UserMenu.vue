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
  position: absolute;
  top: 18px;
  right: 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  font-size: 15px;
  line-height: 1;
}

.ola {
  color: #fff;
}

.link-admin {
  color: #fff;
  font-weight: bold;
  text-decoration: none;
  border-bottom: 1px solid #fff;
}

.rota {
  text-decoration: none;
}

.botao {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 80px;
  height: 30px;
  background-color: #000;
  color: #fff;
  border: 1px solid #fff;
  border-radius: 45px;
  cursor: pointer;
  transition: all 0.5s ease;
}

.botao:hover {
  background-color: #fff;
  color: #000;
}
</style>
