<script setup>
import { reactive, ref } from 'vue';

import { mensagemDeErro } from '@/helpers/erros';
import ProdutoService from '@/services/produto';
import { useUploaderStore } from '@/stores/uploader';

const props = defineProps({
  produto: { type: Object, default: null }, // null = produto novo
  categorias: { type: Array, required: true },
  ingredientes: { type: Array, required: true },
});
const emit = defineEmits(['salvo', 'cancelar']);

const produtoService = new ProdutoService();
const uploaderStore = useUploaderStore();

const form = reactive({
  nome: props.produto?.nome ?? '',
  descricao: props.produto?.descricao ?? '',
  preco: props.produto?.preco ?? '',
  quantidade: props.produto?.quantidade ?? 0,
  categorias: [...(props.produto?.categorias ?? [])],
  ingredientes: [...(props.produto?.ingredientes ?? [])],
});

const arquivo = ref(null);
const previa = ref(props.produto?.imagem?.url ?? '');
const erro = ref('');
const salvando = ref(false);

function escolherImagem(evento) {
  arquivo.value = evento.target.files[0] ?? null;
  if (arquivo.value) previa.value = URL.createObjectURL(arquivo.value);
}

async function salvar() {
  erro.value = '';
  salvando.value = true;
  try {
    const dados = { ...form };
    // A imagem só é enviada se uma nova foi escolhida; senão a atual é mantida.
    if (arquivo.value) dados.imagem_attachment_key = await uploaderStore.uploadImage(arquivo.value);

    if (props.produto) await produtoService.atualizar(props.produto.id, dados);
    else await produtoService.criar(dados);
    emit('salvo');
  } catch (e) {
    erro.value = mensagemDeErro(e);
  } finally {
    salvando.value = false;
  }
}
</script>

<template>
  <form @submit.prevent="salvar">
    <p v-if="erro" class="msg-erro">{{ erro }}</p>

    <div class="campo">
      <label for="p-nome">Nome</label>
      <input id="p-nome" v-model="form.nome" type="text" required />
    </div>
    <div class="campo">
      <label for="p-descricao">Descrição</label>
      <textarea id="p-descricao" v-model="form.descricao" rows="3" required></textarea>
    </div>
    <div class="duas-colunas">
      <div class="campo">
        <label for="p-preco">Preço (R$)</label>
        <input id="p-preco" v-model="form.preco" type="number" min="0.01" step="0.01" required />
      </div>
      <div class="campo">
        <label for="p-quantidade">Estoque</label>
        <input id="p-quantidade" v-model.number="form.quantidade" type="number" min="0" step="1" required />
      </div>
    </div>
    <div class="campo">
      <label for="p-categorias">Categorias (segure Ctrl para marcar mais de uma)</label>
      <select id="p-categorias" v-model="form.categorias" multiple size="5">
        <option v-for="categoria in categorias" :key="categoria.id" :value="categoria.id">
          {{ categoria.descricao }}
        </option>
      </select>
    </div>
    <div class="campo">
      <label for="p-ingredientes">Ingredientes</label>
      <select id="p-ingredientes" v-model="form.ingredientes" multiple size="5">
        <option v-for="ingrediente in ingredientes" :key="ingrediente.id" :value="ingrediente.id">
          {{ ingrediente.descricao }}
        </option>
      </select>
    </div>
    <div class="campo">
      <label for="p-imagem">Imagem (JPG ou PNG)</label>
      <input id="p-imagem" type="file" accept="image/png,image/jpeg" @change="escolherImagem" />
      <img v-if="previa" :src="previa" alt="Prévia da imagem" class="previa" />
    </div>

    <div class="botoes">
      <button type="button" class="btn-claro" :disabled="salvando" @click="emit('cancelar')">Cancelar</button>
      <button type="submit" class="btn-preto" :disabled="salvando">
        {{ salvando ? 'Salvando...' : 'Salvar' }}
      </button>
    </div>
  </form>
</template>

<style scoped>
.duas-colunas {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.previa {
  width: 110px;
  height: 110px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #000;
  margin-top: 0.4rem;
}

.botoes {
  display: flex;
  justify-content: flex-end;
  gap: 0.8rem;
  margin-top: 0.5rem;
}
</style>
