<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getProductById } from '@/services/productService'
import { useFavoritosStore } from '@/stores/favoritos'
import PopupNivel from '@/components/PopupNivel.vue'

const route = useRoute()
const store = useFavoritosStore()
const coche = ref(null)
const cargando = ref(true)
const popupVisible = ref(false)

onMounted(async () => {
  const id = parseInt(route.params.id)
  coche.value = await getProductById(id)
  cargando.value = false
})

const precioConIva = computed(() => {
  if (!coche.value) return ''
  return (coche.value.precio * 1.21).toLocaleString('es-ES', {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0
  })
})

const precioFinanciado = computed(() => {
  if (!coche.value) return ''
  return (coche.value.precio * 0.90).toLocaleString('es-ES', {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0
  })
})

const esFavorito = computed(() => coche.value ? store.esFavorito(coche.value.id) : false)

function handleFavorito() {
  if (esFavorito.value) {
    store.eliminar(coche.value.id)
  } else {
    popupVisible.value = true
  }
}

function onConfirmar({ coche: c, nivel }) {
  store.añadir(c, nivel)
  popupVisible.value = false
}

function onCancelar() {
  popupVisible.value = false
}
</script>

<template>
  <v-container class="py-8">

    <PopupNivel
        :coche="popupVisible ? coche : null"
        @confirmar="onConfirmar"
        @cancelar="onCancelar"
    />

    <v-btn to="/catalogo" variant="text" prepend-icon="mdi-arrow-left" class="mb-6">
      Volver al catálogo
    </v-btn>

    <div v-if="cargando" class="d-flex justify-center py-16">
      <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
    </div>

    <template v-else-if="coche">
      <v-row>

        <v-col cols="12" md="6">
          <v-img
              :src="coche.imagen || '/imgs/no-image.jpg'"
              height="400"
              contain
              class="rounded-lg elevation-2 bg-grey-lighten-3"
          ></v-img>
        </v-col>

        <v-col cols="12" md="6">
          <div class="text-overline text-primary mb-1">{{ coche.categoria || '—' }}</div>
          <h1 class="text-h3 font-weight-bold mb-3">{{ coche.marca }} {{ coche.modelo }}</h1>

          <div class="mb-6">
            <div class="text-h4 text-primary font-weight-black">
              {{ precioConIva }}
              <span class="text-caption text-grey font-weight-regular">(IVA incluido)</span>
            </div>
            <div class="text-body-1 text-green-darken-2 font-weight-medium mt-1">
              <v-icon size="18" start>mdi-brightness-percent</v-icon>
              Desde {{ precioFinanciado }} financiando (10% dto.)
            </div>
          </div>

          <v-card variant="outlined" class="mb-6">
            <v-card-title class="text-subtitle-1 font-weight-bold bg-grey-lighten-4 pa-3">
              <v-icon start>mdi-clipboard-list-outline</v-icon>
              Ficha técnica
            </v-card-title>
            <v-divider></v-divider>
            <v-list density="compact">
              <v-list-item>
                <template #prepend><v-icon color="primary" size="20">mdi-engine-outline</v-icon></template>
                <v-list-item-title>Motor</v-list-item-title>
                <template #append><span class="text-body-2 font-weight-medium">{{ coche.motor || '—' }}</span></template>
              </v-list-item>
              <v-divider></v-divider>
              <v-list-item>
                <template #prepend><v-icon color="primary" size="20">mdi-calendar-outline</v-icon></template>
                <v-list-item-title>Año de fabricación</v-list-item-title>
                <template #append><span class="text-body-2 font-weight-medium">{{ coche.año_fabricacion || '—' }}</span></template>
              </v-list-item>
              <v-divider></v-divider>
              <v-list-item>
                <template #prepend><v-icon color="primary" size="20">mdi-palette-outline</v-icon></template>
                <v-list-item-title>Color</v-list-item-title>
                <template #append><span class="text-body-2 font-weight-medium">{{ coche.color || '—' }}</span></template>
              </v-list-item>
              <v-divider></v-divider>
              <v-list-item>
                <template #prepend><v-icon color="primary" size="20">mdi-car-door</v-icon></template>
                <v-list-item-title>Número de puertas</v-list-item-title>
                <template #append><span class="text-body-2 font-weight-medium">{{ coche.num_puertas || '—' }}</span></template>
              </v-list-item>
              <v-divider></v-divider>
              <v-list-item>
                <template #prepend><v-icon color="primary" size="20">mdi-ruler</v-icon></template>
                <v-list-item-title>Dimensiones</v-list-item-title>
                <template #append><span class="text-body-2 font-weight-medium">{{ coche.dimensiones || '—' }}</span></template>
              </v-list-item>
            </v-list>
          </v-card>

          <div class="d-flex ga-3">
            <v-btn
                :color="esFavorito ? 'error' : 'primary'"
                variant="elevated"
                :prepend-icon="esFavorito ? 'mdi-heart-remove-outline' : 'mdi-heart-outline'"
                size="large"
                @click="handleFavorito"
            >
              {{ esFavorito ? 'Quitar de favoritos' : 'Añadir a favoritos' }}
            </v-btn>
            <v-btn
                color="success"
                variant="elevated"
                prepend-icon="mdi-cart-outline"
                size="large"
            >
              Reservar
            </v-btn>
          </div>

        </v-col>
      </v-row>
    </template>

    <v-alert v-else type="error" variant="tonal" class="mt-10">
      <v-alert-title>Vehículo no encontrado</v-alert-title>
      No se ha encontrado ningún vehículo con ese identificador.
    </v-alert>

  </v-container>
</template>

<style scoped>
.ga-3 { gap: 12px; }
</style>