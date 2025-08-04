<template>
  <div class="min-h-screen bg-emerald-50">
    <!-- Hero Section -->
    <div class="bg-emerald-600">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div class="text-center">
          <h1 class="text-4xl sm:text-5xl font-bold text-white mb-6">
            💳 Get Paid Faster. Reconcile Smarter.
          </h1>
          <p class="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Integrate PayTrace with Zoho Books to streamline card payments and automate accounting. Built for modern small businesses and accountants.
          </p>
          <div class="flex justify-center space-x-4">
            <NuxtLink
              to="/signup"
              class="bg-white text-emerald-600 px-6 py-3 rounded-lg font-medium hover:bg-emerald-50 transition-colors"
            >
              Sign Up Now
            </NuxtLink>
            <NuxtLink
              to="/login"
              class="bg-emerald-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
            >
              Login
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 class="text-3xl font-bold text-emerald-800 text-center mb-12">
        How It Works
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-2xl">💪</span>
          </div>
          <h3 class="text-xl font-semibold text-emerald-800 mb-3">
            Connect Your PayTrace Account
          </h3>
          <p class="text-emerald-600">
            Securely link your PayTrace credentials with TraceBooks and start accepting card payments with ease.
          </p>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-2xl">🥙</span>
          </div>
          <h3 class="text-xl font-semibold text-emerald-800 mb-3">
            Sync with Zoho Books
          </h3>
          <p class="text-emerald-600">
            Automatically match PayTrace transactions with invoices and customers inside Zoho Books.
          </p>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-2xl">💰</span>
          </div>
          <h3 class="text-xl font-semibold text-emerald-800 mb-3">
            Enjoy Smart Reconciliation
          </h3>
          <p class="text-emerald-600">
            Get accurate, real-time transaction mapping and reporting without manual entry.
          </p>
        </div>
      </div>
    </div>

    <!-- New Hero Section  -->
    <div class="bg-emerald-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div class="text-center">
           <h2 class="text-3xl font-bold text-emerald-800 text-center mb-12">
            Our Trusted Integrations
          </h2>
          <h2 class="text-4xl sm:text-4xl font-semibold text-emerald-800 mb-6">
            💸 Stop Losing Money on Payment Fees
          </h2>
          <p class="text-xl text-emerald-600 mb-10 max-w-2xl mx-auto">
            TraceBooks helps you legally pass card fees to customers and reconcile payments automatically in Zoho Books.<br>
            No more eating the surcharge. Maximize your revenue.
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-10">
          <div class="bg-white p-6 rounded-2xl shadow text-center">
            <div class="w-12 h-12 bg-emerald-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-2xl">🔗</span>
            </div>
            <h3 class="text-lg font-semibold text-emerald-800 mb-2">Connect PayTrace & Zoho Books</h3>
            <p class="text-emerald-700 text-base">Link your PayTrace account and Zoho Books in seconds. We handle the token management and setup.</p>
          </div>
          <div class="bg-white p-6 rounded-2xl shadow text-center">
            <div class="w-12 h-12 bg-emerald-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-2xl">💳</span>
            </div>
            <h3 class="text-lg font-semibold text-emerald-800 mb-2">Enable Surcharging with InterPayments</h3>
            <p class="text-emerald-700 text-base">Pass credit card fees to customers automatically — 100% compliant and zero cost to you.</p>
          </div>
          <div class="bg-white p-6 rounded-2xl shadow text-center">
            <div class="w-12 h-12 bg-emerald-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-2xl">🤖</span>
            </div>
            <h3 class="text-lg font-semibold text-emerald-800 mb-2">Automate Reconciliation</h3>
            <p class="text-emerald-700 text-base">Every transaction is matched to the right invoice in Zoho Books. No manual accounting.</p>
          </div>
        </div>
        <div class="text-center">
          <div class="flex justify-center space-x-4">
            <NuxtLink
              to="/signup"
              class="bg-white text-emerald-700 px-6 py-3 rounded-lg font-medium hover:bg-emerald-50 transition-colors"
            >
              Start Saving
            </NuxtLink>
            <NuxtLink
              to="/login"
              class="bg-emerald-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-900 transition-colors"
            >
              Login
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Our Trusted Integrations Section -->
    <div class="bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 class="text-3xl font-bold text-emerald-800 text-center mb-12">
          Our Integration Partners 
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="bg-emerald-50 p-6 rounded-2xl text-center">
            <h3 class="text-xl font-semibold text-emerald-800 mb-2">
              Zoho Books – Accounting Simplified
            </h3>
            <p class="text-emerald-600 mb-4">
              Automatically tracks and records surcharged payments without lifting a finger.
            </p>
          </div>

          <div class="bg-emerald-50 p-6 rounded-2xl text-center">
            <h3 class="text-xl font-semibold text-emerald-800 mb-2">
              PayTrace – Secure & Flexible Payments
            </h3>
            <p class="text-emerald-600 mb-4">
              Enjoy low processing rates and seamless integration with our surcharge automation.
            </p>
          </div>

          <div class="bg-emerald-50 p-6 rounded-2xl text-center">
            <h3 class="text-xl font-semibold text-emerald-800 mb-2">
              InterPayments – Zero Cost Processing
            </h3>
            <p class="text-emerald-600 mb-4">
              Legally shift credit card fees to customers and stay compliant in all 50 states.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="bg-emerald-800 text-emerald-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-lg font-semibold mb-4">Contact Us</h3>
            <p class="mb-2">123 Merchant Street</p>
            <p class="mb-2">Phone: (123) 456-7890</p>
            <p>Email: hello@tracebooks.app</p>
          </div>
          <div>
            <h3 class="text-lg font-semibold mb-4">Support Hours</h3>
            <p class="mb-2">Monday – Friday</p>
            <p>9:00 AM – 6:00 PM</p>
          </div>
          <div>
            <h3 class="text-lg font-semibold mb-4">Quick Links</h3>
            <div class="space-y-2">
              <div>
                <NuxtLink to="/signup" class="hover:text-white">Start Saving</NuxtLink>
              </div>
              <div>
                <NuxtLink to="/login" class="hover:text-white">Login</NuxtLink>
              </div>
              <div>
                <NuxtLink to="/contact" class="hover:text-white">Contact</NuxtLink>
              </div>
            </div>
          </div>
        </div>
        <div class="border-t border-emerald-700 mt-8 pt-8 text-center">
          <p>&copy; {{ new Date().getFullYear() }} TraceBooks. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'IndexPage',
  layout: 'auth',
  data() {
    return {
    }
  }
}
</script>