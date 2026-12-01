<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import HeaderProduto from '@/components/HeaderProduto.vue';
import { mensagemDeErro } from '@/helpers/erros';
import { formatPrice } from '@/helpers/format';
import { useAuthStore } from '@/stores/auth';
import { useCarrinhoStore } from '@/stores/carrinho';

const carrinhoStore = useCarrinhoStore();
const auth = useAuthStore();
const router = useRouter();

const comprando = ref(false);
const erro = ref('');
const compraFeita = ref(null);

async function comprar() {
  erro.value = '';
  compraFeita.value = null;

  // A compra pertence ao usuário autenticado: sem login, volta para cá depois de entrar.
  if (!auth.isLogged) {
    router.push({ name: 'Login', query: { redirect: '/carrinho' } });
    return;
  }

  comprando.value = true;
  try {
    compraFeita.value = await carrinhoStore.comprar();
  } catch (e) {
    erro.value = mensagemDeErro(e);
  } finally {
    comprando.value = false;
  }
}
</script>

<template>
  <HeaderProduto />
  <div class="carrinho">
    <div class="container-card">
      <h2>Seu Carrinho</h2>

      <p v-if="compraFeita" class="msg-sucesso">
        Compra #{{ compraFeita.id }} finalizada! Total: {{ formatPrice(compraFeita.total) }}.
      </p>
      <p v-if="erro" class="msg-erro">{{ erro }}</p>

      <div v-if="carrinhoStore.items.length === 0">
        <p>Seu carrinho está vazio.</p>
      </div>
      <div v-else>
        <div v-for="item in carrinhoStore.items" :key="item.id" class="carrinho-item">
          <img :src="item.imagem?.url" alt="imagem do produto" />
          <div>
            <h4>{{ item.nome }}</h4>
            <p>Preço: {{ formatPrice(item.preco) }}</p>
            <p class="quantidade">
              <button class="mini" :disabled="comprando" @click="carrinhoStore.alterarQuantidade(item.id, -1)">-</button>
              {{ item.quantidade }}
              <button
                class="mini"
                :disabled="comprando || item.quantidade >= item.estoque"
                @click="carrinhoStore.alterarQuantidade(item.id, 1)"
              >
                +
              </button>
            </p>
            <button :disabled="comprando" @click="carrinhoStore.removerProduto(item.id)">Remover</button>
          </div>
        </div>
        <h3>Total: {{ formatPrice(carrinhoStore.total) }}</h3>
        <button @click="carrinhoStore.limparCarrinho()" :disabled="comprando" class="trash">Limpar Carrinho</button>
        <button class="comprar" :disabled="comprando" @click="comprar">
          {{ comprando ? 'Finalizando...' : auth.isLogged ? 'Comprar' : 'Entrar para comprar' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.carrinho {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-height: calc(100vh - 62px);
  padding: 2rem 1rem;
  background-color: #ffffff;
}

.carrinho .container-card {
  background-color: #ffffff;
  border-radius: 10px;
  border: solid black 1px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  width: 400px;
  max-width: 100%;
  box-sizing: border-box;
  color: #000;
}

.carrinho h2 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.carrinho-item {
  display: flex;
  border-bottom: solid 1px #69696975;
  padding: 1rem;
  gap: 1rem;
  margin-bottom: 1rem;
  background-color: #ffffff;
}

.carrinho-item img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
}

.carrinho-item div {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  min-width: 0;
  gap: 0.3rem;
  overflow-wrap: anywhere;
}

.quantidade {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

button {
  background-color: #000000;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  cursor: pointer;
  border-radius: 5px;
  transition: background-color 0.3s ease;
  max-width: 100px;
}

button.mini {
  padding: 0 0.6rem;
  height: 24px;
}

button:disabled {
  background-color: #888;
  cursor: not-allowed;
}

.trash {
  max-width: 200px;
  margin-right: 110px;
}

button:hover:not(:disabled) {
  background-color: #444;
}

.carrinho h3 {
  font-size: 1.25rem;
  font-weight: bold;
  margin-top: 1rem;
}

.comprar {
  margin-top: 1rem;
  max-width: 200px;
}
</style>
