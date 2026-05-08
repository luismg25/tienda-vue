<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  // Categorías disponibles para el selector, el padre las pasa según su contexto
  categorias: {
    type: Array,
    default: () => ['Todos']
  },
  // Marcas disponibles para el selector, calculadas en el padre a partir de los datos
  marcas: {
    type: Array,
    default: () => []
  },
  // Precio máximo posible del conjunto de datos actual
  precioMaximoGlobal: {
    type: Number,
    default: 200000
  }
})

const emit = defineEmits(['filtros-cambiados'])

// Estado interno de los filtros
const searchQuery       = ref('')
const categoriaSelected = ref('Todos')
const marcaSelected     = ref('Todas')
const precioMaximo      = ref(props.precioMaximoGlobal)
const ordenSelected     = ref('ninguno')

const opcionesOrden = [
  { title: 'Sin ordenar',     value: 'ninguno' },
  { title: 'Precio: menor a mayor', value: 'precioAsc' },
  { title: 'Precio: mayor a menor', value: 'precioDesc' },
]

// Cada vez que cambia cualquier filtro se emite el objeto completo al padre
watch(
    [searchQuery, categoriaSelected, marcaSelected, precioMaximo, ordenSelected],
    () => {
      emit('filtros-cambiados', {
        searchQuery:       searchQuery.value,
        categoria:         categoriaSelected.value,
        marca:             marcaSelected.value,
        precioMaximo:      precioMaximo.value,
        orden:             ordenSelected.value
      })
    }
)

// Permite al padre resetear los filtros llamando a esta función vía template ref
function limpiar() {
  searchQuery.value       = ''
  categoriaSelected.value = 'Todos'
  marcaSelected.value     = 'Todas'
  precioMaximo.value      = props.precioMaximoGlobal
  ordenSelected.value     = 'ninguno'
}

// Se expone para que el padre pueda llamarlo con ref del componente
defineExpose({ limpiar })
</script>

<template>
  <div>
    <h3 class="text-h6 font-weight-bold mb-6 d-flex align-center">
      <v-icon start color="primary">mdi-filter-variant</v-icon>
      Filtros
    </h3>

    <!-- Búsqueda por texto -->
    <v-text-field
        v-model="searchQuery"
        label="Buscar marca o modelo"
        prepend-inner-icon="mdi-magnify"
        variant="outlined"
        density="comfortable"
        class="mb-4"
        clearable
    ></v-text-field>

    <!-- Filtro por categoría -->
    <v-select
        v-model="categoriaSelected"
        :items="categorias"
        label="Categoría"
        variant="outlined"
        density="comfortable"
        class="mb-4"
    ></v-select>

    <!-- Filtro por marca -->
    <v-select
        v-model="marcaSelected"
        :items="['Todas', ...marcas]"
        label="Marca"
        variant="outlined"
        density="comfortable"
        class="mb-4"
    ></v-select>

    <!-- Filtro por precio máximo -->
    <div class="mb-2">
      <span class="text-subtitle-2 text-grey-darken-2">Precio base máximo: </span>
      <span class="font-weight-bold text-primary">{{ precioMaximo.toLocaleString() }} €</span>
    </div>
    <v-slider
        v-model="precioMaximo"
        :min="0"
        :max="precioMaximoGlobal"
        step="5000"
        color="primary"
        hide-details
        class="mb-6"
    ></v-slider>

    <!-- Ordenación -->
    <v-select
        v-model="ordenSelected"
        :items="opcionesOrden"
        item-title="title"
        item-value="value"
        label="Ordenar por"
        variant="outlined"
        density="comfortable"
        class="mb-6"
    ></v-select>

    <!-- Limpiar filtros -->
    <v-btn
        block
        color="blue-grey-lighten-4"
        variant="flat"
        class="font-weight-bold"
        @click="limpiar"
    >
      Limpiar filtros
    </v-btn>
  </div>
</template>