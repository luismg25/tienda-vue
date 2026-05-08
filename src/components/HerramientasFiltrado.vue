<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  marcas: {
    type: Array,
    default: () => []
  },
  precioMaximoGlobal: {
    type: Number,
    default: 200000
  }
})

const emit = defineEmits(['filtros-cambiados'])

// Tipos de motor agrupados por etiqueta
const GRUPOS_MOTOR = [
  { label: 'Eléctrico',  valores: ['Eléctrico'] },
  { label: 'Híbrido',    valores: ['Híbrido', 'Híbrido Enchufable'] },
  { label: 'Combustión', valores: ['Gasolina', 'Diésel', 'Gasolina MHEV'] },
]

const COLORES_DISPONIBLES = ['Amarillo', 'Azul', 'Blanco', 'Gris', 'Negro', 'Rojo', 'Verde']

// Color visual para cada chip
const COLOR_MAP = {
  Amarillo: '#F9A825',
  Azul:     '#1E88E5',
  Blanco:   '#EEEEEE',
  Gris:     '#757575',
  Negro:    '#212121',
  Rojo:     '#E53935',
  Verde:    '#43A047',
}

// Estado interno
const searchQuery      = ref('')
const marcaSelected    = ref('Todas')
const precioMaximo     = ref(props.precioMaximoGlobal)
const ordenSelected    = ref('ninguno')
const motoresActivos   = ref(GRUPOS_MOTOR.map(g => g.label))     // todos marcados
const coloresActivos   = ref([...COLORES_DISPONIBLES])            // todos marcados

const opcionesOrden = [
  { title: 'Sin ordenar',           value: 'ninguno'   },
  { title: 'Precio: menor a mayor', value: 'precioAsc' },
  { title: 'Precio: mayor a menor', value: 'precioDesc'},
  { title: 'Año: más reciente',     value: 'añoDesc'   },
  { title: 'Año: más antiguo',      value: 'añoAsc'    },
]

watch(
    [searchQuery, marcaSelected, precioMaximo, ordenSelected, motoresActivos, coloresActivos],
    () => {
      // Expandir etiquetas de motor a los valores reales del JSON
      const valoresMotor = GRUPOS_MOTOR
          .filter(g => motoresActivos.value.includes(g.label))
          .flatMap(g => g.valores)

      emit('filtros-cambiados', {
        searchQuery:   searchQuery.value,
        marca:         marcaSelected.value,
        precioMaximo:  precioMaximo.value,
        orden:         ordenSelected.value,
        motores:       valoresMotor,
        colores:       [...coloresActivos.value],
      })
    },
    { deep: true }
)

function limpiar() {
  searchQuery.value    = ''
  marcaSelected.value  = 'Todas'
  precioMaximo.value   = props.precioMaximoGlobal
  ordenSelected.value  = 'ninguno'
  motoresActivos.value = GRUPOS_MOTOR.map(g => g.label)
  coloresActivos.value = [...COLORES_DISPONIBLES]
}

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
    />

    <!-- Filtro por marca -->
    <v-select
        v-model="marcaSelected"
        :items="['Todas', ...marcas]"
        label="Marca"
        variant="outlined"
        density="comfortable"
        class="mb-4"
    />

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
    />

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
    />

    <!-- Tipo de motor -->
    <div class="text-subtitle-2 text-grey-darken-2 mb-2">Tipo de motor</div>
    <div class="d-flex flex-column mb-6">
      <v-checkbox
          v-for="grupo in GRUPOS_MOTOR"
          :key="grupo.label"
          v-model="motoresActivos"
          :label="grupo.label"
          :value="grupo.label"
          density="compact"
          hide-details
          color="primary"
      />
    </div>

    <!-- Color -->
    <div class="text-subtitle-2 text-grey-darken-2 mb-3">Color</div>
    <div class="d-flex flex-wrap ga-2 mb-6">
      <div
          v-for="color in COLORES_DISPONIBLES"
          :key="color"
          class="color-chip"
          :class="{ 'color-chip--active': coloresActivos.includes(color) }"
          :style="{ backgroundColor: COLOR_MAP[color] }"
          :title="color"
          @click="
          coloresActivos.includes(color)
            ? coloresActivos.splice(coloresActivos.indexOf(color), 1)
            : coloresActivos.push(color)
        "
      >
        <v-icon v-if="coloresActivos.includes(color)" size="16" :color="color === 'Blanco' || color === 'Amarillo' ? 'black' : 'white'">
          mdi-check
        </v-icon>
      </div>
    </div>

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

<style scoped>
.ga-2 { gap: 8px; }

.color-chip {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s, border-color 0.15s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.3);
}
.color-chip:hover {
  transform: scale(1.15);
}
.color-chip--active {
  border-color: #1565C0;
}
</style>