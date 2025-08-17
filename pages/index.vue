<template>
  <div class="bg-white text-gray-800 font-sans min-h-screen flex flex-col">

    <!-- Main Content -->
    <main class="flex-1 max-w-6xl mx-auto p-8 w-full">
      <!-- Hero Section -->
      <section class="text-center py-16">
        <h2 class="text-4xl font-bold mb-4">Manage Your Legal Practice with Ease</h2>
        <p class="text-lg text-gray-600 mb-8">
          Organize cases, add documents, track court numbers, and collaborate securely — all in one place built for advocates in India.
        </p>
        <div class="flex justify-center gap-4">
          <a href="#" class="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
            Get Started
          </a>
          <a href="/case_file_editor" class="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">
            Create Case File
          </a>
        </div>
      </section>

      <!-- Features Section -->
      <section id="features" class="grid md:grid-cols-3 gap-12 py-16 border-t">
        <div>
          <h3 class="text-xl font-semibold mb-2">Case Management</h3>
          <p class="text-gray-600">
            Create case files, later add court registration numbers, and maintain everything in an intuitive dashboard.
          </p>
        </div>
        <div>
          <h3 class="text-xl font-semibold mb-2">Smart Editor</h3>
          <p class="text-gray-600">
            Use a modern text editor with bold, lists, and headings to draft petitions, notes, and legal documents neatly.
          </p>
        </div>
        <div>
          <h3 class="text-xl font-semibold mb-2">Search Everything</h3>
          <p class="text-gray-600">
            Quickly find cases, documents, or notes using powerful search tailored for legal practice workflows.
          </p>
        </div>
      </section>

      <!-- Security Section -->
      <section id="security" class="py-16 border-t">
        <h3 class="text-2xl font-semibold mb-4">Security You Can Trust</h3>
        <p class="text-gray-600 max-w-2xl">
          Your data is protected with enterprise-grade standards — AES-256 encryption, TLS 1.3 for data in transit, and compliance-ready infrastructure designed for Indian advocates and firms.
        </p>
      </section>
    </main>

  </div>
</template>


<script setup>
// No script logic needed for this static landing page
</script>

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
