<template>
  <div class="min-h-screen bg-emerald-50">
    <main class="max-w-4xl mx-auto py-8 px-4">
      <!-- Dashboard Cards -->
      <div class="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <h2 class="text-2xl font-bold mb-6 text-emerald-800">Transaction Dashboard</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div class="bg-emerald-50 rounded-xl p-6 flex flex-col items-start">
            <span class="text-emerald-700 font-medium mb-2">Total Transactions</span>
            <span class="text-4xl font-bold text-emerald-800">{{ totalTransactions }}</span>
          </div>
          <div class="bg-emerald-50 rounded-xl p-6 flex flex-col items-start">
            <span class="text-emerald-700 font-medium mb-2">Pending Amount</span>
            <span class="text-4xl font-bold text-emerald-800">${{ pendingAmount.toLocaleString(undefined, {minimumFractionDigits: 2}) }}</span>
          </div>
        </div>
      </div>

      <!-- Transactions Table -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <h2 class="text-2xl font-bold mb-6 text-emerald-800">Transactions</h2>
        <div class="overflow-x-auto">
          <table class="min-w-full text-left">
            <thead>
              <tr class="text-emerald-700 font-semibold">
                <th class="py-2 px-4">Date</th>
                <th class="py-2 px-4">Payer</th>
                <th class="py-2 px-4">Amount</th>
                <th class="py-2 px-4">Status</th>
                <th class="py-2 px-4">Sync Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="tx in transactions" :key="tx.id" class="border-t border-emerald-100">
                <td class="py-2 px-4">{{ tx.date }}</td>
                <td class="py-2 px-4">{{ tx.payer }}</td>
                <td class="py-2 px-4 font-semibold">${{ Number(tx.amount).toLocaleString(undefined, {minimumFractionDigits: 2}) }}</td>
                <td class="py-2 px-4">
                  <span
                    :class="[
                      'px-3 py-1 rounded-full text-xs font-semibold',
                      tx.status === 'Pending' ? 'bg-emerald-100 text-emerald-700' :
                      tx.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' :
                      'bg-red-100 text-red-700'
                    ]"
                  >
                    {{ tx.status }}
                  </span>
                </td>
                <td class="py-2 px-4">
                  <span
                    :class="[
                      'px-3 py-1 rounded-full text-xs font-semibold',
                      tx.sync === 'Success' ? 'bg-emerald-50 text-emerald-700' :
                      tx.sync === 'Error' ? 'bg-red-100 text-red-700' :
                      'bg-emerald-100 text-emerald-700'
                    ]"
                  >
                    {{ tx.sync }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  layout: 'default',
  name: 'DashboardPage',
  data() {
    return {
      transactions: [
        {
          id: 1,
          date: 'April 15, 2024',
          payer: 'John Doe',
          amount: 250.00,
          status: 'Pending',
          sync: 'Not Synced'
        },
        {
          id: 2,
          date: 'April 14, 2024',
          payer: 'Jane Smith',
          amount: 100.00,
          status: 'Paid',
          sync: 'Success'
        },
        {
          id: 4,
          date: 'April 13, 2024',
          payer: 'Michael Johnson',
          amount: 160.00,
          status: 'Failed',
          sync: 'Not Synced'
        }
      ]
    }
  },
  computed: {
    totalTransactions() {
      return this.transactions.length;
    },
    pendingAmount() {
      return this.transactions
        .filter(tx => tx.status === 'Pending')
        .reduce((sum, tx) => sum + Number(tx.amount), 0);
    }
  },
  methods: {
  },
}
</script>