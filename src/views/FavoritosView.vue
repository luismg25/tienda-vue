<script setup>
import { ref, computed } from 'vue'
import { useFavoritosStore } from '@/stores/favoritos'
import SelectorCategoria    from '@/components/SelectorCategoria.vue'
import HerramientasFiltrado from '@/components/HerramientasFiltrado.vue'

const store = useFavoritosStore()

const filtrosVisibles = ref(true)
const categoriaActiva = ref(null)

const filtrosActivos = ref({
  searchQuery:  '',
  marca:        'Todas',
  precioMaximo: 150000,
  orden:        'nivelDesc',
  motores:      [],
  colores:      null,
})

const marcas = computed(() =>
    [...new Set(store.favoritos.map(f => f.marca))].sort()
)

const precioMaximoGlobal = computed(() => {
  const maxCoches = Math.max(...store.favoritos.map(c => c.precio), 0)
  return Math.min(maxCoches, 150000)
})

function onFiltrosCambiados(nuevosFiltros) {
  filtrosActivos.value = nuevosFiltros
}

function onCategoriaSeleccionada(nombre) {
  categoriaActiva.value = categoriaActiva.value === nombre ? null : nombre
}

function precioConIva(precio) {
  return (precio * 1.21).toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
}

const favoritosFiltrados = computed(() => {
  let result = [...store.favoritos]

  if (categoriaActiva.value) {
    result = result.filter(f => f.categoria === categoriaActiva.value)
  }
  if (filtrosActivos.value.marca !== 'Todas') {
    result = result.filter(f => f.marca === filtrosActivos.value.marca)
  }
  if (filtrosActivos.value.searchQuery) {
    const q = filtrosActivos.value.searchQuery.toLowerCase()
    result = result.filter(f =>
        f.marca.toLowerCase().includes(q) || f.modelo.toLowerCase().includes(q)
    )
  }
  result = result.filter(f => f.precio <= filtrosActivos.value.precioMaximo)
  if (filtrosActivos.value.motores?.length) {
    result = result.filter(f => filtrosActivos.value.motores.includes(f.motor))
  }
  if (filtrosActivos.value.colores?.length) {
    result = result.filter(f => filtrosActivos.value.colores.includes(f.color))
  }

  const ord = filtrosActivos.value.orden
  if (ord === 'nivelDesc')  result.sort((a, b) => b.nivel - a.nivel)
  if (ord === 'nivelAsc')   result.sort((a, b) => a.nivel - b.nivel)
  if (ord === 'precioAsc')  result.sort((a, b) => a.precio - b.precio)
  if (ord === 'precioDesc') result.sort((a, b) => b.precio - a.precio)
  if (ord === 'añoDesc')    result.sort((a, b) => b.año_fabricacion - a.año_fabricacion)
  if (ord === 'añoAsc')     result.sort((a, b) => a.año_fabricacion - b.año_fabricacion)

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
            :precio-maximo-global="precioMaximoGlobal || 150000"
            :mostrar-orden-nivel="true"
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
            <h1 class="text-h4 font-weight-bold">Mis Favoritos</h1>
            <p class="text-subtitle-1 text-grey-darken-1 mb-0">
              <strong class="text-primary">{{ favoritosFiltrados.length }}</strong> vehículos guardados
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

        <!-- Sin favoritos -->
        <v-sheet
            v-if="store.favoritos.length === 0"
            class="text-center py-16 bg-transparent d-flex flex-column align-center"
        >
          <v-icon size="80" color="grey-lighten-1" class="mb-4">mdi-heart-off-outline</v-icon>
          <h3 class="text-h5 font-weight-bold text-grey-darken-2">No tienes favoritos aún</h3>
          <p class="text-grey text-h6 mt-2">Añade vehículos desde el catálogo.</p>
          <v-btn to="/catalogo" color="primary" class="mt-6" prepend-icon="mdi-car-multiple">
            Ver catálogo
          </v-btn>
        </v-sheet>

        <!-- Sin resultados (tras filtrar) -->
        <template v-else>
          <v-sheet
              v-if="favoritosFiltrados.length === 0"
              class="text-center py-16 bg-transparent d-flex flex-column align-center"
          >
            <v-icon size="80" color="grey-lighten-1" class="mb-4">mdi-heart-search</v-icon>
            <h3 class="text-h5 font-weight-bold text-grey-darken-2">Sin resultados</h3>
            <p class="text-grey text-h6 mt-2">Prueba a ajustar los filtros.</p>
          </v-sheet>

          <!-- Tarjetas favoritos -->
          <div v-else class="d-flex flex-wrap justify-center ga-6">
            <v-card
                v-for="coche in favoritosFiltrados"
                :key="coche.id"
                class="favorito-card d-flex flex-column"
            >
              <v-img :src="coche.imagen" height="180" contain class="bg-white"></v-img>

              <v-card-item class="pb-2">
                <div class="text-overline text-primary mb-1">{{ coche.categoria }}</div>
                <v-card-title class="text-h6 pb-0">{{ coche.marca }} {{ coche.modelo }}</v-card-title>

                <div class="d-flex align-center mt-3 mb-1">
                  <v-chip size="small" color="blue-grey" variant="flat" class="mr-2">
                    <v-icon start size="16">mdi-engine-outline</v-icon>
                    {{ coche.motor }}
                  </v-chip>
                  <v-chip size="small" color="grey-darken-2" variant="outlined">
                    {{ coche.año_fabricacion }}
                  </v-chip>
                </div>

                <div class="text-h6 font-weight-bold text-primary mt-3">
                  {{ precioConIva(coche.precio) }}
                  <span class="text-caption text-grey font-weight-regular">(IVA incl.)</span>
                </div>

                <div class="mt-3">
                  <div class="text-caption text-grey-darken-1 mb-1">Mi valoración</div>
                  <v-rating
                      :model-value="coche.nivel"
                      @update:model-value="store.setNivel(coche.id, $event)"
                      color="amber"
                      active-color="amber-darken-2"
                      density="compact"
                      length="5"
                  ></v-rating>
                </div>
              </v-card-item>

              <v-spacer></v-spacer>

              <v-card-actions class="justify-center pa-4 border-top ga-3">
                <v-btn
                    color="blue-grey"
                    variant="outlined"
                    prepend-icon="mdi-eye-outline"
                    :to="`/catalogo/${coche.id}`"
                >
                  Ver detalle
                </v-btn>
                <v-btn
                    color="error"
                    variant="elevated"
                    prepend-icon="mdi-heart-remove-outline"
                    @click="store.eliminar(coche.id)"
                >
                  Eliminar
                </v-btn>
              </v-card-actions>
            </v-card>
          </div>

          <!-- Enlace al catálogo -->
          <v-sheet class="text-center mt-12 py-8 bg-transparent d-flex flex-column align-center">
            <p class="text-grey-darken-1 text-body-1 mb-4">¿Quieres añadir más vehículos?</p>
            <v-btn to="/catalogo" color="primary" variant="tonal" prepend-icon="mdi-car-multiple">
              Ver catálogo
            </v-btn>
          </v-sheet>
        </template>

      </div>
    </main>

  </div>
</template>

<style scoped>
.catalogo-layout {
  display: flex;
  align-items: flex-start;
  min-height: calc(100vh - 64px - 150px);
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
.ga-6 { gap: 24px; }
.ga-3 { gap: 12px; }
.border-top { border-top: 1px solid #eeeeee; }
.favorito-card {
  width: 300px;
  min-height: 460px;
  transition: transform 0.2s;
}
.favorito-card:hover {
  transform: translateY(-5px);
}
</style>