<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import HeaderLogin from '@/components/HeaderLogin.vue';
import { mensagemDeErro } from '@/helpers/erros';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();

const nome = ref('');
const email = ref('');
const senha = ref('');
const confirmacao = ref('');
const erro = ref('');
const enviando = ref(false);

async function cadastrar() {
  erro.value = '';
  if (senha.value.length < 8) {
    erro.value = 'A senha deve ter pelo menos 8 caracteres.';
    return;
  }
  if (senha.value !== confirmacao.value) {
    erro.value = 'As senhas não conferem.';
    return;
  }

  enviando.value = true;
  try {
    // Cadastra e já entra com a conta nova.
    await auth.registrar({ name: nome.value, email: email.value, password: senha.value });
    router.push(route.query.redirect || { name: 'Home' });
  } catch (e) {
    erro.value = mensagemDeErro(e);
  } finally {
    enviando.value = false;
  }
}
</script>

<template>
  <HeaderLogin />
  <form class="form-card" @submit.prevent="cadastrar">
    <h1>Criar conta</h1>
    <p v-if="erro" class="msg-erro">{{ erro }}</p>
    <div class="campo">
      <label for="nome">Nome</label>
      <input id="nome" v-model="nome" type="text" autocomplete="name" required />
    </div>
    <div class="campo">
      <label for="email">E-mail</label>
      <input id="email" v-model="email" type="email" autocomplete="username" required />
    </div>
    <div class="campo">
      <label for="senha">Senha (mínimo 8 caracteres)</label>
      <input id="senha" v-model="senha" type="password" autocomplete="new-password" minlength="8" required />
    </div>
    <div class="campo">
      <label for="confirmacao">Confirmar senha</label>
      <input id="confirmacao" v-model="confirmacao" type="password" autocomplete="new-password" required />
    </div>
    <button class="btn-preto btn-bloco" type="submit" :disabled="enviando">
      {{ enviando ? 'Criando conta...' : 'Cadastrar' }}
    </button>
    <p class="rodape-form">
      Já tem conta?
      <router-link :to="{ name: 'Login', query: route.query }">Entrar</router-link>
    </p>
  </form>
</template>
