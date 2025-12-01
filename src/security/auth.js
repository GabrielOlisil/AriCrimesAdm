import { UserManager, WebStorageStateStore } from "oidc-client-ts";

const settings = {
  authority: "https://kc.gabiruka.duckdns.org/realms/aricrimes",
  client_id: "flutter-app",
  redirect_uri: window.location.origin,
  post_logout_redirect_uri: window.location.origin,
  response_type: "code",
  scope: "openid profile email",
  userStore: new WebStorageStateStore({ store: window.localStorage }),
  automaticSilentRenew: true,
};

const userManager = new UserManager(settings);

// Função auxiliar para ler o payload do JWT sem bibliotecas externas
function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

export default {
  userManager,
  login: () => userManager.signinRedirect(),
  logout: () => userManager.signoutRedirect(),
  handleCallback: () => userManager.signinRedirectCallback(),
  getUser: () => userManager.getUser(),
  getToken: async () => {
    const user = await userManager.getUser();
    return user?.access_token;
  },
  
  // --- NOVA FUNÇÃO: Verifica se é Admin ---
  isAdmin: (user) => {
    if (!user || !user.access_token) return false;
    
    const payload = parseJwt(user.access_token);
    
    // Verifica a estrutura padrão do Keycloak: realm_access.roles
    if (payload && payload.realm_access && payload.realm_access.roles) {
      return payload.realm_access.roles.includes('admin');
    }
    
    return false;
  }
};