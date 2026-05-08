<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <v-app>
    <!-- CABECERA -->
    <v-app-bar color="primary" elevation="3">
      <v-btn icon to="/">
        <v-icon size="32" color="green-accent-2">mdi-car-sports</v-icon>
      </v-btn>

      <v-app-bar-title class="font-weight-bold">
        <router-link to="/" class="text-decoration-none text-white">
          Auto<span class="text-vue-highlight">Vue</span>
        </router-link>
      </v-app-bar-title>

      <v-spacer></v-spacer>

      <v-btn to="/" text>Inicio</v-btn>
      <v-btn to="/catalogo" text>Catálogo</v-btn>
      <v-btn to="/favoritos" text>Favoritos</v-btn>
      <v-btn to="/contacto" text>Contacto</v-btn>
    </v-app-bar>

    <!-- CUERPO -->
    <v-main class="bg-grey-lighten-4">
      <RouterView/>
    </v-main>

    <!-- PIE -->
    <v-footer color="grey-darken-4" class="text-center d-flex flex-column pa-4">
      <div class="text-h6 font-weight-bold mb-2">AutoVue - Tu concesionario digital</div>

      <div class="d-flex justify-center gap-4 mb-2">
        <a href="#" class="text-white text-decoration-none mx-2">Términos y Condiciones</a>
        <a href="#" class="text-white text-decoration-none mx-2">Únete a nuestro equipo</a>
        <router-link to="/contacto" class="text-white text-decoration-none mx-2">Información del comercio</router-link>
      </div>

      <v-divider class="mb-2 w-100"></v-divider>

      <div>
        {{ new Date().getFullYear() }} — <strong>AutoVue</strong>
      </div>
    </v-footer>
  </v-app>
</template>

<style scoped>
.gap-4 {
  gap: 16px;
}
.text-vue-highlight {
  color: #42b883;
}

.text-white {
  color: white !important;
}
</style>