<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

import AdminModal from '@/components/admin/AdminModal.vue';
import PaginacaoAdmin from '@/components/admin/PaginacaoAdmin.vue';
import ProdutoForm from '@/components/admin/ProdutoForm.vue';
import { mensagemDeErro } from '@/helpers/erros';
import { formatPrice } from '@/helpers/format';
import ProdutoService from '@/services/produto';
import { useCategoriaStore } from '@/stores/categoria';
import { useIngredienteStore } from '@/stores/ingrediente';

const produtoService = new ProdutoService();
const categoriaStore = useCategoriaStore();
const ingredienteStore = useIngredienteStore();

const produtos = ref([]);
const pagina = ref(1);
const totalPaginas = ref(1);
const busca = ref('');
const ordenacao = ref('nome');
const erro = ref('');
const carregando = ref(false);
const editando = ref(null); // produto em edição
const formAberto = ref(false);
let temporizador = null;

const nomeDaCategoria = computed(() => {
  const mapa = new Map(categoriaStore.categorias.map((c) => [c.id, c.descricao]));
  return (id) => mapa.get(id) ?? id;
});

async function carregar() {
  erro.value = '';
  carregando.value = true;
  try {
    const params = { page: pagina.value, page_size: 10, ordering: ordenacao.value };
    if (busca.value.trim()) params.search = busca.value.trim();
    const dados = await produtoService.listar(params);
    produtos.value = dados.results;
    totalPaginas.value = dados.total_pages;
  } catch (e) {
    erro.value = mensagemDeErro(e);
  } finally {
    carregando.value = false;
  }
}

// Busca e ordenação voltam para a primeira página; se já estamos nela, a busca é direta.
function recomecar() {
  if (pagina.value !== 1) pagina.value = 1;
  else carregar();
}

watch(ordenacao, recomecar);
watch(busca, () => {
  clearTimeout(temporizador);
  temporizador = setTimeout(recomecar, 350);
});
watch(pagina, carregar);

function novo() {
  editando.value = null;
  formAberto.value = true;
}

function editar(produto) {
  editando.value = produto;
  formAberto.value = true;
}

async function aoSalvar() {
  formAberto.value = false;
  await carregar();
}

async function excluir(produto) {
  if (!window.confirm(`Excluir o produto "${produto.nome}"?`)) return;
  erro.value = '';
  try {
    await produtoService.excluir(produto.id);
    // Se era o último item da página, volta uma página.
    if (produtos.value.length === 1 && pagina.value > 1) pagina.value -= 1;
    else await carregar();
  } catch (e) {
    erro.value = mensagemDeErro(e);
  }
}

onMounted(async () => {
  await Promise.all([carregar(), categoriaStore.getCategorias(), ingredienteStore.getIngredientes()]).catch(() => {});
});
onUnmounted(() => clearTimeout(temporizador));
</script>

<template>
  <div class="titulo">
    <h1>Produtos</h1>
    <button class="btn-preto" @click="novo">Novo produto</button>
  </div>

  <div class="barra-admin">
    <input v-model="busca" type="search" placeholder="Buscar por nome ou descrição" aria-label="Buscar produto" />
    <select v-model="ordenacao" aria-label="Ordenar por">
      <option value="nome">Nome (A a Z)</option>
      <option value="-nome">Nome (Z a A)</option>
      <option value="preco">Menor preço</option>
      <option value="-preco">Maior preço</option>
      <option value="quantidade">Menor estoque</option>
      <option value="-quantidade">Maior estoque</option>
    </select>
  </div>

  <p v-if="erro" class="msg-erro">{{ erro }}</p>

  <div class="tabela-rolagem">
    <table class="tabela">
      <thead>
        <tr>
          <th></th>
          <th>Nome</th>
          <th>Preço</th>
          <th>Estoque</th>
          <th>Categorias</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="!carregando && produtos.length === 0">
          <td colspan="6" class="vazio">Nenhum produto encontrado.</td>
        </tr>
        <tr v-for="produto in produtos" :key="produto.id">
          <td><img v-if="produto.imagem" :src="produto.imagem.url" class="miniatura" alt="" /></td>
          <td>{{ produto.nome }}</td>
          <td>{{ formatPrice(produto.preco) }}</td>
          <td :class="{ zerado: produto.quantidade === 0 }">{{ produto.quantidade }}</td>
          <td>{{ produto.categorias.map(nomeDaCategoria).join(', ') }}</td>
          <td class="acoes">
            <button class="btn-claro" @click="editar(produto)">Editar</button>
            <button class="btn-claro perigo" @click="excluir(produto)">Excluir</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <PaginacaoAdmin :pagina="pagina" :total-paginas="totalPaginas" @mudar="pagina = $event" />

  <AdminModal v-if="formAberto" :titulo="editando ? 'Editar produto' : 'Novo produto'" @fechar="formAberto = false">
    <ProdutoForm
      :produto="editando"
      :categorias="categoriaStore.categorias"
      :ingredientes="ingredienteStore.ingredientes"
      @salvo="aoSalvar"
      @cancelar="formAberto = false"
    />
  </AdminModal>
</template>

<style scoped>
.titulo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}
</style>
