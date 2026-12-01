import { ref } from 'vue';
import { defineStore } from 'pinia';

import ProdutoService from '@/services/produto';

const produtoService = new ProdutoService();

export const useProdutoStore = defineStore('produto', () => {
  const produtos = ref([]);
  const paginacao = ref({ page: 1, page_size: 10, total_pages: 1 });

  // Busca uma página de produtos. `params` aceita search, ordering, categorias, page, page_size...
  async function getProdutos(params = {}) {
    const { results, page, page_size, total_pages } = await produtoService.listar(params);
    produtos.value = results;
    paginacao.value = { page, page_size, total_pages };
  }

  async function getProdutosPorCategoria(categoriaId, params = {}) {
    await getProdutos({ ...params, categorias: categoriaId });
  }

  return { produtos, paginacao, getProdutos, getProdutosPorCategoria };
});
