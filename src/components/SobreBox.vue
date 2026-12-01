<script setup>
</script>
<template>
    <div class="flex-container">
        <div class="history-text">
            <h1>O nosso Ideal</h1>
            <p>
                Nosso Ideal é ser um time preparado, em busca de resultados consistentes e com responsabilidade para você cliente.
                Aqui, nós somos Co-Off, e trabalhamos juntos para conseguir o melhor de tecnologia e qualiadade de nossos produtos.
                Nosso objetivo é retratar a alta gastronomia imersa em inovações presentes no seu cotidiano.
                Se você deseja nos conhecer melhor ou tiver alguma dúvida, não hesite em entrar em contato em nossas redes sociais.
                Agradeçemos a preferência e confiança em nossa Marca.

            </p>
        </div>
        <div class="history-image">
            <h1 class="title"> We are Co-Off</h1>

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
  background-image: url(../assets/sobre.jpg);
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

  /* imagem primeiro no mobile, igual à HistoryBox */
  .history-image {
    order: -1;
    min-height: 220px;
  }
}
</style>