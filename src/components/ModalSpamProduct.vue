<script setup>
import Close from 'vue-material-design-icons/Close.vue';
import { formatPrice } from '@/helpers/format';


defineProps(['product'])
// const spamPrtoduct = 


</script>

<template>
  <div class="modal">
    <div class="modal-content">
        <button @click="$emit('close')" class="btn-close">
          <Close/>
        </button>
        <div>
            <div class="produto-img-wrapper">
              <img :src="product.imagem?.url" alt="produto.image" />
              <i class="mdi mdi-heart-outline" />
            </div>
            <div class="produto-title-price">
              <p>{{ product.nome }}</p>
              <p>{{ formatPrice(product.preco * 1) }}</p>
            </div>
            <div class="produto-description-stars">
              <p>{{ product.descricao }}</p>
            </div>
          </div>
      </div>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  padding: 1rem;
}

.modal-content {
  background-color: white;
  padding: 1.5rem;
  border-radius: 16px;
  width: min(440px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  text-align: center;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.modal-header h2 {
  font-size: 1.5rem;
}


.produto-img-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f6f6f6;
    border-radius: 12px;
    height: 240px;
    padding: 1rem;
  }

  .produto-img-wrapper img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  
  .produto-title-price {
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    margin: 0.75rem 0 0.5rem;
    gap: 0.25rem;
  }

  .produto-title-price p {
    font-weight: bold;
    font-size: 1.1rem;
    color: #010101;
    overflow-wrap: anywhere;
  }
  
  .produto-description-stars {
    display: flex;
    flex-direction: column;
    margin-bottom: 1rem;
  }
  
  .produto-description-stars p {
    font-size: 0.9rem;
    line-height: 1.5;
    color: #535050;
    overflow-wrap: anywhere;
  }
  .btn-close{
    display: block;
    margin-left: auto;
    margin-bottom: 0.5rem;
    font-size: 24px;
    color: #000000;
    background-color: #ffffff;
    border: none;
    padding: 4px 8px;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.25s ease;
  }
  .btn-close:hover {
    background-color: #f2f2f2;
  }

</style>