<script setup>
import { computed, ref } from 'vue'
import { useFavoritosStore } from '@/stores/favoritos'

const store = useFavoritosStore()

const orden = ref('nivelDesc')

const opcionesOrden = [
  { title: 'Nivel: mayor a menor', value: 'nivelDesc' },
  { title: 'Nivel: menor a mayor', value: 'nivelAsc'  },
  { title: 'Precio: menor a mayor', value: 'precioAsc' },
  { title: 'Precio: mayor a menor', value: 'precioDesc'},
]

const favoritosOrdenados = computed(() => {
  const lista = [...store.favoritos]
  if (orden.value === 'nivelDesc')  lista.sort((a, b) => b.nivel - a.nivel)
  if (orden.value === 'nivelAsc')   lista.sort((a, b) => a.nivel - b.nivel)
  if (orden.value === 'precioAsc')  lista.sort((a, b) => a.precio - b.precio)
  if (orden.value === 'precioDesc') lista.sort((a, b) => b.precio - a.precio)
  return lista
})

function precioConIva(precio) {
  return (precio * 1.21).toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
}
</script>

<template>
  <v-container class="py-8">

    <div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">Mis Favoritos</h1>
        <p class="text-subtitle-1 text-grey-darken-1 mb-0">
          <strong class="text-primary">{{ store.favoritos.length }}</strong> vehículos guardados
        </p>
      </div>
      <div class="d-flex align-center gap-4">
        <v-select
            v-model="orden"
            :items="opcionesOrden"
            item-title="title"
            item-value="value"
            label="Ordenar por"
            variant="outlined"
            density="comfortable"
            hide-details
            style="min-width: 220px"
        />
        <v-btn to="/catalogo" prepend-icon="mdi-arrow-left" variant="tonal" color="primary">
          Ir al catálogo
        </v-btn>
      </div>
    </div>

    <v-divider class="mb-8"></v-divider>

    <!-- Sin favoritos -->
    <v-sheet v-if="store.favoritos.length === 0" class="text-center py-16 bg-transparent d-flex flex-column align-center">
      <v-icon size="80" color="grey-lighten-1" class="mb-4">mdi-heart-off-outline</v-icon>
      <h3 class="text-h5 font-weight-bold text-grey-darken-2">No tienes favoritos aún</h3>
      <p class="text-grey text-h6 mt-2">Añade vehículos desde el catálogo.</p>
      <v-btn to="/catalogo" color="primary" class="mt-6" prepend-icon="mdi-car-multiple">
        Ver catálogo
      </v-btn>
    </v-sheet>

    <!-- Favoritos -->
    <div v-else class="d-flex flex-wrap justify-center ga-6">
      <v-card
          v-for="coche in favoritosOrdenados"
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

          <!-- Selector de nivel -->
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

  </v-container>
</template>

<style scoped>
.favorito-card {
  width: 300px;
  min-height: 460px;
  transition: transform 0.2s;
}
.favorito-card:hover {
  transform: translateY(-5px);
}
.border-top {
  border-top: 1px solid #eeeeee;
}
.ga-6 { gap: 24px; }
.ga-3 { gap: 12px; }
.gap-4 { gap: 16px; }
</style>