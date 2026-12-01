<script setup>
defineProps({ titulo: { type: String, required: true } });
defineEmits(['fechar']);
</script>

<template>
  <div class="fundo" @click.self="$emit('fechar')">
    <div class="caixa" role="dialog" aria-modal="true" :aria-label="titulo">
      <header>
        <h2>{{ titulo }}</h2>
        <button type="button" class="fechar" aria-label="Fechar" @click="$emit('fechar')">×</button>
      </header>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.fundo {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow-y: auto;
  padding: 2rem 1rem;
  z-index: 2000;
}

.caixa {
  background: #fff;
  color: #000;
  width: min(560px, 100%);
  border-radius: 10px;
  padding: 1.5rem;
}

header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

h2 {
  font-size: 1.3rem;
  color: #000;
}

.fechar {
  background: none;
  border: none;
  font-size: 1.8rem;
  line-height: 1;
  cursor: pointer;
}
</style>
