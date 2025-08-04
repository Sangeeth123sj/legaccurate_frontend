<template>
  <div class="p-4 sm:p-6">
    <div class="max-w-2xl mx-auto">
      <!-- Stats Cards -->
      <div class="bg-white rounded-2xl shadow-xl p-6 mb-6">
        <h1 class="text-2xl font-bold mb-6 text-emerald-800">Your Rewards Dashboard</h1>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="bg-emerald-50 p-4 rounded-xl">
            <h2 class="font-semibold text-emerald-700">This Month's Spending</h2>
            <p class="text-2xl font-bold text-emerald-600">$0.00</p>
          </div>
          <div class="bg-emerald-50 p-4 rounded-xl">
            <h2 class="font-semibold text-emerald-700">Available Cashback</h2>
            <p class="text-2xl font-bold text-emerald-600">$0.00</p>
          </div>
        </div>
      </div>

      <!-- QR Code Section -->
      <div class="bg-white rounded-2xl shadow-xl p-6 mb-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold text-emerald-800">Your Rewards QR Code</h2>
          <button 
            @click="showQRCode = !showQRCode"
            class="text-emerald-600 hover:text-emerald-800 px-3 py-2 rounded-md text-sm font-medium"
          >
            {{ showQRCode ? 'Hide QR' : 'Show QR' }}
          </button>
        </div>


        
        
        <div v-if="showQRCode" class="flex flex-col items-center">
          <div class="bg-white p-4 rounded-xl shadow-md mb-4">
            <br/><br/>
            <!--  -->
            <Qrcode :qrCode="participantFundraiserLink" />
            <br/>
          </div>
          <p class="text-sm text-emerald-600 text-center">
            Show this QR code at the shop to record your purchase
          </p>
        </div>
        <p v-else class="text-sm text-emerald-600 text-center">
          Click 'Show QR' to display your rewards QR code
        </p>
      </div>

      <!-- Transactions -->
      <div class="bg-white rounded-2xl shadow-xl p-6">
        <h2 class="text-xl font-bold mb-6 text-emerald-800">Recent Transactions</h2>
        <div v-if="transactions.length" class="space-y-4">
          <div v-for="transaction in transactions" :key="transaction.id" class="border-b border-emerald-100 pb-4">
            <div class="flex justify-between items-center">
              <div>
                <p class="font-semibold text-emerald-800">{{ transaction.item }}</p>
                <p class="text-sm text-emerald-600">{{ transaction.date }}</p>
              </div>
              <p class="font-semibold text-emerald-800">${{ transaction.amount }}</p>
            </div>
          </div>
        </div>
        <div v-else class="text-center text-emerald-600 py-8">
          No transactions yet. Visit our shop to start earning rewards!
        </div>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'DashboardPage',
  // components: {
  //   Qrcode
  // },
  data() {
    return {
      showQRCode: false,
      transactions: [
        {
          id: 1,
          item: 'Chicken Shawarma',
          date: 'March 15, 2024',
          amount: '8.99'
        },
        {
          id: 2,
          item: 'Mixed Shawarma Plate',
          date: 'March 14, 2024',
          amount: '12.99'
        }
      ],
      userId: '123' // This should come from your auth system
    }
  },
  computed: {
    qrData() {
      // Encode user ID and timestamp for security
      return JSON.stringify({
        id: this.userId,
        timestamp: Date.now()
      })
    }
  },
  layout: 'default'
}
</script> 