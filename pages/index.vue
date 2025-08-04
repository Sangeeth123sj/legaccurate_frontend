<template>
  <div class="bg-gray-50 text-gray-800 font-sans">
    <!-- Header Bar -->
    <header class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <span class="text-2xl font-bold text-indigo-600">Auralis</span>
        <nav class="space-x-6">
          <a href="#hero" class="text-gray-600 hover:text-indigo-500 font-medium transition duration-300">Home</a>
          <a href="#features" class="text-gray-600 hover:text-indigo-500 font-medium transition duration-300">Features</a>
          <a href="#about" class="text-gray-600 hover:text-indigo-500 font-medium transition duration-300">About</a>
        </nav>
      </div>
    </header>

    <!-- Hero -->
    <section id="hero" class="min-h-screen flex flex-col justify-center items-center text-center px-4 bg-white animate-fade-in">
      <h1 class="text-5xl font-bold mb-4 text-indigo-600">Auralis</h1>
      <p class="text-xl mb-6 max-w-xl delay-100">
        The intelligent AI agent that speaks, listens, and acts — in real time.
      </p>
      <a
        href="tel:+16203902453"
        class="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-full text-lg shadow-lg hover:scale-105 transition-transform duration-300"
      >
        📞 Call the AI Agent: +1 (620) 390-2453
      </a>
      <p class="mt-4 text-gray-500 text-sm delay-200">Try our voice bot live with a single call.</p>
    </section>

    <!-- Features -->
    <section id="features" class="bg-gray-100 py-20 px-6 animate-fade-in delay-300">
      <div class="max-w-6xl mx-auto text-center">
        <h2 class="text-3xl font-semibold mb-12 text-teal-600">What Auralis Can Do</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div class="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 ease-in-out">
            <h3 class="text-xl font-bold mb-2 text-purple-600">Speak & Listen</h3>
            <p>Natural voice conversations with barge-in support and human-like response speed.</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 ease-in-out">
            <h3 class="text-xl font-bold mb-2 text-purple-600">Understand & Act</h3>
            <p>Use your own logic or integrations to power custom actions based on voice input.</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 ease-in-out">
            <h3 class="text-xl font-bold mb-2 text-purple-600">Expand Easily</h3>
            <p>Coming soon: AI video avatars, smart workflows, and chatbot flows in one platform.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="py-20 px-6 bg-white animate-fade-in delay-400">
      <div class="max-w-3xl mx-auto text-center">
        <h2 class="text-2xl font-semibold mb-4 text-indigo-500">Why Auralis?</h2>
        <p class="text-lg text-gray-700">
          The name <span class="text-indigo-700 font-bold">Auralis</span> stems from "Aura" — the essence of presence,
          and "Neural" — the intelligence behind it. We bring together voice, cognition, and automation to help your
          business connect with people in truly human ways.
        </p>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-100 py-8 text-center text-gray-500">
      <p>&copy; 2025 Auralis. All rights reserved.</p>
      <p class="mt-2 text-sm">Built with ❤️ for the age of intelligent interfaces.</p>
    </footer>
  </div>
</template>

<style scoped>
html {
  scroll-behavior: smooth;
}
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in {
  animation: fade-in 1s ease-out both;
}
.delay-100 {
  animation-delay: 0.1s;
}
.delay-200 {
  animation-delay: 0.2s;
}
.delay-300 {
  animation-delay: 0.3s;
}
.delay-400 {
  animation-delay: 0.4s;
}
</style>

<script setup>
// No script logic needed for static landing page
</script>
