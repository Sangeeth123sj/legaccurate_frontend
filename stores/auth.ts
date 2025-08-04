import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        accessToken: null as string | null,
        refreshToken: null as string | null,
        user: null as any | null,
    }),

    getters: {
        isAuthenticated: (state) => !!state.accessToken,
        getUser: (state) => state.user,
    },

    actions: {
        setTokens(accessToken: string, refreshToken: string) {
            this.accessToken = accessToken
            this.refreshToken = refreshToken

            // Set in localStorage
            localStorage.setItem('accessToken', accessToken)
            localStorage.setItem('refreshToken', refreshToken)
        },

        setUser(user: any) {
            this.user = user

            // Set in localStorage
            localStorage.setItem('user', JSON.stringify(user))
        },

        clearAuth() {
            this.accessToken = null
            this.refreshToken = null
            this.user = null

            // Clear from localStorage
            localStorage.removeItem('accessToken')
            localStorage.removeItem('refreshToken')
            localStorage.removeItem('user')
        },

        initAuth() {
            const accessToken = localStorage.getItem('accessToken')
            const refreshToken = localStorage.getItem('refreshToken')
            const user = localStorage.getItem('user')

            if (accessToken) {
                this.accessToken = accessToken
            }
            if (refreshToken) {
                this.refreshToken = refreshToken
            }
            if (user) {
                this.user = JSON.parse(user)
            }
        }
    }
})