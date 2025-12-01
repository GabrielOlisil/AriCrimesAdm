import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import auth from './security/auth'
import api from './api/axios' // <--- 1. Importe a instância da API

const app = createApp(App);

async function initApp() {
  // 1. Processa Callback do Login (se houver)
  if (window.location.search.includes("code=") && window.location.search.includes("state=")) {
    try {
      await auth.handleCallback();
      // Limpa a URL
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

        // --- 3. SYNC COM BACKEND (Novo Passo) ---
        try {
          // Chama o endpoint que sincroniza o usuário do Keycloak com o DB local
          await api.post('/auth/login');
          console.log("✅ Usuário sincronizado com sucesso.");
        } catch (syncError) {
          console.error("⚠️ Erro ao sincronizar usuário:", syncError);
          // Opcional: Se a sincronização for crítica para o funcionamento,
          // você pode descomentar a linha abaixo para bloquear o acesso.
          // alert("Erro ao sincronizar dados do usuário."); return;
        }

        app.use(router);
        app.mount('#app');
      } else {
        alert("ACESSO NEGADO: Você não tem permissão de administrador.");
        await auth.logout();
      }
    }
  } catch (err) {
    console.error("Erro fatal na inicialização:", err);
  }
}

initApp();