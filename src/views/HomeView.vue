<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getProducts } from '@/services/productService'
import SelectorCategoria from '@/components/SelectorCategoria.vue'
import TableroProductos  from '@/components/TableroProductos.vue'

const router = useRouter()

const vehiculosDestacados = ref([])
onMounted(async () => {
  const todos = await getProducts()
  vehiculosDestacados.value = [...todos].sort(() => Math.random() - 0.5).slice(0, 4)
})

function irACategoria(nombreCategoria) {
  router.push({ path: '/catalogo', query: { categoria: nombreCategoria } })
}
</script>

<template>
  <v-container fluid class="pa-0">

    <!-- HERO -->
    <v-sheet color="blue-grey-darken-3" class="d-flex align-center justify-center text-center py-16 px-4">
      <div>
        <h1 class="text-h3 font-weight-bold mb-4 text-white">
          Auto<span class="text-vue-highlight">Vue</span>
        </h1>
        <p class="text-h6 text-grey-lighten-2 mb-6">
          Encuentra el coche de tus sueños con la mejor tecnología.
        </p>
        <v-btn color="primary" size="x-large" to="/catalogo">
          Ver Catálogo
        </v-btn>
      </div>
    </v-sheet>

    <v-container class="py-12">

      <!-- CATEGORÍAS -->
      <h2 class="text-h4 font-weight-bold mb-8 text-center">
        Nuestras Categorías
      </h2>
      <div class="mb-16">
        <SelectorCategoria @categoria-seleccionada="irACategoria" />
      </div>

      <!-- DESTACADOS -->
      <h2 class="text-h4 font-weight-bold mb-8 text-center">
        Novedades Destacadas
      </h2>
      <TableroProductos :coches="vehiculosDestacados" />

    </v-container>
  </v-container>
</template>

<style scoped>
.text-vue-highlight {
  color: #42b883;
}
</style>