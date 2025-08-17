<template>
  <div class="min-h-screen py-16 px-4 sm:px-6">
    <div class="max-w-2xl mx-auto">
      <div class="bg-white rounded-xl shadow-md border border-gray-200 p-8 sm:p-10">
        <h1 class="text-3xl font-bold text-center mb-10 text-gray-900">
          Contact Us
        </h1>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Name -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              Name <span class="text-red-500">*</span>
            </label>
            <input 
              v-model="form.name"
              type="text"
              required
              class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-gray-900 placeholder-gray-400"
              placeholder="Your name"
            />
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              Email <span class="text-red-500">*</span>
            </label>
            <input 
              v-model="form.email"
              type="email"
              required
              class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-gray-900 placeholder-gray-400"
              placeholder="your@email.com"
            />
          </div>

          <!-- Phone -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number <span class="text-gray-400">(optional)</span>
            </label>
            <input 
              v-model="form.phone"
              type="tel"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-gray-900 placeholder-gray-400"
              placeholder="Your phone number"
            />
          </div>

          <!-- Message -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              Message <span class="text-red-500">*</span>
            </label>
            <textarea 
              v-model="form.message"
              required
              rows="4"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-gray-900 placeholder-gray-400"
              placeholder="Your message..."
            ></textarea>
          </div>

          <!-- Submit -->
          <button 
            type="submit"
            :disabled="isLoading || !isValidForm"
            class="w-full bg-indigo-600 text-white rounded-lg py-3 px-5 font-medium shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isLoading">Sending...</span>
            <span v-else>Send Message</span>
          </button>

          <!-- Feedback -->
          <p v-if="successMessage" class="text-green-600 text-center text-base font-medium">
            {{ successMessage }}
          </p>
          <p v-if="errorMessage" class="text-red-500 text-center text-base font-medium">
            {{ errorMessage }}
          </p>
        </form>
      </div>
    </div>
  </div>
</template>



<script>
// definePageMeta: {
//     layout: 'default'
// }
export default {
  name: 'ContactPage',
  data() {
    return {
      form: {
        name: '',
        email: '',
        phone: '',
        message: ''
      },
      isLoading: false,
      successMessage: '',
      errorMessage: ''
    }
  },
  computed: {
    isValidForm() {
      // Only name and message are required
      return this.form.name.trim() !== '' && this.form.message.trim() !== ''
    }
  },
  methods: {
    async handleSubmit() {
      if (!this.isValidForm) return

      this.isLoading = true
      this.errorMessage = ''
      this.successMessage = ''

      try {
        const response = await this.$api.post('/contact/contactus/', {
          name: this.form.name,
          email: this.form.email,
          phone_number: this.form.phone,
          message: this.form.message
        }, {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        })

        if (response.status !== 201) {
          throw new Error('Submission failed');
        }

        this.successMessage = 'Message sent successfully! We\'ll get back to you soon.'
        this.form = { name: '', email: '', phone: '', message: '' }
      } catch (error) {
        console.error('Failed to send message:', error)
        this.errorMessage = 'Failed to send message. Please try again.'
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>
