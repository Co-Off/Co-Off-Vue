<script setup>
defineProps({
  pagina: { type: Number, required: true },
  totalPaginas: { type: Number, required: true },
});
defineEmits(['mudar']);
</script>

<template>
  <nav v-if="totalPaginas > 1" class="paginacao" aria-label="Paginação">
    <button class="btn-claro" :disabled="pagina <= 1" @click="$emit('mudar', pagina - 1)">Anterior</button>
    <span>Página {{ pagina }} de {{ totalPaginas }}</span>
    <button class="btn-claro" :disabled="pagina >= totalPaginas" @click="$emit('mudar', pagina + 1)">Próxima</button>
  </nav>
</template>

<style scoped>
.paginacao {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 1.2rem;
}
</style>
