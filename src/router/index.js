import {createRouter, createWebHistory} from 'vue-router'
import HomeView from '../views/index.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView
        }, {
            path: '/detail',
            name: 'detail',
            component: () => import('../views/detail.vue')
        },
        {
            path: '/ingredientFinder',
            name: 'ingredientFinder',
            component: () => import('../views/ingredientFinder.vue')
        }, {
            path: '/dishFromCategory',
            name: 'dishFromCategory',
            component: () => import('../views/dishFromCategory.vue')
        },
    ]
})

export default router
