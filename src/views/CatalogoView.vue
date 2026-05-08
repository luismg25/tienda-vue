<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProducts } from '@/services/productService'
import SelectorCategoria   from '@/components/SelectorCategoria.vue'
import HerramientasFiltrado from '@/components/HerramientasFiltrado.vue'
import TableroProductos     from '@/components/TableroProductos.vue'

const route  = useRoute()
const router = useRouter()

const coches   = ref([])
const cargando = ref(true)

// Filtros activos, se actualizan con HerramientasFiltrado
const filtrosActivos = ref({
  searchQuery:  '',
  categoria:    'Todos',
  marca:        'Todas',
  precioMaximo: 200000,
  orden:        'ninguno'
})

const categorias         = computed(() => ['Todos', ...new Set(coches.value.map(c => c.categoria))])
const marcas             = computed(() => [...new Set(coches.value.map(c => c.marca))].sort())
const precioMaximoGlobal = computed(() => Math.max(...coches.value.map(c => c.precio), 0))

onMounted(async () => {
  cargando.value = true
  coches.value   = await getProducts()
  // Aplica filtro de categoría si llega por query
  if (route.query.categoria) filtrosActivos.value.categoria = route.query.categoria
  cargando.value = false
})

// Reacciona a cambios en el query de categoría
watch(() => route.query.categoria, (nueva) => {
  if (nueva) filtrosActivos.value.categoria = nueva
})

// Recibe el filtro completo de HerramientasFiltrado
function onFiltrosCambiados(nuevosFiltros) {
  filtrosActivos.value = nuevosFiltros
}

// Cuando SelectorCategoria emite, se actualiza el query y sincroniza el filtro
function onCategoriaSeleccionada(nombreCategoria) {
  router.push({ path: '/catalogo', query: { categoria: nombreCategoria } })
}

// Lista final aplicando todos los filtros activos
const cochesFiltrados = computed(() => {
  let result = [...coches.value]

  // Filtro por categoría
  if (filtrosActivos.value.categoria !== 'Todos') {
    result = result.filter(c => c.categoria === filtrosActivos.value.categoria)
  }

  // Filtro por marca
  if (filtrosActivos.value.marca !== 'Todas') {
    result = result.filter(c => c.marca === filtrosActivos.value.marca)
  }

  // Filtro por búsqueda de texto
  if (filtrosActivos.value.searchQuery) {
    const q = filtrosActivos.value.searchQuery.toLowerCase()
    result = result.filter(c => c.marca.toLowerCase().includes(q) || c.modelo.toLowerCase().includes(q))
  }

  // Filtro por precio máximo
  result = result.filter(c => c.precio <= filtrosActivos.value.precioMaximo)

  // Ordenación
  if (filtrosActivos.value.orden === 'precioAsc')  result.sort((a, b) => a.precio - b.precio)
  if (filtrosActivos.value.orden === 'precioDesc') result.sort((a, b) => b.precio - a.precio)

  return result
})
</script>

<template>
  <v-layout class="bg-grey-lighten-4 min-h-screen">

    <!-- PANEL LATERAL DE FILTROS -->
    <v-navigation-drawer permanent width="300" class="pa-4 bg-white" elevation="1">
      <HerramientasFiltrado
          :categorias="categorias"
          :marcas="marcas"
          :precio-maximo-global="precioMaximoGlobal"
          @filtros-cambiados="onFiltrosCambiados"
      />
    </v-navigation-drawer>

    <!-- CONTENIDO PRINCIPAL -->
    <v-main class="bg-grey-lighten-4">
      <div class="pa-6">

        <div class="mb-6">
          <h1 class="text-h4 font-weight-bold">Catálogo</h1>
          <p class="text-subtitle-1 text-grey-darken-1">
            Mostrando
            <strong class="text-primary">{{ cochesFiltrados.length }}</strong>
            vehículos
          </p>
        </div>

        <!-- SELECTOR DE CATEGORÍAS -->
        <div class="mb-8">
          <SelectorCategoria
              :categoria-activa="filtrosActivos.categoria"
              @categoria-seleccionada="onCategoriaSeleccionada"
          />
        </div>

        <v-divider class="mb-8"></v-divider>

        <!-- Estado de carga -->
        <div v-if="cargando" class="d-flex justify-center py-16">
          <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
        </div>

        <!-- RESULTADOS -->
        <TableroProductos
            v-else
            :coches="cochesFiltrados"
        />

      </div>
    </v-main>

  </v-layout>
</template>

<style scoped>
.min-h-screen {
  min-height: calc(100vh - 64px - 150px);
}
</style>