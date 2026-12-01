<script setup>
import CartOutline from 'vue-material-design-icons/CartOutline.vue';
import ArrowLeft from 'vue-material-design-icons/ArrowLeft.vue';
import UserMenu from '@/components/UserMenu.vue';
import { useCarrinhoStore } from '@/stores/carrinho';

defineProps({
  voltar: { type: Boolean, default: false },
  mostrarUsuario: { type: Boolean, default: true },
});

const carrinhoStore = useCarrinhoStore();
</script>

<template>
  <header class="app-header">
    <div class="lado lado-esquerdo">
      <router-link v-if="voltar" :to="{ name: 'Home' }" class="pilula" aria-label="Voltar para a página inicial">
        <ArrowLeft :size="20" />
        <span class="texto-voltar">Voltar</span>
      </router-link>
    </div>

    <router-link :to="{ name: 'Home' }" class="logo-link" aria-label="Co-Off - início">
      <img src="@/assets/logo-horizontal-branca.png" class="logo" alt="Co-Off" />
    </router-link>

    <div class="lado lado-direito">
      <router-link :to="{ name: 'Carrinho' }" class="carrinho" aria-label="Abrir carrinho">
        <CartOutline :size="26" />
        <span v-if="carrinhoStore.quantidadeTotal > 0" class="badge">{{ carrinhoStore.quantidadeTotal }}</span>
      </router-link>
      <UserMenu v-if="mostrarUsuario" />
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 50;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem clamp(0.75rem, 3vw, 2rem);
  background-color: #000;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

.lado {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
}

.lado-direito {
  justify-content: flex-end;
}

.logo-link {
  display: flex;
  justify-content: center;
}

.logo {
  display: block;
  width: clamp(110px, 18vw, 180px);
  height: auto;
}

.pilula {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 36px;
  padding: 0 1rem 0 0.7rem;
  color: #fff;
  font-size: 0.9rem;
  text-decoration: none;
  border: 1px solid #fff;
  border-radius: 999px;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.pilula:hover,
.pilula:focus-visible {
  background-color: #fff;
  color: #000;
}

.carrinho {
  position: relative;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  color: #fff;
  border-radius: 50%;
  transition: background-color 0.25s ease;
}

.carrinho:hover,
.carrinho:focus-visible {
  background-color: rgba(255, 255, 255, 0.15);
}

.badge {
  position: absolute;
  top: 0;
  right: 0;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  display: grid;
  place-items: center;
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1;
  color: #000;
  background-color: #fff;
  border-radius: 999px;
}

@media (max-width: 600px) {
  .texto-voltar {
    display: none;
  }

  .pilula {
    padding: 0;
    width: 36px;
    justify-content: center;
  }
}
</style>
