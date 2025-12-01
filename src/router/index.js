import { createRouter, createWebHistory } from 'vue-router';
import CategoriasView from '../views/CategoriasView.vue';
import RelatosView from '../views/RelatosView.vue';
import BatchRelatosView from '../views/BatchRelatosView.vue';
import auth from '../security/auth'; // Importe o auth

const routes = [
  { path: '/', redirect: '/categorias' },
  { path: '/categorias', component: CategoriasView },
  { path: '/relatos', component: RelatosView },
  { path: '/batch', component: BatchRelatosView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Guardião Global de Rotas
router.beforeEach(async (to, from, next) => {
  const user = await auth.getUser();

  // 1. Se não tem usuário, manda pro login
  if (!user || user.expired) {
    auth.login();
    return; // Para a execução
  }

  // 2. Se tem usuário mas NÃO é admin, manda pro logout (ou página de erro)
  if (!auth.isAdmin(user)) {
    alert("Sessão inválida ou sem permissão.");
    auth.logout();
    return;
  }

  // 3. Tudo certo, prossegue
  next();
});

export default router;