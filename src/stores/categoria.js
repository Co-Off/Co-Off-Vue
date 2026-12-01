import { ref } from 'vue';
import { defineStore } from 'pinia';

import CategoriaService from '@/services/categoria';

const categoriaService = new CategoriaService();

export const useCategoriaStore = defineStore('categoria', () => {
  const categorias = ref([]);

  // Carrega todas as categorias (até 100), para listas de seleção.
  async function getCategorias() {
    const { results } = await categoriaService.listar({ page_size: 100 });
    categorias.value = results;
  }

  return { categorias, getCategorias };
});
