<script setup>
// Vista estática de información del comercio
</script>

<template>
  <v-container fluid class="pa-0">

    <!-- HERO -->
    <v-sheet color="blue-grey-darken-3" class="text-center py-14 px-4">
      <v-icon size="64" color="green-accent-2" class="mb-4">mdi-car-sports</v-icon>
      <h1 class="text-h3 font-weight-bold text-white mb-3">
        Auto<span class="text-vue-highlight">Vue</span>
      </h1>
      <p class="text-h6 text-grey-lighten-2">Tu concesionario digital de confianza</p>
    </v-sheet>

    <v-container class="py-12" style="max-width: 900px;">

      <!-- SOBRE NOSOTROS -->
      <v-row class="mb-10">
        <v-col cols="12">
          <h2 class="text-h4 font-weight-bold mb-4">Sobre nosotros</h2>
          <v-divider class="mb-6"></v-divider>
          <p class="text-body-1 text-grey-darken-2" style="line-height: 1.8;">
            AutoVue es un concesionario digital especializado en la venta de vehículos nuevos de todas las categorías:
            compactos, SUVs, deportivos y todoterrenos. Nacimos con la misión de simplificar la compra de un coche,
            poniendo a disposición del cliente toda la información necesaria desde cualquier dispositivo, sin presiones
            y con total transparencia en precios y condiciones de financiación.
          </p>
          <p class="text-body-1 text-grey-darken-2 mt-4" style="line-height: 1.8;">
            Contamos con acuerdos directos con las principales marcas del mercado: Volkswagen, Toyota, Seat, Honda,
            Renault, Hyundai, Tesla, Nissan, Peugeot, Kia, Porsche, Ford, Mazda, Audi y BMW, lo que nos permite
            ofrecer los mejores precios y condiciones de entrega.
          </p>
        </v-col>
      </v-row>

      <!-- DATOS DE CONTACTO -->
      <h2 class="text-h4 font-weight-bold mb-4">Contacto</h2>
      <v-divider class="mb-6"></v-divider>
      <v-row class="mb-10" dense>
        <v-col cols="12" sm="6" md="3" v-for="item in contactInfo" :key="item.label">
          <v-card variant="tonal" color="blue-grey" class="pa-4 text-center h-100">
            <v-icon size="36" color="primary" class="mb-3">{{ item.icon }}</v-icon>
            <div class="text-subtitle-2 text-grey-darken-1 mb-1">{{ item.label }}</div>
            <div class="text-body-1 font-weight-medium">{{ item.value }}</div>
          </v-card>
        </v-col>
      </v-row>

      <!-- HORARIOS -->
      <h2 class="text-h4 font-weight-bold mb-4">Horario de atención</h2>
      <v-divider class="mb-6"></v-divider>
      <v-row class="mb-10">
        <v-col cols="12" md="6">
          <v-list lines="one" class="bg-transparent">
            <v-list-item v-for="h in horarios" :key="h.dia" class="px-0">
              <template #prepend>
                <v-icon color="primary" size="20" class="mr-3">mdi-clock-outline</v-icon>
              </template>
              <v-list-item-title class="font-weight-medium">{{ h.dia }}</v-list-item-title>
              <template #append>
                <span class="text-body-2 text-grey-darken-1">{{ h.horas }}</span>
              </template>
            </v-list-item>
          </v-list>
        </v-col>
        <v-col cols="12" md="6" class="d-flex align-center justify-center">
          <v-sheet rounded="lg" color="blue-grey-lighten-5" class="pa-6 text-center w-100">
            <v-icon size="48" color="green-darken-1" class="mb-3">mdi-headset</v-icon>
            <div class="text-h6 font-weight-bold mb-1">Atención online 24/7</div>
            <div class="text-body-2 text-grey-darken-1">
              Nuestro chat y formulario de contacto están disponibles en todo momento para resolver tus dudas.
            </div>
          </v-sheet>
        </v-col>
      </v-row>

      <!-- CTA -->
      <v-sheet rounded="xl" color="blue-grey-darken-2" class="pa-10 text-center">
        <h3 class="text-h5 font-weight-bold text-white mb-3">¿Listo para encontrar tu coche ideal?</h3>
        <p class="text-grey-lighten-2 mb-6">Explora nuestro catálogo completo y añade tus favoritos.</p>
        <v-btn color="primary" size="large" to="/catalogo" prepend-icon="mdi-car-multiple">
          Ver catálogo
        </v-btn>
      </v-sheet>

    </v-container>
  </v-container>
</template>

<script>
// Datos estáticos del comercio
export default {
  data() {
    return {
      contactInfo: [
        { label: 'Dirección',  value: 'Calle Gran Vía 45, Madrid', icon: 'mdi-map-marker-outline' },
        { label: 'Teléfono',   value: '+34 910 123 456',           icon: 'mdi-phone-outline'       },
        { label: 'Email',      value: 'info@autovue.es',           icon: 'mdi-email-outline'       },
        { label: 'Web',        value: 'www.autovue.es',            icon: 'mdi-web'                 },
      ],
      horarios: [
        { dia: 'Lunes – Viernes', horas: '09:00 – 20:00' },
        { dia: 'Sábado',          horas: '10:00 – 14:00' },
        { dia: 'Domingo',         horas: 'Cerrado'        },
      ],
    }
  }
}
</script>

<style scoped>
.text-vue-highlight {
  color: #42b883;
}
</style>