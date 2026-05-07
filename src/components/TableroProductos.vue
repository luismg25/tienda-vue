<script setup>
import TarjetaProducto from '@/components/TarjetaProducto.vue'

// Recibe los coches filtrados
defineProps({
  coches: {
    type: Array,
    required: true
  }
})

// Emite el evento de favorito
const emit = defineEmits(['añadir-favorito'])
</script>

<template>
  <!-- Tablero de productos -->
  <div v-if="coches.length > 0" class="d-flex flex-wrap justify-center ga-6">
    <TarjetaProducto
        v-for="coche in coches"
        :key="coche.id"
        :coche="coche"
        @añadir-favorito="emit('añadir-favorito', $event)"
    />
  </div>

  <!-- Mensaje sin resultados -->
  <v-sheet v-else class="text-center py-16 bg-transparent d-flex flex-column align-center">
    <v-icon size="80" color="grey-lighten-1" class="mb-4">mdi-car-off</v-icon>
    <h3 class="text-h5 font-weight-bold text-grey-darken-2">No hay vehículos disponibles</h3>
    <p class="text-grey text-h6 mt-2">Prueba a ajustar los filtros para encontrar otros modelos.</p>
  </v-sheet>
</template>

<style scoped>
.ga-6 {
  gap: 24px;
}
</style>