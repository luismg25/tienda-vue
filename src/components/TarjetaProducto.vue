<script setup>
import { computed } from 'vue'
import { useFavoritosStore } from '@/stores/favoritos'

const props = defineProps({
  coche: {
    type: Object,
    required: true
  }
})

const store = useFavoritosStore()

const precioConIva = computed(() => {
  const total = props.coche.precio * 1.21
  return total.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
})

const precioFinanciado = computed(() => {
  const conDescuento = props.coche.precio * 0.90
  return conDescuento.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
})

function toggleFavorito() {
  if (store.esFavorito(props.coche.id)) {
    store.eliminar(props.coche.id)
  } else {
    store.añadir(props.coche)
  }
}
</script>

<template>
  <v-card class="product-card d-flex flex-column h-100">

    <v-img :src="coche.imagen" height="200" contain class="bg-white"></v-img>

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

      <div class="mt-4">
        <div class="text-h5 font-weight-bold text-primary">
          {{ precioConIva }}
          <span class="text-caption text-grey font-weight-regular">(IVA incl.)</span>
        </div>
        <div class="text-body-2 text-green-darken-2 font-weight-medium mt-1">
          <v-icon size="16" start>mdi-brightness-percent</v-icon>
          Desde {{ precioFinanciado }} financiando
        </div>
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
          :color="store.esFavorito(coche.id) ? 'error' : 'primary'"
          variant="elevated"
          :prepend-icon="store.esFavorito(coche.id) ? 'mdi-heart-remove-outline' : 'mdi-heart-outline'"
          @click="toggleFavorito"
      >
        {{ store.esFavorito(coche.id) ? 'Quitar' : 'Favoritos' }}
      </v-btn>
    </v-card-actions>

  </v-card>
</template>

<style scoped>
.product-card {
  width: 300px;
  min-height: 460px;
  transition: transform 0.2s;
}
.product-card:hover {
  transform: translateY(-5px);
}
.border-top {
  border-top: 1px solid #eeeeee;
}
.ga-3 {
  gap: 12px;
}
</style>