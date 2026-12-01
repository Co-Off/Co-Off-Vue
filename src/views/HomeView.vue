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
  margin: 30px;
  text-align: center;
  font-size: 28px;
  color: #000000;
}
</style>
