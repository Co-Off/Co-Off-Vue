<template>
  <h1>Administração do site</h1>
  <p class="intro">Escolha o que deseja gerenciar.</p>

  <div class="secoes">
    <router-link :to="{ name: 'AdminProdutos' }" class="secao">
      <h2>Produtos</h2>
      <p>Cardápio, preços, estoque, categorias, ingredientes e imagens.</p>
    </router-link>
    <router-link :to="{ name: 'AdminCategorias' }" class="secao">
      <h2>Categorias</h2>
      <p>Grupos em que os produtos são organizados.</p>
    </router-link>
    <router-link :to="{ name: 'AdminIngredientes' }" class="secao">
      <h2>Ingredientes</h2>
      <p>Itens usados nos produtos e a situação de estoque de cada um.</p>
    </router-link>
  </div>

  <p class="aviso">
    Para criar, editar ou excluir itens, a sua conta precisa ter essa permissão na API (superusuário ou permissões
    concedidas no Admin do Django). Sem ela, a operação é recusada com a mensagem "sem permissão".
  </p>
</template>

<style scoped>
h1 {
  margin-bottom: 0.3rem;
}

.intro {
  margin-bottom: 1.5rem;
}

.secoes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.2rem;
}

.secao {
  display: block;
  background: #fff;
  border: 1px solid #000;
  border-radius: 10px;
  padding: 1.4rem;
  color: #000;
  text-decoration: none;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.secao:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.secao h2 {
  margin-bottom: 0.5rem;
}

.aviso {
  margin-top: 2rem;
  font-size: 0.9rem;
  color: #444;
}
</style>
