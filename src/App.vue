<script setup>
import auth from './security/auth'; // <--- Mudou de keycloak.js para auth.js

const logout = () => {
  auth.logout(); // <--- Função genérica
}
</script>

<template>
  <div class="min-h-screen bg-base-200">
    <div class="navbar bg-primary text-primary-content">
      <div class="flex-1">
        <a class="btn btn-ghost text-xl">AriCrimes Admin</a>
      </div>
      <div class="flex-none">
        <ul class="menu menu-horizontal px-1">
          <li><router-link to="/categorias">Categorias</router-link></li>
          <li><router-link to="/relatos">Relatos</router-link></li>
          <li><router-link to="/batch">Batch Upload</router-link></li>
          <li><button @click="logout" class="font-bold bg-red-600 border-none hover:bg-red-700 ml-2">Sair</button></li>
        </ul>
      </div>
    </div>

    <div class="p-8">
      <router-view></router-view>
    </div>
  </div>
</template>