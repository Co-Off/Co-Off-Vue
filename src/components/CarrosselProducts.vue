<script setup>
import { ref, onMounted, watch } from 'vue';
import { useProdutoStore } from '@/stores/produto';
import ModalSpamProduto from './ModalSpamProduct.vue';
import { formatPrice } from '@/helpers/format';

// Importações do Swiper
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

const props = defineProps(['categoria_id']);
const produtoStore = useProdutoStore();
const showSpamProduct = ref(false);
const currentProduct = ref({});

async function getProdutos() {
  if (props.categoria_id) {
    await produtoStore.getProdutosPorCategoria(props.categoria_id, { page_size: 12 });
  } else {
    await produtoStore.getProdutos({ page_size: 12 });
  }
}

function showProduct(produto) {
  currentProduct.value = produto;
  showSpamProduct.value = true;
}

watch(
  () => props.categoria_id,
  async () => {
    await getProdutos();
  },
);

onMounted(async () => {
  await getProdutos();
});

const modules = [Navigation, Pagination, Autoplay];
const breakpoints = {
  520: { slidesPerView: 2.2, spaceBetween: 16 },
  800: { slidesPerView: 3, spaceBetween: 24 },
  1100: { slidesPerView: 4, spaceBetween: 24 },
};
</script>


<template>
  <div class="produto-container">
    <div class="produto-list">
      <div v-if="produtoStore.produtos.length === 0">
        <h3 class="spam">Produtos não encontrados!</h3>
      </div>
  
      <swiper
        :modules="modules"
        :slides-per-view="1.4"
        :space-between="16"
        :breakpoints="breakpoints"
        navigation
        pagination
        :autoplay="{ delay: 3000, pauseOnMouseEnter: true }"
        loop
      >
        <swiper-slide
          v-for="produto in produtoStore.produtos"
          :key="produto.id"
          class="slide"
        >
          <div class="cards" @click="showProduct(produto)">
            <div class="produto-img-wrapper">
              <img :src="produto.imagem?.url" :alt="produto.nome" loading="lazy" />
            </div>
            <div class="produto-title-price">
              <p class="produto-nome" :title="produto.nome">{{ produto.nome }}</p>
              <p class="produto-preco">{{ formatPrice(produto.preco * 1) }}</p>
            </div>
          </div>
        </swiper-slide>
      </swiper>
    </div>
  </div>
    <ModalSpamProduto
      v-if="showSpamProduct"
      @close="showSpamProduct = false"
      :product="currentProduct"
    />
  </template>
  

<style scoped>

.produto-container {
  display: flex;
  justify-content: center;
  padding: 0 clamp(1rem, 3vw, 2rem) 3rem;
}

.produto-list {
  width: 100%;
  max-width: 1200px;
  min-width: 0;
}

.spam {
  text-align: center;
  color: #000;
}

.swiper {
  width: 100%;
  padding: 0.5rem 2.5rem 2.5rem;
}

.slide {
  height: auto;
}

.cards {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border: 1px solid #000;
  border-radius: 16px;
  color: #000;
  cursor: pointer;
  text-align: center;
  transition: box-shadow 0.25s ease;
}

.cards:hover {
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.14);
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
  padding: 0.75rem 0.9rem 1rem;
}

.produto-nome {
  width: 100%;
  font-weight: 600;
  font-size: 1rem;
  line-height: 1.3;
  color: #010101;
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

@media (max-width: 520px) {
  .swiper {
    padding-inline: 0.25rem;
  }
}



</style>