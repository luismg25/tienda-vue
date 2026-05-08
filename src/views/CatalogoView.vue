<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProducts } from '@/services/productService'
import SelectorCategoria    from '@/components/SelectorCategoria.vue'
import HerramientasFiltrado from '@/components/HerramientasFiltrado.vue'
import TableroProductos     from '@/components/TableroProductos.vue'

const route  = useRoute()
const router = useRouter()

const coches   = ref([])
const cargando = ref(true)
const filtrosVisibles = ref(true)

const filtrosActivos = ref({
  searchQuery:  '',
  marca:        'Todas',
  precioMaximo: 150000,
  orden:        'ninguno',
  motores:      [],
  colores:      null,
})

// Categoría seleccionada (independiente de filtrado)
const categoriaActiva = ref(null)

const marcas             = computed(() => [...new Set(coches.value.map(c => c.marca))].sort())
const precioMaximoGlobal = computed(() => {
  const maxCoches = Math.max(...coches.value.map(c => c.precio), 0)
  return Math.min(maxCoches, 150000)
})

onMounted(async () => {
  cargando.value = true
  coches.value   = await getProducts()
  if (route.query.categoria) categoriaActiva.value = route.query.categoria
  cargando.value = false
})

watch(() => route.query.categoria, (nueva) => {
  categoriaActiva.value = nueva || null
})

function onFiltrosCambiados(nuevosFiltros) {
  filtrosActivos.value = nuevosFiltros
}

// Toggle de categoría
function onCategoriaSeleccionada(nombreCategoria) {
  if (categoriaActiva.value === nombreCategoria) {
    categoriaActiva.value = null
    router.push({ path: '/catalogo' })
  } else {
    categoriaActiva.value = nombreCategoria
    router.push({ path: '/catalogo', query: { categoria: nombreCategoria } })
  }
}

const cochesFiltrados = computed(() => {
  let result = [...coches.value]

  // Filtro por categoría (selector independiente)
  if (categoriaActiva.value) {
    result = result.filter(c => c.categoria === categoriaActiva.value)
  }

  // Filtro por marca
  if (filtrosActivos.value.marca !== 'Todas') {
    result = result.filter(c => c.marca === filtrosActivos.value.marca)
  }

  // Filtro por texto
  if (filtrosActivos.value.searchQuery) {
    const q = filtrosActivos.value.searchQuery.toLowerCase()
    result = result.filter(c =>
        c.marca.toLowerCase().includes(q) || c.modelo.toLowerCase().includes(q)
    )
  }

  // Filtro por precio
  result = result.filter(c => c.precio <= filtrosActivos.value.precioMaximo)

  // Filtro por tipo de motor
  if (filtrosActivos.value.motores?.length) {
    result = result.filter(c => filtrosActivos.value.motores.includes(c.motor))
  }

  // Filtro por color
  if (filtrosActivos.value.colores?.length) {
    result = result.filter(c => filtrosActivos.value.colores.includes(c.color))
  }

  // Ordenación
  if (filtrosActivos.value.orden === 'precioAsc')  result.sort((a, b) => a.precio - b.precio)
  if (filtrosActivos.value.orden === 'precioDesc') result.sort((a, b) => b.precio - a.precio)
  if (filtrosActivos.value.orden === 'añoDesc')    result.sort((a, b) => b.año_fabricacion - a.año_fabricacion)
  if (filtrosActivos.value.orden === 'añoAsc')     result.sort((a, b) => a.año_fabricacion - b.año_fabricacion)

  return result
})
</script>

<template>
  <div class="catalogo-layout bg-grey-lighten-4">

    <!-- PANEL LATERAL -->
    <aside v-if="filtrosVisibles" class="filtros-aside bg-white elevation-1">
      <div class="pa-4">
        <div class="d-flex align-center mb-4" style="gap: 10px;">
          <v-btn
              icon
              size="36"
              variant="elevated"
              color="primary"
              elevation="2"
              @click="filtrosVisibles = false"
          >
            <v-icon size="18">mdi-filter-outline</v-icon>
          </v-btn>
          <span class="text-subtitle-1 font-weight-bold">Filtros</span>
        </div>
        <HerramientasFiltrado
            :marcas="marcas"
            :precio-maximo-global="precioMaximoGlobal"
            @filtros-cambiados="onFiltrosCambiados"
        />
      </div>
    </aside>

    <!-- CONTENIDO PRINCIPAL -->
    <main class="catalogo-main">
      <div class="pa-6">

        <!-- CABECERA -->
        <div class="d-flex align-center flex-wrap gap-header mb-6">
          <v-btn
              v-if="!filtrosVisibles"
              icon
              size="36"
              variant="elevated"
              color="primary"
              elevation="2"
              class="mr-2"
              @click="filtrosVisibles = true"
          >
            <v-icon size="18">mdi-filter-outline</v-icon>
          </v-btn>

          <div class="mr-6" style="min-width: 220px;">
            <h1 class="text-h4 font-weight-bold">Catálogo</h1>
            <p class="text-subtitle-1 text-grey-darken-1 mb-0">
              Mostrando
              <strong class="text-primary">{{ cochesFiltrados.length }}</strong>
              vehículos
            </p>
          </div>

          <div class="flex-grow-1">
            <SelectorCategoria
                :categoria-activa="categoriaActiva"
                @categoria-seleccionada="onCategoriaSeleccionada"
            />
          </div>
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
    </main>

  </div>
</template>

<style scoped>
.catalogo-layout {
  display: flex;
  align-items: flex-start;
  min-height: calc(100vh - 64px - 150px);
  position: relative;
}
.filtros-aside {
  width: 300px;
  flex-shrink: 0;
  position: sticky;
  top: 65px;
  transition: all 0.3s ease;
  z-index: 10;
}
.catalogo-main {
  flex: 1;
  min-width: 0;
}
.gap-header { gap: 16px; }
</style>