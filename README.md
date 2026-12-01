# Co-Off Vue

Front-end da **Co-Off**, uma cafeteria. Num único app: a **loja** (cardápio, carrinho e compra) e a **área de administração** (`/admin`). Consome a [Co-Off-API](https://github.com/Co-Off/Co-Off-API).

**Publicado em:** <https://co-off.class.fabricadesoftware.ifc.edu.br> (API: <https://api-cooff.class.fabricadesoftware.ifc.edu.br>).

Feito com Vue 3, Vite, Pinia, Vue Router e Axios. Projeto final de Desenvolvimento Web 2 (IFC Araquari).

## O que tem

**Loja (pública)**

- Cardápio com busca, ordenação (nome e preço) e paginação, todos feitos pela API.
- Carrinho: soma, ajusta quantidade (respeitando o estoque) e remove itens.
- Compra: cria a compra e a finaliza na API. Se faltar estoque, a mensagem mostra qual produto e quantas unidades há. Nesse caso nada é alterado e nenhuma compra fica pendente.
- Cadastro e login por e-mail e senha.

**Administração (`/admin`)**

- Acesso só para administradores (superusuário, equipe ou grupo `administradores`). Quem não está logado vai para o login; quem não é administrador volta para a loja.
- Produtos: listar com busca, ordenação e paginação; criar, editar e excluir; categorias, ingredientes e envio de imagem.
- Categorias e ingredientes: listar, criar, editar e excluir. Itens em uso por algum produto não são excluídos, e a API explica o motivo.

> Para **criar, editar ou excluir** no catálogo, a conta precisa ter essa permissão na API (superusuário, ou permissões concedidas no Admin do Django). Sem ela, a operação é recusada com a mensagem "Você não tem permissão para esta operação".

## Como funciona o login

1. `POST /api/registro/` cria a conta e `POST /api/token/` devolve `access` e `refresh`.
2. Os dois tokens ficam no `localStorage` (`coff_access` e `coff_refresh`) e a store `auth` busca o usuário em `GET /api/usuarios/me/`.
3. O Axios envia `Authorization: Bearer <access>` em toda requisição. Se a API responder **401**, ele renova o token com `POST /api/token/refresh/` (uma vez só, mesmo com várias requisições ao mesmo tempo) e repete a requisição. Se a renovação falhar, a sessão é encerrada.

## Rodando localmente

Requisitos: Node 22 e a API rodando (veja o README da Co-Off-API).

```bash
npm install
cp .env.exemplo .env      # ajuste VITE_API_URL se a API não estiver em localhost:19003
npm run dev
```

| Variável | Descrição |
|---|---|
| `VITE_API_URL` | Endereço da API **sem** `/api` no final (ex.: `http://localhost:19003`). O front acrescenta `/api/`. |

A API precisa liberar a origem do front no CORS (`CORS_ALLOWED_ORIGINS`). Para o `npm run dev` (porta 5173), o padrão da API já libera.

Outros comandos: `npm run build` (gera `dist/`), `npm run preview`, `npm run lint` e `npm run format`.

## Estrutura

```
src/
  plugins/axios.js     baseURL, token Bearer e refresh automático
  stores/              auth, carrinho, produto, categoria, ingrediente
  services/            chamadas à API (crud.js é a base de produtos, categorias, ingredientes e compras)
  helpers/erros.js     transforma os erros da API em mensagens para a tela
  router/index.js      rotas e proteção do /admin
  views/               loja (Home, Produtos, Carrinho, Login, Cadastro)
  views/admin/         layout, início e CRUDs da administração
  components/          cabeçalhos, lista de produtos, menu do usuário e componentes do admin
```

## Deploy no Fabroku

O repositório traz `.buildpacks`, `.static` e `static.json`. No painel, no app do front:

| Variável | Valor |
|---|---|
| `VITE_API_URL` | URL pública da API (sem `/api`) |
| `NGINX_ROOT` | `dist` |
| `NGINX_DEFAULT_REQUEST` | `index.html` (as rotas do Vue Router caem no `index.html`) |

Depois: `fabroku verify --fix` e `fabroku deploy`. Na API, `CORS_ALLOWED_ORIGINS` precisa conter a URL pública deste front (com `https://`).
