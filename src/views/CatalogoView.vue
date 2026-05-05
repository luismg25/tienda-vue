<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getProducts } from '@/services/productService'
import TarjetaVehiculo from '@/components/TarjetaVehiculo.vue'

const route = useRoute()

// Estado
const coches = ref([])
const cargando = ref(true)

// Filtros
const searchQuery = ref('')
const categoriaSeleccionada = ref('Todos')
const precioMaximo = ref(150000)
const categoriasDisponibles = ['Todos', 'SUVs', 'Deportivos', 'Todoterrenos', 'Compactos']

onMounted(async () => {
  cargando.value = true
  coches.value = await getProducts()
  if (route.query.categoria) {
    categoriaSeleccionada.value = route.query.categoria
  }
  cargando.value = false
})

// Cambios en la URL
watch(() => route.query.categoria, (nuevaCategoria) => {
  if (nuevaCategoria) categoriaSeleccionada.value = nuevaCategoria
})

// Filtros
const cochesFiltrados = computed(() => {
  return coches.value.filter(coche => {
    const pasaCategoria = categoriaSeleccionada.value === 'Todos' || coche.categoria === categoriaSeleccionada.value;
    const busqueda = searchQuery.value.toLowerCase();
    const pasaBusqueda = coche.marca.toLowerCase().includes(busqueda) || coche.modelo.toLowerCase().includes(busqueda);
    const pasaPrecio = coche.precio <= precioMaximo.value;
    return pasaCategoria && pasaBusqueda && pasaPrecio;
  })
})

const limpiarFiltros = () => {
  searchQuery.value = ''
  categoriaSeleccionada.value = 'Todos'
  precioMaximo.value = 150000
}
</script>

<template>
  <v-layout class="bg-grey-lighten-4 min-h-screen">
    <!-- MENÚ LATERAL -->
    <v-navigation-drawer permanent width="300" class="pa-4 bg-white" elevation="1">
      <h3 class="text-h6 font-weight-bold mb-6 d-flex align-center">
        <v-icon start color="primary">mdi-filter-variant</v-icon> Filtros
      </h3>

      <v-text-field
          v-model="searchQuery"
          label="Buscar marca o modelo"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          density="comfortable"
          class="mb-4"
          clearable
      ></v-text-field>

      <v-select
          v-model="categoriaSeleccionada"
          :items="categoriasDisponibles"
          label="Categoría"
          variant="outlined"
          density="comfortable"
          class="mb-6"
      ></v-select>

      <div class="mb-2">
        <span class="text-subtitle-2 text-grey-darken-2">Precio base máximo: </span>
        <span class="font-weight-bold text-primary">{{ precioMaximo.toLocaleString() }} €</span>
      </div>
      <v-slider
          v-model="precioMaximo"
          min="25000"
          max="150000"
          step="5000"
          color="primary"
          hide-details
          class="mb-6"
      ></v-slider>

      <v-btn block color="blue-grey-lighten-4" variant="flat" class="mt-2 font-weight-bold" @click="limpiarFiltros">
        Limpiar Filtros
      </v-btn>
    </v-navigation-drawer>

    <!-- RESULTADOS -->
    <v-main class="bg-grey-lighten-4">
      <div class="pa-6">

        <div class="mb-8">
          <h1 class="text-h4 font-weight-bold">Catálogo</h1>
          <p class="text-subtitle-1 text-grey-darken-1">
            Mostrando <strong class="text-primary">{{ cochesFiltrados.length }}</strong> vehículos
          </p>
        </div>

        <v-divider class="mb-8"></v-divider>

        <div v-if="cargando" class="d-flex justify-center py-16">
          <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
        </div>

        <div v-else-if="cochesFiltrados.length > 0" class="d-flex flex-wrap justify-start ga-6">
          <TarjetaVehiculo
              v-for="coche in cochesFiltrados"
              :key="coche.id"
              :coche="coche"
          />
        </div>

        <v-sheet v-else class="text-center py-16 bg-transparent d-flex flex-column align-center">
          <v-icon size="80" color="grey-lighten-1" class="mb-4">mdi-car-off</v-icon>
          <h3 class="text-h5 font-weight-bold text-grey-darken-2">No hay vehículos en esta categoría</h3>
          <p class="text-grey text-h6 mt-2">Prueba a ajustar los filtros para encontrar otros modelos.</p>
          <v-btn color="primary" variant="tonal" class="mt-6" @click="limpiarFiltros">Ver todos los coches</v-btn>
        </v-sheet>

      </div>
    </v-main>
  </v-layout>
</template>

<style scoped>
.min-h-screen {
  min-height: calc(100vh - 64px - 150px);
}

/* Espaciado */
.gap-custom {
  gap: 24px;
}
</style>