<script setup>
import { useRouter } from 'vue-router';

import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const router = useRouter();

function sair() {
  auth.logout();
  router.push({ name: 'Home' });
}
</script>

<template>
  <div class="admin">
    <header class="topo">
      <router-link :to="{ name: 'Admin' }" class="marca">Co-Off · Administração</router-link>
      <nav>
        <router-link :to="{ name: 'AdminProdutos' }">Produtos</router-link>
        <router-link :to="{ name: 'AdminCategorias' }">Categorias</router-link>
        <router-link :to="{ name: 'AdminIngredientes' }">Ingredientes</router-link>
      </nav>
      <div class="usuario">
        <router-link :to="{ name: 'Home' }">Ver loja</router-link>
        <span>{{ auth.user?.name }}</span>
        <button class="btn-claro" @click="sair">Sair</button>
      </div>
    </header>
    <main class="conteudo">
      <!-- A chave recria a tela ao trocar de seção (categorias e ingredientes usam o mesmo componente). -->
      <router-view :key="$route.fullPath" />
    </main>
  </div>
</template>

<style scoped>
.admin {
  min-height: 100vh;
  background: #f4f4f4;
  color: #000;
}

.topo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
  background: #000;
  color: #fff;
  padding: 0.8rem 1.5rem;
}

.marca {
  color: #fff;
  font-weight: bold;
  font-size: 1.2rem;
  text-decoration: none;
}

nav {
  display: flex;
  gap: 1rem;
  flex: 1;
}

nav a,
.usuario a {
  color: #ddd;
  text-decoration: none;
  padding-bottom: 2px;
}

nav a.router-link-active,
nav a:hover,
.usuario a:hover {
  color: #fff;
  border-bottom: 2px solid #fff;
}

.usuario {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.usuario .btn-claro {
  padding: 0.3rem 0.8rem;
}

.conteudo {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.5rem;
}
</style>
