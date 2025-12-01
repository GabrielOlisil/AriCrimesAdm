import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import auth from './security/auth'

const app = createApp(App);

async function initApp() {
  // 1. Processa Callback do Login
  if (window.location.search.includes("code=") && window.location.search.includes("state=")) {
    try {
      await auth.handleCallback();
      window.history.replaceState({}, document.title, window.location.pathname);
    } catch (err) {
      console.error("Erro no callback:", err);
    }
  }

  // 2. Verifica Usuário e Permissões
  try {
    const user = await auth.getUser();
    
    if (!user || user.expired) {
      await auth.login();
    } else {
      // --- VERIFICAÇÃO DE ADMIN ---
      if (auth.isAdmin(user)) {
        console.log("Admin autenticado:", user.profile.preferred_username);
        app.use(router);
        app.mount('#app');
      } else {
        // Se não for admin, alerta e desloga
        alert("ACESSO NEGADO: Você não tem permissão de administrador.");
        await auth.logout();
      }
    }
  } catch (err) {
    console.error("Erro fatal:", err);
  }
}

initApp();