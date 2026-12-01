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
      <div class="card-corpo" @click="showProduct(produto)">
        <div class="produto-img-wrapper">
          <img :src="produto.imagem?.url" :alt="produto.nome" loading="lazy" />
        </div>
        <div class="produto-title-price">
          <p class="produto-nome" :title="produto.nome">{{ produto.nome }}</p>
          <p class="produto-preco">{{ formatPrice(produto.preco) }}</p>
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
  border-radius: 999px;
  font-size: 1rem;
  background: #fff;
  color: #000;
}

.busca:focus-visible,
.ordenacao:focus-visible {
  outline: 2px solid #000;
  outline-offset: 2px;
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
  right: 1rem;
  max-width: min(360px, calc(100vw - 2rem));
  background-color: #000000;
  color: white;
  padding: 0.75rem 1.25rem;
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  font-size: 0.95rem;
  z-index: 1000;
  text-align: center;
}

/* Grade responsiva: todos os cards têm a mesma largura e altura em cada linha */
.produto-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem clamp(1rem, 3vw, 2rem);
  text-align: center;
  background-color: #ffffff;
}

.spam {
  grid-column: 1 / -1;
  color: #000;
  padding: 2rem 0;
}

.cards {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  background: #fff;
  border: 1px solid #000;
  border-radius: 16px;
  color: #000;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.cards:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.14);
}

.card-corpo {
  flex: 1;
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.produto-img-wrapper {
  aspect-ratio: 1 / 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  background-color: #f6f6f6;
}

.produto-img-wrapper img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.produto-title-price {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  padding: 0.75rem 0.9rem 0;
}

.produto-nome {
  width: 100%;
  font-weight: 600;
  font-size: 1rem;
  line-height: 1.3;
  color: #010101;
  /* no máximo 2 linhas; nomes longos terminam em "…" em vez de quebrar o card */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  min-height: 2.6em;
}

.produto-preco {
  font-weight: 700;
  font-size: 1.05rem;
  color: #010101;
}

.btn-carrinho {
  margin: 0.9rem;
  padding: 0.6rem 0.75rem;
  background-color: #000000;
  color: #ffffff;
  border: 1px solid #000;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.btn-carrinho:hover:not(:disabled) {
  background-color: #fff;
  color: #000;
}

.btn-carrinho:disabled {
  background-color: #888;
  border-color: #888;
  cursor: not-allowed;
}
</style>
