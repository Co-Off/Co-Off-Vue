<script setup>
</script>
<template>
    <div class="flex-container">
        <div class="history-image">
            <h1 class="title">We are Co-Off
            </h1>

        </div>
        <div class="history-text">
            <h1>Torrefação própria de cafés</h1>
            <p>
                A seleção e a torrefação dos nossos grãos acontecem na cidade de
                Curitiba, por meio de um criterioso trabalho do nosso Mestre de
                Torras. Esse profissional, após diversas pesquisas e testes,
                encontrou o perfil (ou curva) de torra ideal, responsável por definir
                o tempo e a temperatura as quais ficarão expostas os grãos na
                Torrefadora. Com ela, conseguimos valorizar o café e ressaltar as
                suas características da melhor maneira. E, assim, nossos clientes
                podem desfrutar o melhor que podemos oferecer.
            </p>
        </div>
    </div>
</template>
<style scoped>

.flex-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 560px;
  background-color: black;
  color: white;
}

.history-image {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-image: url(../assets/history.jpg);
  background-color: rgba(0, 0, 0, 0.753);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.history-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  max-width: 640px;
  margin: 0 auto;
  padding: clamp(1.5rem, 5vw, 4rem);
}

.history-text > p {
  font-size: 1.1rem;
  line-height: 1.7;
  text-align: left;
}

h1 {
  font-size: clamp(1.5rem, 3vw, 2rem);
  text-align: center;
}

.history-text h1 {
  text-align: left;
}

.title {
  color: #000;
  background-color: #fff;
  padding: 0.6rem 1.25rem;
}

@media (max-width: 800px) {
  .flex-container {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .history-image {
    min-height: 220px;
  }
}
</style>