<script setup>
import { ref, onMounted } from 'vue'
import { getProducts } from '@/services/productService'

const categorias = ref([
  { id: 1, nombre: 'SUVs', icono: 'mdi-car-estate' },
  { id: 2, nombre: 'Deportivos', icono: 'mdi-car-sports' },
  { id: 3, nombre: 'Todoterrenos', icono: 'mdi-terrain' },
  { id: 4, nombre: 'Compactos', icono: 'mdi-car-hatchback' }
])

// Se cargan los 4 primeros coches para destacados
const vehiculosDestacados = ref([])
onMounted(async () => {
  const todos = await getProducts()
  vehiculosDestacados.value = todos.slice(0, 4)
})
</script>

<template>
  <v-container fluid class="pa-0">
    <!-- HERO -->
    <v-sheet color="blue-grey-darken-3" class="d-flex align-center justify-center text-center py-16 px-4">
      <div>
        <h1 class="text-h3 font-weight-bold mb-4 text-white">
          Auto<span class="text-vue-highlight">Vue</span>
        </h1>
        <p class="text-h6 text-grey-lighten-2 mb-6">Encuentra el coche de tus sueños con la mejor tecnología.</p>
        <v-btn color="primary" size="x-large" to="/catalogo">Ver Catálogo</v-btn>
      </div>
    </v-sheet>

    <v-container class="py-12">
      <!-- CATEGORÍAS -->
      <h2 class="text-h4 font-weight-bold mb-8 text-center">Nuestras Categorías</h2>
      <div class="d-flex flex-wrap justify-center ga-6 mb-16">
        <v-card
            v-for="cat in categorias"
            :key="cat.id"
            :to="{ path: '/catalogo', query: { categoria: cat.nombre } }"
            hover
            class="category-card pa-6 text-center d-flex flex-column align-center"
        >
          <v-icon size="64" color="primary" class="mb-4">{{ cat.icono }}</v-icon>
          <v-card-title class="text-h6">{{ cat.nombre }}</v-card-title>
        </v-card>
      </div>

      <!-- DESTACADO -->
      <h2 class="text-h4 font-weight-bold mb-8 text-center">Novedades Destacadas</h2>
      <div class="d-flex flex-wrap justify-center ga-6">
        <v-card
            v-for="coche in vehiculosDestacados"
            :key="coche.id"
            class="product-card d-flex flex-column shadow-sm"
        >
          <v-img :src="coche.imagen" height="200" contain></v-img>

          <v-card-item>
            <v-card-title class="text-h6">{{ coche.marca }} {{ coche.modelo }}</v-card-title>
            <v-card-subtitle class="text-primary font-weight-bold text-h6 mt-2">
              {{ coche.precio.toLocaleString() }} €
            </v-card-subtitle>
          </v-card-item>

          <v-spacer></v-spacer>

          <v-card-actions class="pa-4">
            <v-btn color="primary" variant="elevated" block>Ver detalles</v-btn>
          </v-card-actions>
        </v-card>
      </div>
    </v-container>
  </v-container>
</template>

<style scoped>
.text-vue-highlight {
  color: #42b883;
}

/* Ancho fijo para que no se estrechen */
.category-card {
  width: 250px;
  transition: transform 0.2s;
}

.product-card {
  width: 300px;
  min-height: 400px;
}

.product-card .v-img {
  width: 100%;
  max-height: 200px;
  object-fit: contain;
}

/* Espaciado entre elementos */
.ga-6 {
  gap: 24px;
}

.shadow-sm {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
}

.category-card:hover {
  transform: translateY(-5px);
}
</style>