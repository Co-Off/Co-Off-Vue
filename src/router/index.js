import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import LayoutFull from '@/layouts/LayoutFull.vue';
import CarrinhoView from '../views/CarrinhoView.vue';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: '',
      component: LayoutFull,
      children: [
        {
          path: '',
          name: 'Home',
          component: HomeView,
        },
        {
          path: '/carrinho',
          name: 'Carrinho',
          component: CarrinhoView,
        },
        {
          path: '/login',
          name: 'Login',
          component: () => import('@/views/LoginView.vue'),
        },
        {
          path: '/cadastro',
          name: 'Cadastro',
          component: () => import('@/views/CadastroView.vue'),
        },
        {
          path: '/produtos',
          name: 'Produtos',
          component: () => import('@/views/ProdutosView.vue'),
        },
      ],
    },
    {
      // Área de administração: só para quem a API marca como administrador.
      path: '/admin',
      component: () => import('@/views/admin/AdminLayout.vue'),
      meta: { requiresAdmin: true },
      children: [
        { path: '', name: 'Admin', component: () => import('@/views/admin/AdminHome.vue') },
        { path: 'produtos', name: 'AdminProdutos', component: () => import('@/views/admin/ProdutosAdmin.vue') },
        {
          path: 'categorias',
          name: 'AdminCategorias',
          component: () => import('@/views/admin/DescricaoAdmin.vue'),
          props: { recurso: 'categorias', titulo: 'Categorias' },
        },
        {
          path: 'ingredientes',
          name: 'AdminIngredientes',
          component: () => import('@/views/admin/DescricaoAdmin.vue'),
          props: { recurso: 'ingredientes', titulo: 'Ingredientes', comStatus: true },
        },
      ],
    },
  ],
});

router.beforeEach(async (to) => {
  if (!to.matched.some((rota) => rota.meta.requiresAdmin)) return true;

  const auth = useAuthStore();
  await auth.init();
  if (!auth.isLogged) return { name: 'Login', query: { redirect: to.fullPath } };
  if (!auth.isAdmin) return { name: 'Home' };
  return true;
});

export default router;
