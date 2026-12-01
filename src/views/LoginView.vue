<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import HeaderLogin from '@/components/HeaderLogin.vue';
import { mensagemDeErro } from '@/helpers/erros';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();

const email = ref('');
const senha = ref('');
const erro = ref('');
const enviando = ref(false);

async function entrar() {
  erro.value = '';
  enviando.value = true;
  try {
    await auth.login(email.value, senha.value);
    router.push(route.query.redirect || { name: 'Home' });
  } catch (e) {
    // 401 no login significa e-mail ou senha incorretos (não é "sessão expirada").
    erro.value = e.response?.status === 401 ? 'E-mail ou senha incorretos.' : mensagemDeErro(e);
  } finally {
    enviando.value = false;
  }
}
</script>

<template>
  <HeaderLogin />
  <form class="form-card" @submit.prevent="entrar">
    <h1>Entrar</h1>
    <p v-if="erro" class="msg-erro">{{ erro }}</p>
    <div class="campo">
      <label for="email">E-mail</label>
      <input id="email" v-model="email" type="email" autocomplete="username" required />
    </div>
    <div class="campo">
      <label for="senha">Senha</label>
      <input id="senha" v-model="senha" type="password" autocomplete="current-password" required />
    </div>
    <button class="btn-preto btn-bloco" type="submit" :disabled="enviando">
      {{ enviando ? 'Entrando...' : 'Entrar' }}
    </button>
    <p class="rodape-form">
      Ainda não tem conta?
      <router-link :to="{ name: 'Cadastro', query: route.query }">Cadastre-se</router-link>
    </p>
  </form>
</template>
