<script setup>
</script>
<template>
    <div class="flex-container">
        <div>
            <router-link :to ="{name: 'Produtos' }" class="button">
                <img src="@/assets/purista.png" class="logo"/>
                <div >Bebidas Puristas</div>
            </router-link>
        </div>
        <div>
            <router-link :to ="{name: 'Produtos' }" class="button">
                <img src="@/assets/autorais.png" class="logo"/>
                <div >Bebidas Autorais</div>
            </router-link>
        </div>
        <div>
            <router-link :to ="{name: 'Produtos' }" class="button">
                <img src="@/assets/ico-coado2.png" class="logo"/>
                <div >Bebidas Coadas</div>
            </router-link>
        </div>
        <div>
            <router-link :to ="{name: 'Produtos' }" class="button">
                <img src="@/assets/ico-comida3.png" class="logo"/>
                <div >Comidas</div>
            </router-link>
        </div> 
        <div>
            <router-link :to ="{name: 'Produtos' }" class="button">
                <img src="@/assets/ico-outras-bebidas.png" class="logo"/>
                <div >Bebidas Especiais</div>
            </router-link>
        </div>
        <div>
            <router-link :to ="{name: 'Produtos' }" class="button">
                <img src="@/assets/shop.png" class="logo"/>
                <div>Outros Produtos</div>
            </router-link>
        </div>
    </div>
</template>
<style scoped>
.flex-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1.5rem 1rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.5rem clamp(1rem, 3vw, 2rem) 3rem;
  background-color: #fff;
}

.button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 0.5rem;
  color: #000;
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  text-decoration: none;
  border-radius: 16px;
  transition: background-color 0.25s ease, transform 0.25s ease;
}

.button:hover,
.button:focus-visible {
  background-color: #f2f2f2;
  transform: translateY(-3px);
}

.logo {
  width: 72px;
  height: 72px;
  object-fit: contain;
}
</style>
