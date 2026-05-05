<script setup>
import { computed } from 'vue'

const props = defineProps({
  coche: {
    type: Object,
    required: true
  }
})

// Los dos campos calculados
const precioConIva = computed(() => {
  const total = props.coche.precio * 1.21
  return total.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
})

const precioFinanciado = computed(() => {
  const conDescuento = props.coche.precio * 0.90
  return conDescuento.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
})
</script>

<template>
  <v-card class="product-card d-flex flex-column shadow-sm h-100">
    <v-img
        :src="coche.imagen"
        height="200"
        contain
        class="bg-grey-lighten-3"
    ></v-img>

    <v-card-item class="pb-2">
      <div class="text-overline text-primary mb-1">{{ coche.categoria }}</div>
      <v-card-title class="text-h6 pb-0">{{ coche.marca }} {{ coche.modelo }}</v-card-title>

      <!-- Información -->
      <div class="d-flex align-center mt-3 mb-1">
        <v-chip size="small" color="blue-grey" variant="flat" class="mr-2">
          <v-icon start size="16">mdi-engine-outline</v-icon>
          {{ coche.motor }}
        </v-chip>
        <v-chip size="small" color="grey-darken-2" variant="outlined">
          {{ coche.año_fabricacion }}
        </v-chip>
      </div>

      <!-- Precios -->
      <div class="mt-4">
        <div class="text-h5 font-weight-bold text-primary">
          {{ precioConIva }} <span class="text-caption text-grey font-weight-regular">(IVA incl.)</span>
        </div>
        <div class="text-body-2 text-green-darken-2 font-weight-medium mt-1">
          <v-icon size="16" start>mdi-brightness-percent</v-icon>
          Desde {{ precioFinanciado }} financiando
        </div>
      </div>
    </v-card-item>

    <v-spacer></v-spacer>

    <v-card-actions class="pa-4 border-top">
      <!-- Este botón no hace nada aún -->
      <v-btn color="primary" variant="elevated" prepend-icon="mdi-heart-outline" block>
        Añadir a Favoritos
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
.shadow-sm {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
}
.border-top {
  border-top: 1px solid #eeeeee;
}
</style>