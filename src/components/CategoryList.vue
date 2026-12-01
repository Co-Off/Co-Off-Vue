<script setup>
import { computed, onMounted } from 'vue';
import { useCategoriaStore } from '@/stores/categoria';

import puristaImg from '@/assets/purista.png';
import autoraisImg from '@/assets/autorais.png';
import coadoImg from '@/assets/ico-coado2.png';
import comidaImg from '@/assets/ico-comida3.png';
import especiaisImg from '@/assets/ico-outras-bebidas.png';
import outrosImg from '@/assets/shop.png';

const categoriaStore = useCategoriaStore();

// `chave` é um trecho do nome da categoria cadastrada na API (ignorando acentos e maiúsculas).
const atalhos = [
  { titulo: 'Bebidas Puristas', imagem: puristaImg, chave: 'purista' },
  { titulo: 'Bebidas Autorais', imagem: autoraisImg, chave: 'autora' },
  { titulo: 'Bebidas Coadas', imagem: coadoImg, chave: 'coad' },
  { titulo: 'Comidas', imagem: comidaImg, chave: 'comida' },
  { titulo: 'Bebidas Especiais', imagem: especiaisImg, chave: 'especia' },
  { titulo: 'Outros Produtos', imagem: outrosImg, chave: 'outro' },
];

function normalizar(texto) {
  return (texto || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

const itens = computed(() =>
  atalhos.map((atalho) => {
    const categoria = categoriaStore.categorias.find((c) => normalizar(c.descricao).includes(atalho.chave));
    return {
      ...atalho,
      to: categoria ? { name: 'Produtos', query: { categoria: categoria.id } } : { name: 'Produtos' },
    };
  }),
);

onMounted(() => {
  categoriaStore.getCategorias().catch(() => {});
});
</script>

<template>
  <div class="flex-container">
    <router-link v-for="item in itens" :key="item.titulo" :to="item.to" class="button">
      <img :src="item.imagem" :alt="item.titulo" class="logo" />
      <span>{{ item.titulo }}</span>
    </router-link>
  </div>
</template>

<style scoped>
.flex-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1.5rem 1rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.5rem clamp(1rem, 3vw, 2rem) 3rem;
  background-color: #fff;
}

.button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 0.5rem;
  color: #000;
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  text-decoration: none;
  border-radius: 16px;
  transition: background-color 0.25s ease, transform 0.25s ease;
}

.button:hover,
.button:focus-visible {
  background-color: #f2f2f2;
  transform: translateY(-3px);
}

.logo {
  width: 72px;
  height: 72px;
  object-fit: contain;
}
</style>
