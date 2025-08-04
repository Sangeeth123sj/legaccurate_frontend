
export default defineNuxtRouteMiddleware((to, from) => {
    // Define your Axios interceptor here
    if (process.client) {
        const token = localStorage.getItem('accessToken') || localStorage.getItem('access_token');
        if (token) {
            this.$axios.setHeader('Authorization', `Bearer ${token}`);
        }
    }
});