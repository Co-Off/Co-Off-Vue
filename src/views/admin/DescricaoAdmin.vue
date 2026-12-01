<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue';

import AdminModal from '@/components/admin/AdminModal.vue';
import PaginacaoAdmin from '@/components/admin/PaginacaoAdmin.vue';
import { mensagemDeErro } from '@/helpers/erros';
import CrudService from '@/services/crud';

// Tela única para categorias e ingredientes: os dois só têm `descricao` (e, no ingrediente, `status`).
const props = defineProps({
  recurso: { type: String, required: true },
  titulo: { type: String, required: true },
  comStatus: { type: Boolean, default: false },
});

const STATUS = { 1: 'Em estoque', 2: 'Poucas unidades', 3: 'Em falta' };

const service = new CrudService(props.recurso);

const itens = ref([]);
const pagina = ref(1);
const totalPaginas = ref(1);
const busca = ref('');
const erro = ref('');
const erroForm = ref('');
const carregando = ref(false);
const salvando = ref(false);
const formAberto = ref(false);
const editando = ref(null);
const form = ref({ descricao: '', status: 1 });
let temporizador = null;

async function carregar() {
  erro.value = '';
  carregando.value = true;
  try {
    const params = { page: pagina.value, page_size: 10 };
    if (busca.value.trim()) params.search = busca.value.trim();
    const dados = await service.listar(params);
    itens.value = dados.results;
    totalPaginas.value = dados.total_pages;
  } catch (e) {
    erro.value = mensagemDeErro(e);
  } finally {
    carregando.value = false;
  }
}

watch(busca, () => {
  clearTimeout(temporizador);
  temporizador = setTimeout(() => {
    if (pagina.value !== 1) pagina.value = 1;
    else carregar();
  }, 350);
});
watch(pagina, carregar);

function abrirForm(item = null) {
  editando.value = item;
  form.value = { descricao: item?.descricao ?? '', status: item?.status ?? 1 };
  erroForm.value = '';
  formAberto.value = true;
}

async function salvar() {
  erroForm.value = '';
  salvando.value = true;
  try {
    const dados = props.comStatus ? { ...form.value } : { descricao: form.value.descricao };
    if (editando.value) await service.atualizar(editando.value.id, dados);
    else await service.criar(dados);
    formAberto.value = false;
    await carregar();
  } catch (e) {
    erroForm.value = mensagemDeErro(e);
  } finally {
    salvando.value = false;
  }
}

async function excluir(item) {
  if (!window.confirm(`Excluir "${item.descricao}"?`)) return;
  erro.value = '';
  try {
    await service.excluir(item.id);
    if (itens.value.length === 1 && pagina.value > 1) pagina.value -= 1;
    else await carregar();
  } catch (e) {
    // Item em uso por algum produto: a API explica o motivo (400).
    erro.value = mensagemDeErro(e);
  }
}

onMounted(carregar);
onUnmounted(() => clearTimeout(temporizador));
</script>

<template>
  <div class="titulo">
    <h1>{{ titulo }}</h1>
    <button class="btn-preto" @click="abrirForm()">Novo</button>
  </div>

  <div class="barra-admin">
    <input v-model="busca" type="search" placeholder="Buscar pela descrição" :aria-label="`Buscar em ${titulo}`" />
  </div>

  <p v-if="erro" class="msg-erro">{{ erro }}</p>

  <div class="tabela-rolagem">
    <table class="tabela">
      <thead>
        <tr>
          <th>Descrição</th>
          <th v-if="comStatus">Situação</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="!carregando && itens.length === 0">
          <td :colspan="comStatus ? 3 : 2" class="vazio">Nada encontrado.</td>
        </tr>
        <tr v-for="item in itens" :key="item.id">
          <td>{{ item.descricao }}</td>
          <td v-if="comStatus" :class="{ zerado: item.status === 3 }">{{ STATUS[item.status] }}</td>
          <td class="acoes">
            <button class="btn-claro" @click="abrirForm(item)">Editar</button>
            <button class="btn-claro perigo" @click="excluir(item)">Excluir</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <PaginacaoAdmin :pagina="pagina" :total-paginas="totalPaginas" @mudar="pagina = $event" />

  <AdminModal v-if="formAberto" :titulo="editando ? `Editar` : `Novo`" @fechar="formAberto = false">
    <form @submit.prevent="salvar">
      <p v-if="erroForm" class="msg-erro">{{ erroForm }}</p>
      <div class="campo">
        <label for="d-descricao">Descrição</label>
        <input id="d-descricao" v-model="form.descricao" type="text" required />
      </div>
      <div v-if="comStatus" class="campo">
        <label for="d-status">Situação</label>
        <select id="d-status" v-model.number="form.status">
          <option v-for="(rotulo, valor) in STATUS" :key="valor" :value="Number(valor)">{{ rotulo }}</option>
        </select>
      </div>
      <div class="botoes-form">
        <button type="button" class="btn-claro" :disabled="salvando" @click="formAberto = false">Cancelar</button>
        <button type="submit" class="btn-preto" :disabled="salvando">{{ salvando ? 'Salvando...' : 'Salvar' }}</button>
      </div>
    </form>
  </AdminModal>
</template>

<style scoped>
.titulo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.botoes-form {
  display: flex;
  justify-content: flex-end;
  gap: 0.8rem;
}
</style>
