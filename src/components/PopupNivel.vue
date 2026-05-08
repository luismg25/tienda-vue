<script setup>
import { ref } from 'vue'

const props = defineProps({
  coche: { type: Object, default: null }
})

const emit = defineEmits(['confirmar', 'cancelar'])

const nivel = ref(3)

function confirmar() {
  emit('confirmar', { coche: props.coche, nivel: nivel.value })
  nivel.value = 3
}

function cancelar() {
  nivel.value = 3
  emit('cancelar')
}
</script>

<template>
  <v-dialog :model-value="!!coche" max-width="340" persistent>
    <v-card rounded="xl" class="pa-2">
      <v-card-title class="text-subtitle-1 font-weight-bold pt-4 px-5">
        Añadir a favoritos
      </v-card-title>

      <v-card-text class="px-5 pb-2">
        <div class="d-flex align-center ga-3 mb-5">
          <div v-if="coche">
            <div class="text-overline text-primary" style="line-height:1.2">{{ coche.categoria }}</div>
            <div class="text-body-1 font-weight-bold">{{ coche.marca }} {{ coche.modelo }}</div>
          </div>
        </div>

        <div class="text-body-2 text-grey-darken-1 mb-2">¿Qué valoración le das?</div>
        <v-rating
            v-model="nivel"
            color="amber"
            active-color="amber-darken-2"
            length="5"
            size="36"
            class="mb-1"
        ></v-rating>
      </v-card-text>

      <v-card-actions class="px-5 pb-4 ga-2">
        <v-btn
            variant="outlined"
            color="grey-darken-1"
            class="flex-grow-1"
            @click="cancelar"
        >
          Cancelar
        </v-btn>
        <v-btn
            variant="elevated"
            color="primary"
            class="flex-grow-1"
            @click="confirmar"
        >
          Añadir
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>