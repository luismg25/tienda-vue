<script setup>
import { ref } from 'vue'

// DATOS TEMPORALES (Hasta que hagamos la comunicación asíncrona)
const categorias = ref([
  { id: 1, nombre: 'SUVs', icono: 'mdi-car-estate' },
  { id: 2, nombre: 'Deportivos', icono: 'mdi-car-sports' },
  { id: 3, nombre: 'Eléctricos', icono: 'mdi-car-electric' }
])

const vehiculosDestacados = ref([
  { id: 101, marca: 'Tesla', modelo: 'Model 3', precio: 45000, imagen: 'https://dummyimage.com/400x250/333/fff&text=Tesla+Model+3' },
  { id: 102, marca: 'Porsche', modelo: '911 Carrera', precio: 120000, imagen: 'https://dummyimage.com/400x250/d32f2f/fff&text=Porsche+911' },
  { id: 103, marca: 'Hyundai', modelo: 'Tucson', precio: 28000, imagen: 'https://dummyimage.com/400x250/1976d2/fff&text=Hyundai+Tucson' },
  { id: 104, marca: 'Audi', modelo: 'e-tron', precio: 75000, imagen: 'https://dummyimage.com/400x250/388e3c/fff&text=Audi+e-tron' }
])
</script>

<template>
  <v-container fluid class="pa-0">
    <!-- 1. SECCIÓN HERO -->
    <v-sheet
        color="blue-grey-darken-3"
        class="d-flex align-center justify-center text-center py-16 px-4"
        elevation="4"
    >
      <div>
        <h1 class="text-h3 font-weight-bold mb-4 text-white">Encuentra el coche de tus sueños</h1>
        <p class="text-h6 text-grey-lighten-2 mb-6">Explora nuestro catálogo y descubre las mejores ofertas del mercado automovilístico.</p>
        <v-btn color="primary" size="x-large" to="/catalogo">Ver todo el catálogo</v-btn>
      </div>
    </v-sheet>

    <v-container class="py-12">
      <!-- 2. TABLERO DE CATEGORÍAS -->
      <h2 class="text-h4 font-weight-bold mb-6 text-center">Nuestras Categorías</h2>
      <v-row justify="center" class="mb-12">
        <v-col v-for="cat in categorias" :key="cat.id" cols="12" sm="4" md="3">
          <!-- Al hacer click navegaremos al catálogo mandando la categoría por Query Param -->
          <v-card
              hover
              class="text-center pa-6"
              :to="{ path: '/catalogo', query: { categoria: cat.nombre } }"
          >
            <v-icon size="64" color="primary" class="mb-4">{{ cat.icono }}</v-icon>
            <v-card-title class="justify-center text-h6">{{ cat.nombre }}</v-card-title>
          </v-card>
        </v-col>
      </v-row>

      <!-- 3. PRODUCTOS DESTACADOS (Novedades) -->
      <h2 class="text-h4 font-weight-bold mb-6 text-center">Novedades Destacadas</h2>
      <v-row>
        <v-col v-for="coche in vehiculosDestacados" :key="coche.id" cols="12" sm="6" md="3">
          <v-card class="h-100 d-flex flex-column">
            <!-- Imagen dummy -->
            <v-img :src="coche.imagen" height="200" cover></v-img>

            <v-card-item>
              <v-card-title>{{ coche.marca }} {{ coche.modelo }}</v-card-title>
              <v-card-subtitle class="text-primary font-weight-bold text-h6 mt-2">
                {{ coche.precio.toLocaleString() }} €
              </v-card-subtitle>
            </v-card-item>

            <v-spacer></v-spacer> <!-- Empuja las acciones hacia abajo -->

            <v-card-actions>
              <v-btn color="primary" variant="tonal" block>Ver detalles</v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>