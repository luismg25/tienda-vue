<script setup>
import { ref, onMounted } from 'vue'
import { getProducts } from '@/services/productService'
import TarjetaProducto from '@/components/TarjetaProducto.vue'

// Categorías con su icono
const categorias = ref([
  { id: 1, nombre: 'SUVs',          icono: 'mdi-car-estate' },
  { id: 2, nombre: 'Deportivos',    icono: 'mdi-car-sports' },
  { id: 3, nombre: 'Todoterrenos',  icono: 'mdi-terrain' },
  { id: 4, nombre: 'Compactos',     icono: 'mdi-car-hatchback' }
])

// Se cargan 4 coches aleatorios para la sección de destacados
const vehiculosDestacados = ref([])
onMounted(async () => {
  const todos = await getProducts()
  vehiculosDestacados.value = [...todos].sort(() => Math.random() - 0.5).slice(0, 4)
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

      <!-- DESTACADOS -->
      <h2 class="text-h4 font-weight-bold mb-8 text-center">Novedades Destacadas</h2>
      <div class="d-flex flex-wrap justify-center ga-6">
        <TarjetaProducto
            v-for="coche in vehiculosDestacados"
            :key="coche.id"
            :coche="coche"
        />
      </div>

    </v-container>
  </v-container>
</template>

<style scoped>
.text-vue-highlight {
  color: #42b883;
}

.category-card {
  width: 250px;
  transition: transform 0.2s;
}
.category-card:hover {
  transform: translateY(-5px);
}

.ga-6 {
  gap: 24px;
}
</style>