<template>
  <div class="min-h-screen bg-emerald-50 flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-xl p-6 sm:p-8">
      <!-- Logo/Icon placeholder -->
      <div class="w-16 h-16 mx-auto mb-4 bg-emerald-500 rounded-full flex items-center justify-center">
        <img src="/trace_books_logo.png" alt="Zoho Trace Logo" class="w-10 h-10 object-contain" />
      </div>
      
      <h1 class="text-2xl sm:text-3xl font-bold text-center mb-6 text-emerald-800">
        TraceBooks
      </h1>
      
      <p class="text-emerald-600 text-center mb-8">
        Sign up to connect your Zoho Books and PayTrace accounts!
      </p>
      
      <form @submit.prevent="register" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-emerald-700 mb-1">
            Username <span class="text-red-500">*</span>
          </label>
          <input 
            v-model="form.username"
            type="text"
            required
            class="w-full px-4 py-3 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-emerald-800 bg-emerald-50"
            placeholder="Enter your username"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-emerald-700 mb-1">
            Password <span class="text-red-500">*</span>
          </label>
          <div class="relative">
            <input 
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              required
              minlength="6"
              class="w-full px-4 py-3 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-emerald-800 bg-emerald-50"
              placeholder="Enter your password"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-emerald-600 hover:text-emerald-800"
              tabindex="-1"
            >
              {{ showPassword ? '🙈' : '👁️' }}
            </button>
          </div>
          <p v-if="passwordError" class="text-red-500 text-sm mt-1">{{ passwordError }}</p>
        </div>
        <div>
          <label class="block text-sm font-medium text-emerald-700 mb-1">
            Confirm Password <span class="text-red-500">*</span>
          </label>
          <div class="relative">
            <input
              v-model="form.confirmPassword"
              :type="showPassword ? 'text' : 'password'"
              required
              class="w-full px-4 py-3 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-emerald-800 bg-emerald-50"
              placeholder="Confirm your password"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-emerald-600 hover:text-emerald-800"
              tabindex="-1"
            >
              {{ showPassword ? '🙈' : '👁️' }}
            </button>
          </div>
          <p v-if="confirmPasswordError" class="text-red-500 text-sm mt-1">{{ confirmPasswordError }}</p>
        </div>
        <div class="flex space-x-2">
          <div class="w-1/2">
            <label class="block text-sm font-medium text-emerald-700 mb-1">
              First Name <span class="text-red-500">*</span>
            </label>
            <input 
              v-model="form.first_name"
              type="text"
              required
              class="w-full px-4 py-3 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-emerald-800 bg-emerald-50"
              placeholder="First name"
            />
          </div>
          <div class="w-1/2">
            <label class="block text-sm font-medium text-emerald-700 mb-1">
              Last Name <span class="text-red-500">*</span>
            </label>
            <input 
              v-model="form.last_name"
              type="text"
              required
              class="w-full px-4 py-3 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-emerald-800 bg-emerald-50"
              placeholder="Last name"
            />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-emerald-700 mb-1">
            Email <span class="text-red-500">*</span>
          </label>
          <input 
            v-model="form.email"
            type="email"
            required
            class="w-full px-4 py-3 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-emerald-800 bg-emerald-50"
            placeholder="your@email.com"
          />
        </div>

        <button 
          type="submit"
          :disabled="isLoading || !isValidForm"
          class="w-full bg-emerald-600 text-white rounded-lg py-3 px-4 font-medium hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
           <span v-if="isLoading">
            <span class="loader mr-2"></span>
            Signing up...
          </span>
          <span v-else>Sign Up</span>
        </button>

        <p v-if="errorMessage" class="text-red-500 text-center text-sm">
          {{ errorMessage }}
        </p>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SignupPage',
  layout: 'auth',
  data() {
    return {
      form: {
        username: '',
        password: '',
        confirmPassword: '',
        first_name: '',
        last_name: '',
        email: ''
      },
      isLoading: false,
      errorMessage: '',
      showPassword: false,
      passwordError: '',
      confirmPasswordError: ''
    }
  },
  computed: {
    isValidForm() {
      return (
        this.form.username.trim() !== '' &&
        this.form.password.trim() !== '' &&
        this.form.confirmPassword.trim() !== '' &&
        this.form.first_name.trim() !== '' &&
        this.form.last_name.trim() !== '' &&
        this.form.email.trim() !== '' &&
        this.validatePassword(this.form.password, this.form.confirmPassword)
      )
    }
  },

  watch: {
    'form.password'(newVal) {
      this.validatePassword(this.form.password, this.form.confirmPassword);
    },
    'form.confirmPassword'(newVal) {
      this.validatePassword(this.form.password, this.form.confirmPassword);
    }
  },

  methods: {
    validatePassword(password, confirmPassword) {
      this.passwordError = "";
      this.confirmPasswordError = "";

      if (password !== confirmPassword) {
        this.confirmPasswordError = "Passwords do not match";
        return false;
      }

      // Check password strength
      if (!password || password.length < 6) {
        this.passwordError = "Password must be at least 6 characters long";
        return false;
      }
      const hasLetters = /[a-zA-Z]/.test(password);
      const hasNumbers = /[0-9]/.test(password);
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
      if (!hasLetters || !hasNumbers) {
        this.passwordError = "Password must contain both letters and numbers";
        return false;
      }
      if (!hasSpecialChar) {
        this.passwordError = "Password must contain at least one special character";
        return false;
      }
      
      this.passwordError = "";
      this.confirmPasswordError = "";
      return true;
    },
    async register() {
      if (!this.isValidForm) return;
      if (!this.validatePassword(this.form.password, this.form.confirmPassword)) {
        return;
      }
      this.isLoading = true;
      this.errorMessage = '';
      try {
        const response = await this.$api.post('/auth/register', {
          username: this.form.username,
          password: this.form.password,
          first_name: this.form.first_name,
          last_name: this.form.last_name,
          email: this.form.email
        }, {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        });
        if(response.status !== 201) {
          throw new Error('Signup failed');
        }
        console.log('Signup successful!');
        await this.$router.push('/login');
      } catch (error) {
        console.error('Signup failed:', error);
        this.errorMessage = error?.response?.data?.message || 'Failed to sign up. Please try again.';
      } finally {
        this.isLoading = false;
      }
    }
  }
}
</script>

<style scoped>
input:-webkit-autofill,
select:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 30px #f0fdf4 inset; /* matches bg-emerald-50 */
  -webkit-text-fill-color: #065f46; /* matches text-emerald-800 */
}
</style>