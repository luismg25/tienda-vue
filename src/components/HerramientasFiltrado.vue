<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  marcas: {
    type: Array,
    default: () => []
  },
  precioMaximoGlobal: {
    type: Number,
    default: 150000
  },
  mostrarOrdenNivel: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['filtros-cambiados'])

const GRUPOS_MOTOR = [
  { label: 'Eléctrico',  valores: ['Eléctrico'] },
  { label: 'Híbrido',    valores: ['Híbrido', 'Híbrido Enchufable'] },
  { label: 'Combustión', valores: ['Gasolina', 'Diésel', 'Gasolina MHEV'] },
]

const COLORES_DISPONIBLES = ['Amarillo', 'Azul', 'Blanco', 'Gris', 'Negro', 'Rojo', 'Verde']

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
const searchQuery    = ref('')
const marcaSelected  = ref('Todas')
const precioMaximo   = ref(props.precioMaximoGlobal)
const ordenSelected  = ref(props.mostrarOrdenNivel ? 'nivelDesc' : 'ninguno')
const motoresActivos = ref(GRUPOS_MOTOR.map(g => g.label))
const coloresActivos = ref(null)

const opcionesOrdenBase = [
  { title: 'Precio: menor a mayor', value: 'precioAsc'  },
  { title: 'Precio: mayor a menor', value: 'precioDesc' },
  { title: 'Año: más reciente',     value: 'añoDesc'    },
  { title: 'Año: más antiguo',      value: 'añoAsc'     },
]

const opcionesOrdenNivel = [
  { title: 'Valoración: mayor a menor', value: 'nivelDesc' },
  { title: 'Valoración: menor a mayor', value: 'nivelAsc'  },
  ...opcionesOrdenBase
]

const opcionesOrdenCatalogo = [
  { title: 'Sin ordenar', value: 'ninguno' },
  ...opcionesOrdenBase
]

const opcionesOrden = props.mostrarOrdenNivel ? opcionesOrdenNivel : opcionesOrdenCatalogo

// Colores
function toggleColor(color) {
  if (coloresActivos.value === null) {
    coloresActivos.value = [color]
  } else if (coloresActivos.value.includes(color)) {
    const nuevos = coloresActivos.value.filter(c => c !== color)
    coloresActivos.value = nuevos.length === 0 ? null : nuevos
  } else {
    coloresActivos.value = [...coloresActivos.value, color]
  }
}

function activarTodosColores() {
  coloresActivos.value = null
}

function isColorActivo(color) {
  return coloresActivos.value === null || coloresActivos.value.includes(color)
}

watch(
    [searchQuery, marcaSelected, precioMaximo, ordenSelected, motoresActivos, coloresActivos],
    () => {
      const valoresMotor = GRUPOS_MOTOR
          .filter(g => motoresActivos.value.includes(g.label))
          .flatMap(g => g.valores)

      emit('filtros-cambiados', {
        searchQuery:  searchQuery.value,
        marca:        marcaSelected.value,
        precioMaximo: precioMaximo.value,
        orden:        ordenSelected.value,
        motores:      valoresMotor,
        colores:      coloresActivos.value,
      })
    },
    { deep: true }
)

watch(() => props.precioMaximoGlobal, (nuevoMaximo) => {
  precioMaximo.value = nuevoMaximo
}, { immediate: true })

function limpiar() {
  searchQuery.value    = ''
  marcaSelected.value  = 'Todas'
  precioMaximo.value   = props.precioMaximoGlobal
  ordenSelected.value  = props.mostrarOrdenNivel ? 'nivelDesc' : 'ninguno'
  motoresActivos.value = GRUPOS_MOTOR.map(g => g.label)
  coloresActivos.value = null
}

defineExpose({ limpiar })
</script>

<template>
  <div>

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

    <!-- Tipo de motor -->
    <div class="text-subtitle-2 text-grey-darken-2 mb-1">Tipo de motor</div>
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
    <div class="color-grid mb-6">
      <!-- Colores -->
      <div
          v-for="color in COLORES_DISPONIBLES"
          :key="color"
          class="color-chip"
          :class="{ 'color-chip--active': isColorActivo(color), 'color-chip--dim': !isColorActivo(color) }"
          :style="{ backgroundColor: COLOR_MAP[color] }"
          :title="color"
          @click="toggleColor(color)"
      >
        <v-icon
            v-if="isColorActivo(color) && coloresActivos !== null"
            size="16"
            :color="color === 'Blanco' || color === 'Amarillo' ? 'black' : 'white'"
        >
          mdi-check
        </v-icon>
      </div>

      <!-- Opción "Todos" -->
      <div
          class="color-chip color-chip--todos"
          :class="{ 'color-chip--todos-active': coloresActivos === null }"
          title="Todos los colores"
          @click="activarTodosColores"
      >
        <v-icon size="18" :color="coloresActivos === null ? 'white' : 'grey-darken-1'">
          mdi-all-inclusive
        </v-icon>
      </div>
    </div>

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
.color-grid {
  display: grid;
  grid-template-columns: repeat(4, 36px);
  gap: 10px;
}
.color-chip {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s, border-color 0.15s, opacity 0.15s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.3);
}
.color-chip:hover {
  transform: scale(1.15);
}
.color-chip--active {
  border-color: #1565C0;
}
.color-chip--dim {
  opacity: 0.3;
}
.color-chip--todos {
  background-color: #ECEFF1;
}
.color-chip--todos-active {
  border-color: #1565C0;
  background-color: #1E88E5;
}
</style>