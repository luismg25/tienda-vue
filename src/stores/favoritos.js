import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFavoritosStore = defineStore('favoritos', () => {
    const favoritos = ref([])

    function añadir(coche, nivel = 3) {
        if (!favoritos.value.find(f => f.id === coche.id)) {
            favoritos.value.push({ ...coche, nivel })
        }
    }

    function eliminar(id) {
        favoritos.value = favoritos.value.filter(f => f.id !== id)
    }

    function esFavorito(id) {
        return favoritos.value.some(f => f.id === id)
    }

    function setNivel(id, nivel) {
        const f = favoritos.value.find(f => f.id === id)
        if (f) f.nivel = nivel
    }

    return { favoritos, añadir, eliminar, esFavorito, setNivel }
})