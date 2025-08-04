<template>
  <div class="min-h-screen bg-emerald-50 p-4 sm:p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Stats Overview -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h3 class="text-emerald-600 text-sm font-medium">Total Members</h3>
          <p class="text-2xl font-bold text-emerald-800 mt-2">{{ totalMembers }}</p>
          <p class="text-emerald-600 text-sm mt-1">From all gyms</p>
        </div>
        
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h3 class="text-emerald-600 text-sm font-medium">Total Sales</h3>
          <p class="text-2xl font-bold text-emerald-800 mt-2">${{ totalSales.toFixed(2) }}</p>
          <p class="text-emerald-600 text-sm mt-1">All time</p>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h3 class="text-emerald-600 text-sm font-medium">Total Cashback</h3>
          <p class="text-2xl font-bold text-emerald-800 mt-2">${{ totalCashback.toFixed(2) }}</p>
          <p class="text-emerald-600 text-sm mt-1">Given to members</p>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h3 class="text-emerald-600 text-sm font-medium">This Month</h3>
          <p class="text-2xl font-bold text-emerald-800 mt-2">${{ monthlyRevenue.toFixed(2) }}</p>
          <p class="text-emerald-600 text-sm mt-1">Revenue</p>
        </div>
      </div>

      <!-- Search and Filter -->
      <div class="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex-1">
            <input 
              v-model="searchQuery"
              type="text"
              placeholder="Search members..."
              class="w-full px-4 py-2 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
            />
          </div>
          <div class="flex gap-4">
            <!-- <select 
              v-model="selectedGym"
              class="px-4 py-2 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
            >
              <option value="">All Gyms</option>
              <option v-for="gym in gyms" :key="gym.id" :value="gym.id">
                {{ gym.name }}
              </option>
            </select> -->
            <select 
              v-model="sortBy"
              class="px-4 py-2 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
            >
              <option value="recent">Most Recent</option>
              <option value="spending">Highest Spending</option>
              <option value="visits">Most Visits</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Member Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div 
          v-for="member in filteredMembers" 
          :key="member.id"
          class="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          <div class="p-6">
            <div class="flex justify-between items-start mb-4">
              <div>
                <h3 class="text-lg font-semibold text-emerald-800">{{ member.name }}</h3>
                <p class="text-emerald-600 text-sm">{{ member.gym }}</p>
              </div>
              <span 
                :class="[
                  'px-2 py-1 rounded-full text-xs font-medium',
                  member.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                ]"
              >
                {{ member.status }}
              </span>
            </div>

            <div class="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p class="text-sm text-emerald-600">Total Spent</p>
                <p class="text-lg font-semibold text-emerald-800">${{ member.totalSpent.toFixed(2) }}</p>
              </div>
              <div>
                <p class="text-sm text-emerald-600">Cashback</p>
                <p class="text-lg font-semibold text-emerald-800">${{ member.cashback.toFixed(2) }}</p>
              </div>
              <div>
                <p class="text-sm text-emerald-600">Visits</p>
                <p class="text-lg font-semibold text-emerald-800">{{ member.visits }}</p>
              </div>
              <div>
                <p class="text-sm text-emerald-600">Last Visit</p>
                <p class="text-lg font-semibold text-emerald-800">{{ member.lastVisit }}</p>
              </div>
            </div>

            <button 
              @click="showMemberDetails(member)"
              class="w-full bg-emerald-50 text-emerald-600 rounded-lg py-2 px-4 hover:bg-emerald-100 transition-colors"
            >
              View Details
            </button>
          </div>
        </div>
      </div>

      <!-- Member Details Modal -->
      <div 
        v-if="selectedMember"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        @click.self="selectedMember = null"
      >
        <div class="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div class="p-6">
            <div class="flex justify-between items-start mb-6">
              <div>
                <h2 class="text-2xl font-bold text-emerald-800">{{ selectedMember.name }}</h2>
                <p class="text-emerald-600">{{ selectedMember.gym }}</p>
              </div>
              <button 
                @click="selectedMember = null"
                class="text-emerald-600 hover:text-emerald-800"
              >
                ✕
              </button>
            </div>

            <!-- Member Details -->
            <div class="space-y-6">
              <!-- Contact Info -->
              <div>
                <h3 class="text-lg font-semibold text-emerald-800 mb-2">Contact Information</h3>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <p class="text-sm text-emerald-600">Phone</p>
                    <p class="font-medium">{{ selectedMember.phone }}</p>
                  </div>
                  <div>
                    <p class="text-sm text-emerald-600">Email</p>
                    <p class="font-medium">{{ selectedMember.email }}</p>
                  </div>
                </div>
              </div>

              <!-- Monthly Statistics -->
              <div>
                <h3 class="text-lg font-semibold text-emerald-800 mb-2">Monthly Statistics</h3>
                <div class="space-y-4">
                  <div 
                    v-for="(month, index) in selectedMember.monthlyStats" 
                    :key="index"
                    class="bg-emerald-50 rounded-lg p-4"
                  >
                    <div class="flex justify-between items-center mb-2">
                      <h4 class="font-medium text-emerald-800">{{ month.month }}</h4>
                      <span class="text-emerald-600">${{ month.total.toFixed(2) }}</span>
                    </div>
                    <div class="space-y-2">
                      <div 
                        v-for="(transaction, tIndex) in month.transactions" 
                        :key="tIndex"
                        class="flex justify-between text-sm"
                      >
                        <span class="text-emerald-600">{{ transaction.date }}</span>
                        <span class="text-emerald-800">${{ transaction.amount.toFixed(2) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- QR Scanner Button -->
      <button 
        @click="showScanner = true"
        class="fixed bottom-6 right-6 bg-emerald-600 text-white rounded-full p-4 shadow-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        aria-label="Scan QR Code"
      >
        <!-- <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v-4m6 0h-2m-6 0H6m2 0h2M4 12h16M4 12c0-1.657 1.343-3 3-3s3 1.343 3 3-1.343 3-3 3-3-1.343-3-3zm12 0c0-1.657 1.343-3 3-3s3 1.343 3 3-1.343 3-3 3-3-1.343-3-3z" />
        </svg> -->
        QR
      </button>

      <!-- QR Scanner Modal -->
      <div 
        v-if="showScanner" 
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      >
        <div class="bg-white rounded-xl shadow-xl max-w-lg w-full">
          <div class="p-6">
            <div class="flex justify-between items-start mb-4">
              <h2 class="text-xl font-semibold text-emerald-800">Scan Member QR</h2>
              <button 
                @click="showScanner = false"
                class="text-emerald-600 hover:text-emerald-800"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <QRScanner @member-scanned="onMemberScanned" />
          </div>
        </div>
      </div>

      <!-- Purchase Modal -->
      <PurchaseModal
        v-if="showPurchaseModal"
        :member="selectedMember"
        @close="showPurchaseModal = false"
        @purchase-recorded="onPurchaseRecorded"
      />
    </div>
  </div>
</template>

<script>
import QRScanner from '~/components/QRScanner.vue'
import PurchaseModal from '~/components/PurchaseModal.vue'

export default {
  name: 'ShopDashboardPage',
  layout: 'default',
  components: {
    QRScanner,
    PurchaseModal
  },
  data() {
    return {
      searchQuery: '',
      selectedGym: '',
      sortBy: 'recent',
      selectedMember: null,
      gyms: [
        { id: 'gym1', name: 'Fitness First - Downtown' },
        { id: 'gym2', name: 'Gold\'s Gym - Central' },
        { id: 'gym3', name: 'Planet Fitness - West' }
      ],
      members: [
        {
          id: 1,
          name: 'John Doe',
          gym: 'Fitness First - Downtown',
          status: 'active',
          totalSpent: 450.75,
          cashback: 45.07,
          visits: 12,
          lastVisit: '2d ago',
          phone: '+1234567890',
          email: 'john@example.com',
          monthlyStats: [
            {
              month: 'March 2024',
              total: 150.25,
              transactions: [
                { date: 'Mar 15', amount: 75.25 },
                { date: 'Mar 10', amount: 75.00 }
              ]
            },
            {
              month: 'February 2024',
              total: 300.50,
              transactions: [
                { date: 'Feb 28', amount: 100.50 },
                { date: 'Feb 15', amount: 200.00 }
              ]
            }
          ]
        }
        // Add more sample members here
      ],
      showScanner: false,
      showPurchaseModal: false
    }
  },
  computed: {
    totalMembers() {
      return this.members.length
    },
    totalSales() {
      return this.members.reduce((sum, member) => sum + member.totalSpent, 0)
    },
    totalCashback() {
      return this.members.reduce((sum, member) => sum + member.cashback, 0)
    },
    monthlyRevenue() {
      // Calculate current month's revenue
      return this.members.reduce((sum, member) => {
        const currentMonthStats = member.monthlyStats[0]
        return sum + (currentMonthStats?.total || 0)
      }, 0)
    },
    filteredMembers() {
      let result = [...this.members]

      // Apply gym filter
      if (this.selectedGym) {
        result = result.filter(member => member.gym === this.selectedGym)
      }

      // Apply search
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        result = result.filter(member => 
          member.name.toLowerCase().includes(query) ||
          member.email.toLowerCase().includes(query) ||
          member.phone.includes(query)
        )
      }

      // Apply sorting
      switch (this.sortBy) {
        case 'spending':
          result.sort((a, b) => b.totalSpent - a.totalSpent)
          break
        case 'visits':
          result.sort((a, b) => b.visits - a.visits)
          break
        case 'recent':
        default:
          // Assuming members are already sorted by recent activity
          break
      }

      return result
    }
  },
  methods: {
    showMemberDetails(member) {
      this.selectedMember = member
    },
    async onMemberScanned(memberId) {
      try {
        // Find member from existing members array
        const member = this.members.find(m => m.id === parseInt(memberId))
        if (member) {
          this.selectedMember = member
          this.showScanner = false
          this.showPurchaseModal = true
        } else {
          // Handle member not found
          alert('Member not found')
        }
      } catch (error) {
        console.error('Failed to process QR code:', error)
        alert('Failed to process QR code')
      }
    },
    async onPurchaseRecorded(data) {
      try {
        // TODO: Add your purchase update API endpoint
        console.log('Purchase recorded:', data)
        
        // Update the member's data
        const member = this.members.find(m => m.id === data.memberId)
        if (member) {
          member.totalSpent += data.amount
          member.cashback += data.amount * 0.1 // 10% cashback
          member.visits += 1
          member.lastVisit = '1m ago'
          
          // Add to monthly stats
          const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' })
          const currentDate = new Date().toLocaleString('default', { month: 'short', day: 'numeric' })
          
          if (!member.monthlyStats[0] || member.monthlyStats[0].month !== currentMonth) {
            member.monthlyStats.unshift({
              month: currentMonth,
              total: data.amount,
              transactions: []
            })
          }
          
          member.monthlyStats[0].transactions.unshift({
            date: currentDate,
            amount: data.amount
          })
          member.monthlyStats[0].total += data.amount
        }

        this.showPurchaseModal = false
        // Show success message
        alert('Purchase recorded successfully!')
      } catch (error) {
        console.error('Failed to record purchase:', error)
        alert('Failed to record purchase')
      }
    }
  }
}
</script> 