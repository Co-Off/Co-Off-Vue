<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useProdutoStore } from '@/stores/produto';
import { useCarrinhoStore } from '@/stores/carrinho';
import ModalSpamProduto from './ModalSpamProduct.vue';
import { formatPrice } from '@/helpers/format';
import { mensagemDeErro } from '@/helpers/erros';

const props = defineProps(['categoria_id']);
const produtoStore = useProdutoStore();
const carrinhoStore = useCarrinhoStore();

const showSpamProduct = ref(false);
const currentProduct = ref({});
const showToast = ref(false);
const toastMessage = ref('');
let temporizadorToast = null;

// Busca, ordenação e paginação (as mesmas da API: search, ordering, page, page_size)
const TAMANHO_PAGINA = 12;
const busca = ref('');
const ordenacao = ref('nome');
const pagina = ref(1);
const erro = ref('');
const carregando = ref(false);
let temporizadorBusca = null;

async function getProdutos() {
  const params = { page: pagina.value, page_size: TAMANHO_PAGINA, ordering: ordenacao.value };
  if (busca.value.trim()) params.search = busca.value.trim();
  if (props.categoria_id) params.categorias = props.categoria_id;

  erro.value = '';
  carregando.value = true;
  try {
    await produtoStore.getProdutos(params);
  } catch (e) {
    erro.value = mensagemDeErro(e);
  } finally {
    carregando.value = false;
  }
}

function irParaPagina(numero) {
  pagina.value = numero;
}

function showProduct(produto) {
  currentProduct.value = produto;
  showSpamProduct.value = true;
}

function adicionarAoCarrinho(produto) {
  carrinhoStore.adicionarProduto(produto);
  toastMessage.value = `${produto.nome} foi adicionado ao carrinho!`;
  showToast.value = true;
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => (showToast.value = false), 3000);
}

// Mudar ordenação, busca ou categoria volta para a primeira página. Se já estamos nela, busca direto;
// se não, a mudança de `pagina` dispara a busca (assim nunca saem duas requisições).
function recomecar() {
  if (pagina.value !== 1) pagina.value = 1;
  else getProdutos();
}

watch([ordenacao, () => props.categoria_id], recomecar);
watch(busca, () => {
  clearTimeout(temporizadorBusca);
  temporizadorBusca = setTimeout(recomecar, 350); // espera o usuário parar de digitar
});
watch(pagina, getProdutos);

onMounted(getProdutos);
onUnmounted(() => {
  clearTimeout(temporizadorBusca);
  clearTimeout(temporizadorToast);
});
</script>

<template>
  <div class="barra">
    <input v-model="busca" type="search" class="busca" placeholder="Buscar produto..." aria-label="Buscar produto" />
    <select v-model="ordenacao" class="ordenacao" aria-label="Ordenar por">
      <option value="nome">Nome (A a Z)</option>
      <option value="-nome">Nome (Z a A)</option>
      <option value="preco">Menor preço</option>
      <option value="-preco">Maior preço</option>
    </select>
  </div>

  <p v-if="erro" class="msg-erro aviso">{{ erro }}</p>

  <div class="produto-list">
    <div v-if="!carregando && produtoStore.produtos.length === 0 && !erro">
      <h3 class="spam">Produtos não encontrados!</h3>
    </div>
    <div v-for="produto in produtoStore.produtos" :key="produto.id" class="cards">
      <div @click="showProduct(produto)">
        <div class="produto-img-wrapper">
          <img :src="produto.imagem?.url" alt="produto.image" />
          <i class="mdi mdi-heart-outline" />
        </div>
        <div class="produto-title-price">
          <p>{{ produto.nome }}</p>
          <p>{{ formatPrice(produto.preco) }}</p>
        </div>
      </div>
      <button
        @click.stop="adicionarAoCarrinho(produto)"
        class="btn-carrinho"
        :disabled="produto.quantidade < 1"
      >
        {{ produto.quantidade < 1 ? 'Esgotado' : 'Adicionar ao Carrinho' }}
      </button>
    </div>
  </div>

  <nav v-if="produtoStore.paginacao.total_pages > 1" class="paginacao" aria-label="Paginação">
    <button class="btn-claro" :disabled="pagina <= 1" @click="irParaPagina(pagina - 1)">Anterior</button>
    <span>Página {{ produtoStore.paginacao.page }} de {{ produtoStore.paginacao.total_pages }}</span>
    <button
      class="btn-claro"
      :disabled="pagina >= produtoStore.paginacao.total_pages"
      @click="irParaPagina(pagina + 1)"
    >
      Próxima
    </button>
  </nav>

  <div v-if="showToast" class="toast">
    {{ toastMessage }}
  </div>

  <ModalSpamProduto v-if="showSpamProduct" @close="showSpamProduct = false" :product="currentProduct" />
</template>

<style scoped>
.barra {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  padding: 1rem;
}

.busca,
.ordenacao {
  padding: 0.6rem 0.8rem;
  border: 1px solid #000;
  border-radius: 8px;
  font-size: 1rem;
  background: #fff;
  color: #000;
}

.busca {
  width: min(360px, 90vw);
}

.aviso {
  max-width: 600px;
  margin: 0 auto 1rem;
  text-align: center;
}

.paginacao {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  color: #000;
}

/* Estilo para o Toast (mensagem temporária de confirmação) */
.toast {
  position: fixed;
  top: 80px;
  left: 80%;
  transform: translateX(-50%);
  background-color: #000000;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  font-size: 16px;
  z-index: 1000;
  transition: opacity 0.5s ease;
  min-width: 200px;
  text-align: center;
}

/* Estilos para os produtos */
.cards {
  width: 200px;
  height: fit-content;
  overflow: hidden;
  position: relative;
  border: solid;
  padding-bottom: 20px;
  border-radius: 20px;
  border-width: 0.15em;
  color: #000000;
}

.cards:hover {
  transform: scale(1.05, 1.05);
  transition: 0.4s;
}

/* Estilos da lista de produtos */
.produto-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: 1rem;
  gap: 2rem;
  text-align: center;
  background-color: #ffffff;
}

.produto-img-wrapper {
  display: flex;
  justify-content: center;
  align-items: top;
  padding-top: 20px;
  background-color: #ffffff;
  height: 200px;
}

.produto-img-wrapper img {
  width: 153px;
  height: 170px;
  object-fit: cover;
}

.produto-title-price {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  margin: 3px;
}

.produto-title-price p {
  font-weight: bold;
  font-size: 16px;
  color: #010101;
}

.btn-carrinho {
  background-color: #000000;
  color: #ffffff;
  border: none;
  border-radius: 5px;
  padding: 0.5rem 1rem;
  font-size: 14px;
  cursor: pointer;
  margin-top: 10px;
  transition: background-color 0.3s ease;
}

.btn-carrinho:disabled {
  background-color: #888;
  cursor: not-allowed;
}
</style>
