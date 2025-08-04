<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
    <div class="bg-white rounded-xl shadow-xl max-w-lg w-full">
      <div class="p-6">
        <div class="flex justify-between items-start mb-4">
          <h2 class="text-xl font-semibold text-emerald-800">Record Purchase</h2>
          <button 
            @click="$emit('close')"
            class="text-emerald-600 hover:text-emerald-800"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="mb-6">
          <div class="flex items-center mb-4">
            <div class="flex-1">
              <h3 class="font-medium text-emerald-800">{{ member.name }}</h3>
              <p class="text-sm text-emerald-600">{{ member.gym }}</p>
            </div>
            <span 
              class="px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700"
            >
              {{ member.status }}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p class="text-sm text-emerald-600">Total Spent</p>
              <p class="text-lg font-semibold text-emerald-800">
                ${{ member.totalSpent.toFixed(2) }}
              </p>
            </div>
            <div>
              <p class="text-sm text-emerald-600">Cashback Earned</p>
              <p class="text-lg font-semibold text-emerald-800">
                ${{ member.cashback.toFixed(2) }}
              </p>
            </div>
          </div>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-emerald-700 mb-1">
              Purchase Amount
            </label>
            <div class="relative">
              <span class="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600">$</span>
              <input 
                v-model="amount"
                type="number"
                step="0.01"
                required
                class="w-full pl-8 pr-4 py-2 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
                placeholder="0.00"
              />
            </div>
          </div>

          <button 
            type="submit"
            :disabled="isLoading || !isValidAmount"
            class="w-full bg-emerald-600 text-white rounded-lg py-2 px-4 font-medium hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isLoading">Recording...</span>
            <span v-else>Record Purchase</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PurchaseModal',
  props: {
    member: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      amount: '',
      isLoading: false
    }
  },
  computed: {
    isValidAmount() {
      return this.amount > 0
    }
  },
  methods: {
    async handleSubmit() {
      if (!this.isValidAmount) return

      this.isLoading = true
      try {
        // TODO: Add your purchase recording API endpoint
        await new Promise(resolve => setTimeout(resolve, 1000))
        this.$emit('purchase-recorded', {
          memberId: this.member.id,
          amount: parseFloat(this.amount)
        })
      } catch (error) {
        console.error('Failed to record purchase:', error)
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script> 