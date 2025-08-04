<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <!-- Logo/Brand -->
          <div class="flex items-center">
            <NuxtLink to="/" class="flex items-center space-x-2">
              <span class="text-2xl">🥙</span>
              <span class="font-bold text-indigo-700">Shawarma Rewards</span>
            </NuxtLink>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-4">
            <!-- <NuxtLink 
              to="/contact" 
              class="text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-sm font-medium"
            >
              Contact
            </NuxtLink> -->
            <NuxtLink 
              to="/login" 
              class="text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-sm font-medium"
            >
              Login
            </NuxtLink>
            <NuxtLink 
              to="/signup" 
              class="bg-indigo-600 text-white hover:bg-indigo-700 px-3 py-2 rounded-md text-sm font-medium"
            >
              Sign Up
            </NuxtLink>
          </div>

          <!-- Mobile menu button -->
          <div class="flex items-center md:hidden">
            <button 
              @click="isMobileMenuOpen = !isMobileMenuOpen"
              class="text-indigo-600 hover:text-indigo-800 p-2"
              aria-label="Main menu"
            >
              <!-- Hamburger icon -->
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
              <!-- Close icon -->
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
          <!-- <NuxtLink 
            to="/contact" 
            class="block text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-base font-medium"
            @click="isMobileMenuOpen = false"
          >
            Contact
          </NuxtLink> -->
          <NuxtLink 
            to="/login" 
            class="block text-indigo-600 hover:text-indigo-800 px-3 py-2 rounded-md text-base font-medium"
            @click="isMobileMenuOpen = false"
          >
            Login
          </NuxtLink>
          <NuxtLink 
            to="/signup" 
            class="block text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded-md text-base font-medium"
            @click="isMobileMenuOpen = false"
          >
            Sign Up
          </NuxtLink>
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
export default {
  name: 'AuthLayout',
  data() {
    return {
      isMobileMenuOpen: false
    }
  }
}
</script>
