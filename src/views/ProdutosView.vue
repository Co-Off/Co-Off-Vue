<script setup>
import ProductList from '@/components/ProductList.vue';
import HeaderProduto from '@/components/HeaderProduto.vue';

</script>
<template>
    <div>
        <HeaderProduto/>
        <h2>Nossos Produtos:</h2>
        <ProductList/>
    </div>
</template>

<style scoped>
h2{
    margin: 2rem 1rem 1rem;
    text-align: center;
    font-size: clamp(1.4rem, 3vw, 1.75rem);
    font-weight: 600;
    color: #000;
}
.back {
    text-decoration: none;
    color: #ffffff;
    font-weight: bold;
    text-decoration-line: none;
}
button{
    margin-top: 20px;
    padding: 10px 20px;
    background-color: #000000;
    color: #fff;
    border: none;
    cursor: pointer;
    transition: background-color 0.3s ease;
    border-radius: 7px;

}

</style>