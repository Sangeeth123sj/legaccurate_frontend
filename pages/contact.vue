<template>
  <div class="min-h-screen bg-indigo-50 py-12 px-4 sm:px-6">
    <div class="max-w-2xl mx-auto">
      <div class="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        <h1 class="text-2xl sm:text-3xl font-bold text-center mb-8 text-indigo-800">
          Contact Us
        </h1>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-indigo-700 mb-1">
              Name <span class="text-red-500">*</span>
            </label>
            <input 
              v-model="form.name"
              type="text"
              required
              class="w-full px-4 py-3 rounded-lg border border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-indigo-800 bg-indigo-50"
              placeholder="Your name"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-indigo-700 mb-1">
              Email 
            </label>
            <input 
              v-model="form.email"
              type="email"
              required
              class="w-full px-4 py-3 rounded-lg border border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-indigo-800 bg-indigo-50"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-indigo-700 mb-1">
              Phone Number <span class="text-indigo-500">(optional)</span>
            </label>
            <input 
              v-model="form.phone"
              type="tel"
              class="w-full px-4 py-3 rounded-lg border border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-indigo-800 bg-indigo-50"
              placeholder="Your phone number"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-indigo-700 mb-1">
              Message <span class="text-red-500">*</span>
            </label>
            <textarea 
              v-model="form.message"
              required
              rows="4"
              class="w-full px-4 py-3 rounded-lg border border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-indigo-800 bg-indigo-50"
              placeholder="Your message..."
            ></textarea>
          </div>

          <button 
            type="submit"
            :disabled="isLoading || !isValidForm"
            class="w-full bg-indigo-600 text-white rounded-lg py-3 px-4 font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isLoading">Sending...</span>
            <span v-else>Send Message</span>
          </button>

          <p v-if="successMessage" class="text-green-600 text-center text-base">
            {{ successMessage }}
          </p>
          <p v-if="errorMessage" class="text-red-500 text-center text-base">
            {{ errorMessage }}
          </p>
        </form>
      </div>
    </div>
  </div>
</template>


<script>
definePageMeta: {
    layout: 'auth'
}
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
