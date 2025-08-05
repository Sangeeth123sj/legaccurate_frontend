<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <!-- Logo/Brand -->
          <div class="flex items-center">
            <NuxtLink to="/" class="flex items-center">
              <img src="https://e-verify.nyc3.cdn.digitaloceanspaces.com/auralis/auralis_logo_transparent.png" alt="Auralis Logo" class="w-16 h-16 object-contain" />
            </NuxtLink>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-4">
            <template v-if="auth.isAuthenticated && $route.path === '/dashboard'">
              <button class="border border-indigo-200 bg-indigo-50 text-indigo-900 px-5 py-2 rounded-lg font-medium hover:bg-indigo-100 transition-all mr-2">
                Connect Zoho
              </button>
              <!--
              <button class="border border-indigo-200 bg-indigo-50 text-indigo-900 px-5 py-2 rounded-lg font-medium hover:bg-indigo-100 transition-all">
                Connect PayTrace
              </button>
              -->
            </template>
            <NuxtLink 
              v-if="!auth.isAuthenticated"
              to="/login" 
              class="text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-sm font-medium"
            >
              Login
            </NuxtLink>
            <NuxtLink 
              v-if="!auth.isAuthenticated"
              to="/signup" 
              class="text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-sm font-medium"
            >
              Signup
            </NuxtLink>
            <NuxtLink 
              v-if="auth.isAuthenticated"
              to="/dashboard" 
              class="text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-sm font-medium"
            >
              Dashboard
            </NuxtLink>
            <!-- <NuxtLink 
              to="/contact" 
              class="text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-sm font-medium"
            >
              Contact
            </NuxtLink> -->
            <button 
              v-if="auth.isAuthenticated"
              @click="handleLogout" 
              class="text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-sm font-medium flex items-center"
              :disabled="isLoggingOut"
            >
              <span v-if="isLoggingOut" class="mr-2">
                Logout
                <span class="ml-2 loader"></span>
              </span>
              <span v-else>Logout</span>
            </button>
          </div>

          <!-- Mobile menu button -->
          <div class="flex items-center md:hidden">
            <button 
              @click="isMobileMenuOpen = !isMobileMenuOpen"
              class="text-indigo-600 hover:text-indigo-800 p-2"
              aria-label="Main menu"
            >
              <svg 
                v-if="!isMobileMenuOpen"
                class="h-6 w-6" 
                stroke="currentColor" 
                fill="none" 
                viewBox="0 0 24 24"
              >
                <path 
                  stroke-linecap="round" 
                  stroke-linejoin="round" 
                  stroke-width="2" 
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg 
                v-else
                class="h-6 w-6" 
                stroke="currentColor" 
                fill="none" 
                viewBox="0 0 24 24"
              >
                <path 
                  stroke-linecap="round" 
                  stroke-linejoin="round" 
                  stroke-width="2" 
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile menu -->
      <div 
        v-show="isMobileMenuOpen" 
        class="md:hidden bg-white border-t border-indigo-100"
      >
        <div class="px-2 pt-2 pb-3 space-y-1">
          <template v-if="auth.isAuthenticated && $route.path === '/dashboard'">
            <button class="w-full border border-indigo-200 bg-indigo-50 text-indigo-900 px-5 py-2 rounded-lg font-medium hover:bg-indigo-100 transition-all mb-2">
              Connect Zoho
            </button>
            <button class="w-full border border-indigo-200 bg-indigo-50 text-indigo-900 px-5 py-2 rounded-lg font-medium hover:bg-indigo-100 transition-all mb-2">
              Connect PayTrace
            </button>
          </template>
          <NuxtLink 
            v-if="!auth.isAuthenticated"
            to="/signup" 
            class="block text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-base font-medium"
            @click="isMobileMenuOpen = false"
          >
            Signup
          </NuxtLink>
          <NuxtLink 
            v-if="!auth.isAuthenticated"
            to="/login" 
            class="block text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-base font-medium"
            @click="isMobileMenuOpen = false"
          >
            Login
          </NuxtLink>
          <NuxtLink 
            v-if="auth.isAuthenticated"
            to="/dashboard" 
            class="block text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-base font-medium"
            @click="isMobileMenuOpen = false"
          >
            Dashboard
          </NuxtLink>
          <!-- <NuxtLink
            to="/contact" 
            class="block text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-base font-medium"
            @click="isMobileMenuOpen = false"
          >
            Contact
          </NuxtLink> -->
          <button 
            v-if="auth.isAuthenticated"
            @click="handleLogout" 
            class="w-full text-left text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-base font-medium flex items-center"
            :disabled="isLoggingOut"
          >
            <span v-if="isLoggingOut" class="mr-2">
              Logout
              <span class="ml-2 loader"></span>
            </span>
            <span v-else>Logout</span>
          </button>
        </div>
      </div>
    </nav>

    <!-- Page Content -->
    <main>
      <slot />
    </main>
  </div>
</template>

<script>
import { useAuthStore } from '~/stores/auth'

export default {
  name: 'DefaultLayout',
  data() {
    return {
      isMobileMenuOpen: false,
      isLoggingOut: false
    }
  },
  computed: {
    auth() {
      return useAuthStore()
    }
  },
  methods: {
    async handleLogout() {
      this.isLoggingOut = true;
      try {
        const response = await this.$api.post('api/auth/logout', {}, {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        })

        if (response.status !== 200) {
          throw new Error('Logout failed')
        }

        this.auth.clearAuth();
        this.isMobileMenuOpen = false
        await navigateTo('/login')
      } catch (error) {
        console.error('Logout failed:', error)
      } finally {
        this.isLoggingOut = false;
      }
    }
  }
}
</script>

<style scoped>
.loader {
  border: 2px solid transparent;
  border-top-color: #6366f1;
  border-radius: 50%;
  width: 1rem;
  height: 1rem;
  animation: spin 0.75s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
