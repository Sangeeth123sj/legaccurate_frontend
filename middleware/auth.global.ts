import { useAuthStore } from "~/stores/auth";

export default defineNuxtRouteMiddleware((to, from) => {
    const auth = useAuthStore()

    const publicPages = ['/login', '/signup']
    const authRequired = !publicPages.includes(to.path)

    // if (!auth.isAuthenticated && authRequired && !to.path.startsWith('/contact')) {
    //     return navigateTo('/login')
    // }

    // if (auth.isAuthenticated && !authRequired) {
    //     return navigateTo('/dashboard')
    // }
});

