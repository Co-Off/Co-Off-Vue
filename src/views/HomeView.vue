<script setup>
import CategoryList from '@/components/CategoryList.vue';
import HistoryBox from '@/components/HistoryBox.vue';
import CarrosselProducts from '@/components/CarrosselProducts.vue';
import SobreBox from '@/components/SobreBox.vue';
import HeaderHome from '@/components/HeaderHome.vue';
</script>

<template>
  <header-home />
  <h2>Nossos Produtos:</h2>
  <category-list />
  <history-box />
  <h2>Principais produtos vendidos:</h2>
  <carrossel-products />
  <sobre-box/>
</template>
<style scoped>
main{
margin: none;
}
h2{
  margin: 2.5rem 1rem 1.5rem;
  text-align: center;
  font-size: clamp(1.4rem, 3vw, 1.75rem);
  font-weight: 600;
  color: #000000;
}
</style>
