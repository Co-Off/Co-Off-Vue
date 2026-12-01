import { ref } from 'vue';
import { defineStore } from 'pinia';

import IngredienteService from '@/services/ingrediente';

const ingredienteService = new IngredienteService();

export const useIngredienteStore = defineStore('ingrediente', () => {
  const ingredientes = ref([]);

  // Carrega todos os ingredientes (até 100), para listas de seleção.
  async function getIngredientes() {
    const { results } = await ingredienteService.listar({ page_size: 100 });
    ingredientes.value = results;
  }

  return { ingredientes, getIngredientes };
});
