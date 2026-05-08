import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/catalogo', name: 'catalogo', component: CatalogoView },
        { path: '/catalogo/:id', name: 'detalle', component: () => import('../views/CocheDetalleView.vue') },
        { path: '/favoritos', name: 'favoritos', component: () => import('../views/FavoritosView.vue') },
        { path: '/contacto', name: 'contacto', component: () => import('../views/ContactoView.vue') }
    ]
})

export default router