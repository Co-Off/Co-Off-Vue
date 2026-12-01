import { defineStore } from 'pinia';

import CompraService from '@/services/compra';

const compraService = new CompraService();

export const useCarrinhoStore = defineStore('carrinho', {
  state: () => ({
    // Cada item guarda só o necessário do produto; `quantidade` é a do carrinho e `estoque` a da loja.
    items: [],
  }),
  getters: {
    total: (state) => state.items.reduce((soma, item) => soma + Number(item.preco) * item.quantidade, 0),
    quantidadeTotal: (state) => state.items.reduce((soma, item) => soma + item.quantidade, 0),
  },
  actions: {
    adicionarProduto(produto) {
      const existente = this.items.find((item) => item.id === produto.id);
      if (existente) {
        if (existente.quantidade < existente.estoque) existente.quantidade += 1;
        return;
      }
      if (produto.quantidade < 1) return;
      this.items.push({
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        imagem: produto.imagem,
        estoque: produto.quantidade,
        quantidade: 1,
      });
    },
    alterarQuantidade(produtoId, delta) {
      const item = this.items.find((i) => i.id === produtoId);
      if (!item) return;
      const nova = item.quantidade + delta;
      if (nova < 1) return this.removerProduto(produtoId);
      if (nova <= item.estoque) item.quantidade = nova;
    },
    removerProduto(produtoId) {
      this.items = this.items.filter((item) => item.id !== produtoId);
    },
    limparCarrinho() {
      this.items = [];
    },

    // Cria a compra e a finaliza. Se a finalização falhar (por exemplo, falta de estoque),
    // a compra criada é apagada para não sobrar um carrinho "fantasma" no servidor.
    // Os erros da API sobem para quem chamou.
    async comprar() {
      const itens = this.items.map((item) => ({ produto: item.id, quantidade: item.quantidade }));
      const compra = await compraService.criar({ itens });
      try {
        const resposta = await compraService.finalizar(compra.id);
        this.limparCarrinho();
        return resposta.compra;
      } catch (erro) {
        await compraService.excluir(compra.id).catch(() => {});
        throw erro;
      }
    },
  },
});
