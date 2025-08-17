<template>
  <div class="min-h-screen bg-white text-gray-800 font-sans flex flex-col">
    <!-- Header -->
    <header class="p-6 border-b bg-white sticky top-0 z-10">
      <div class="max-w-6xl mx-auto flex justify-between items-center">
        <NuxtLink to="/" class="text-2xl font-bold hover:text-blue-600">
          Legally
        </NuxtLink>
        <nav class="space-x-6 text-sm font-medium">
          <NuxtLink to="/case_files" class="hover:text-blue-600">Cases</NuxtLink>
          <NuxtLink to="/security" class="hover:text-blue-600">Security Info</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-blue-600">Contact</NuxtLink>
        </nav>
      </div>
    </header>

    <!-- Page Content -->
    <main class="flex-1 max-w-6xl mx-auto p-8 w-full">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="p-6 border-t text-center text-sm text-gray-500 bg-gray-50">
      © {{ year }} Legally. All rights reserved.
    </footer>
  </div>
</template>

<script>
export default {
  name: 'DefaultLayout',
  data() {
    return {
      year: new Date().getFullYear()
    }
  }
}
</script>

<style scoped>
html {
  scroll-behavior: smooth;
}
</style>
