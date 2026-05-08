<script setup>
import { ref, onMounted } from 'vue'
import { getCategories } from '@/services/productService'

// Categoría seleccionada recibida del padre
const props = defineProps({
  categoriaActiva: {
    type: String,
    default: null
  }
})

const emit = defineEmits(['categoria-seleccionada'])

const categorias = ref([])
const cargando   = ref(true)

onMounted(async () => {
  categorias.value = await getCategories()
  cargando.value   = false
})

// Emite el nombre de la categoría al componente padre
function seleccionar(nombreCategoria) {
  emit('categoria-seleccionada', nombreCategoria)
}
</script>

<template>
  <div>
    <div v-if="cargando" class="d-flex justify-center pa-4">
      <v-progress-circular indeterminate color="primary" size="32"></v-progress-circular>
    </div>

    <div v-else class="d-flex flex-wrap justify-center ga-6">
      <v-card
          v-for="cat in categorias"
          :key="cat.id"
          hover
          class="category-card pa-6 text-center d-flex flex-column align-center"
          :class="{ 'category-card--active': cat.nombre === categoriaActiva }"
          @click="seleccionar(cat.nombre)"
      >
        <v-icon size="64" color="primary" class="mb-4">{{ cat.icono }}</v-icon>
        <v-card-title class="text-h6 pa-0">{{ cat.nombre }}</v-card-title>
      </v-card>
    </div>
  </div>
</template>

<style scoped>
.category-card {
  width: 200px;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}
.category-card:hover {
  transform: translateY(-5px);
}

.category-card--active {
  border: 2px solid !important;
  box-shadow: 0 0 0 2px !important;
}
.ga-6 {
  gap: 24px;
}
</style>