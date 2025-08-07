<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-xl p-6 sm:p-8">
      <!-- Auralis Logo -->
      <div class="w-16 h-16 mx-auto mb-4 bg-indigo-500 rounded-full flex items-center justify-center">
        <img src="/auralis_logo.png" alt="Auralis Logo" class="w-10 h-10 object-contain" />
      </div>

      <h1 class="text-2xl sm:text-3xl font-bold text-center mb-6 text-indigo-800">
        Welcome to Auralis
      </h1>

      <p class="text-indigo-600 text-center mb-8">
        Log in to manage your intelligent voice agents
      </p>

      <form @submit.prevent="login" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-indigo-700 mb-1">
            Email or Username <span class="text-red-500">*</span>
          </label>
          <input 
            v-model="form.username_or_email"
            type="text"
            required
            class="w-full px-4 py-3 rounded-lg border border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-indigo-800 bg-indigo-50"
            placeholder="Enter your email or username"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-indigo-700 mb-1">
            Password <span class="text-red-500">*</span>
          </label>
          <div class="relative">
            <input 
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              required
              minlength="1"
              class="w-full px-4 py-3 rounded-lg border border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-indigo-800 bg-indigo-50"
              placeholder="Enter your password"
            />
            <button 
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-indigo-600 hover:text-indigo-800"
            >
              {{ showPassword ? '🙈' : '👁️' }}
            </button>
          </div>
        </div>

        <button 
          type="submit"
          :disabled="isLoading || !isValidForm"
          class="w-full bg-indigo-600 text-white rounded-lg py-3 px-4 font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="isLoading">
            <span class="loader mr-2"></span>
            Logging in...
          </span>
          <span v-else>Login</span>
        </button>

        <div class="text-center">
          <NuxtLink 
            to="/signup" 
            class="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
          >
            Don’t have an account? Sign up
          </NuxtLink>
        </div>

        <p v-if="errorMessage" class="text-red-500 text-center text-sm">
          {{ errorMessage }}
        </p>
      </form>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '~/stores/auth'
export default {
  name: 'LoginPage',
  layout: 'default',
  data() {
    return {
      form: {
        username_or_email: '',
        password: ''
      },
      showPassword: false,
      isLoading: false,
      errorMessage: '',
    }
  },

  computed: {
    isValidUsernameOrEmail() {
      return this.form.username_or_email.trim().length > 0
    },
    isValidForm() {
      return this.isValidUsernameOrEmail && this.form.password.trim().length >= 1
    },
  },

  methods: {
    async login() {
      if (!this.isValidForm) return
      this.isLoading = true
      this.errorMessage = ''
      try {
        const response = await this.$api.post('api/auth/login', {
          username_or_email: this.form.username_or_email,
          password: this.form.password
        }, {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        })

        if (response.status !== 200) {
          throw new Error('Login failed');
        }
       
        console.log('Login successful!', response.data)
        const { access_token, refresh_token } = response.data

        const auth = useAuthStore()
        auth.setTokens(access_token, refresh_token)
  
        await this.$router.push('/dashboard')
      } catch (error) {
        console.error('Login failed:', error);
        this.errorMessage = error?.response?.data?.message || 'Login failed! Please try again.'
      } finally {
        this.isLoading = false
      }
    },
  }
}
</script>

<style scoped>
input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 30px #eef2ff inset; /* matches bg-indigo-50 */
  -webkit-text-fill-color: #3730a3; /* matches text-indigo-800 */
}
</style>
