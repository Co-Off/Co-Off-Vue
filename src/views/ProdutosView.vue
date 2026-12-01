<script setup>
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import ProductList from '@/components/ProductList.vue';
import HeaderProduto from '@/components/HeaderProduto.vue';
import { useCategoriaStore } from '@/stores/categoria';

const route = useRoute();
const router = useRouter();
const categoriaStore = useCategoriaStore();

// A categoria selecionada fica na URL (?categoria=ID), então o link da home e o botão voltar funcionam.
const categoriaId = computed(() => route.query.categoria || '');

function selecionar(id) {
  router.replace({ name: 'Produtos', query: id ? { categoria: id } : {} });
}

onMounted(() => {
  categoriaStore.getCategorias().catch(() => {});
});
</script>

<template>
  <div>
    <HeaderProduto />
    <h2>Nossos Produtos:</h2>

    <div class="filtros" role="group" aria-label="Filtrar por categoria">
      <button class="chip" :class="{ ativo: !categoriaId }" @click="selecionar('')">Todos</button>
      <button
        v-for="categoria in categoriaStore.categorias"
        :key="categoria.id"
        class="chip"
        :class="{ ativo: String(categoriaId) === String(categoria.id) }"
        @click="selecionar(categoria.id)"
      >
        {{ categoria.descricao }}
      </button>
    </div>

    <ProductList :categoria_id="categoriaId" />
  </div>
</template>

<style scoped>
h2 {
  margin: 2rem 1rem 1rem;
  text-align: center;
  font-size: clamp(1.4rem, 3vw, 1.75rem);
  font-weight: 600;
  color: #000;
}

.filtros {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  padding: 0 1rem;
}

.chip {
  padding: 0.45rem 1rem;
  font-size: 0.9rem;
  color: #000;
  background: #fff;
  border: 1px solid #000;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.chip:hover,
.chip.ativo {
  background: #000;
  color: #fff;
}
</style>
