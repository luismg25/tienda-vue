import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/catalogo', name: 'catalogo', component: CatalogoView },
        { path: '/catalogo/:id', name: 'detalle', component: () => import('../views/CocheDetalleView.vue') },

        // Aún no implementadas
        { path: '/contacto', name: 'contacto', component: () => import('../views/HomeView.vue') },
        { path: '/favoritos', name: 'favoritos', component: () => import('../views/HomeView.vue') }
    ]
})

export default router