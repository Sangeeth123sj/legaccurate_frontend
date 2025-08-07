<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
    <div class="w-full max-w-7xl">
      <!-- Dashboard Cards -->
<!-- Dashboard Cards -->
<div class="bg-white rounded-2xl shadow-xl p-8 mb-8">
  <!-- Top Bar: Title + Action Buttons -->
  <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
    <h2 class="text-2xl sm:text-3xl font-bold text-indigo-800">Dashboard</h2>
    <div class="mt-4 sm:mt-0 flex gap-4">
      <button
        class="bg-indigo-600 hover:bg-indigo-700 text-white text-sm sm:text-base font-medium px-5 py-2 rounded-lg shadow transition-all">
        Manage Contacts
      </button>
      <button
        class="bg-indigo-600 hover:bg-indigo-700 text-white text-sm sm:text-base font-medium px-5 py-2 rounded-lg shadow transition-all">
        Manage Agents
      </button>
    </div>
  </div>

<!-- Metrics -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

  <!-- Total Calls -->
  <div class="bg-indigo-50 rounded-xl p-6 flex flex-col items-center shadow-sm">
    <span class="text-indigo-700 font-medium mb-2">Total Calls</span>
    <span class="text-4xl font-bold text-indigo-800">{{ totalCalls }}</span>
  </div>

  <!-- Routed Call Success Rate -->
  <div class="bg-indigo-50 rounded-xl p-6 flex flex-col items-center shadow-sm">
    <span class="text-indigo-700 font-medium mb-2">Routed Call Success Rate</span>
    <span class="text-4xl font-bold text-indigo-800">{{ routedSuccessRate }}%</span>
  </div>

  <!-- Successful Transfers -->
  <div class="bg-indigo-50 rounded-xl p-6 flex flex-col items-center shadow-sm">
    <span class="text-indigo-700 font-medium mb-2">Successful Transfers</span>
    <span class="text-4xl font-bold text-indigo-800">{{ successfulTransfers }}</span>
  </div>

  <!-- Overall Satisfaction -->
  <div class="bg-indigo-50 rounded-xl p-6 flex flex-col items-center shadow-sm">
    <span class="text-indigo-700 font-medium mb-2">Overall Satisfaction</span>
    <span class="text-4xl font-bold text-indigo-800">{{ overallSatisfaction }}/5</span>
  </div>

  <!-- Average Call Duration -->
  <div class="bg-indigo-50 rounded-xl p-6 flex flex-col items-center shadow-sm">
    <span class="text-indigo-700 font-medium mb-2">Avg. Call Duration</span>
    <span class="text-4xl font-bold text-indigo-800">{{ avgCallDuration }}</span>
  </div>

  <!-- Out-of-Business-Hours Calls -->
  <div class="bg-indigo-50 rounded-xl p-6 flex flex-col items-center shadow-sm">
    <span class="text-indigo-700 font-medium mb-2">Out-of-Hours Calls</span>
    <span class="text-4xl font-bold text-indigo-800">{{ outOfHoursCalls }}</span>
  </div>

  <!-- Business Hours (Editable) -->
  <div class="bg-indigo-50 rounded-xl p-6 shadow-sm relative w-full">
    <div class="flex items-center justify-between mb-2 w-full">
      <span class="text-indigo-700 font-medium">Business Hours</span>
      <button @click="openEditHoursModal" title="Edit Hours">
        ✏️
      </button>
    </div>
    <div class="text-2xl font-bold text-indigo-800 text-center">
      {{ businessHoursStart }}:00 – {{ businessHoursEnd }}:00
    </div>
  </div>

  <!-- Most Routed Contact -->
  <div class="bg-indigo-50 rounded-xl p-6 shadow-sm">
    <span class="text-indigo-700 font-medium mb-2 block text-center">Most Routed Contact</span>
    <ul class="text-indigo-800 font-medium space-y-1">
      <li><strong>Name:</strong> {{ mostRoutedContact.name }}</li>
      <li><strong>Department:</strong> {{ mostRoutedContact.department }}</li>
      <li><strong>Extension:</strong> {{ mostRoutedContact.extension }}</li>
    </ul>
  </div>

</div>



</div>

      <!-- Call Listing Table -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <h2 class="text-2xl sm:text-3xl font-bold mb-6 text-indigo-800 text-center">Call Listing</h2>
        <div class="overflow-x-auto">
          <div v-if="isLoading" class="text-center py-8 text-indigo-600">Loading calls...</div>
          <div v-else-if="error" class="text-center py-8 text-red-600">{{ error }}</div>
          <div v-else-if="noCallData" class="text-center py-8 text-gray-500">No call recordings.</div>
          <table v-else class="w-full text-left border-collapse">
            <thead>
              <tr class="text-indigo-700 font-semibold bg-indigo-50">
                <th class="py-4 px-3 text-left border-b border-indigo-200 w-1/6">Call ID</th>
                <th class="py-4 px-3 text-left border-b border-indigo-200 w-1/6">Agent ID</th>
                <th class="py-4 px-3 text-left border-b border-indigo-200 w-1/8">Start Time</th>
                <th class="py-4 px-3 text-center border-b border-indigo-200 w-1/12">Duration</th>
                <th class="py-4 px-3 text-center border-b border-indigo-200 w-1/8">Sentiment Score</th>
                <th class="py-4 px-3 text-center border-b border-indigo-200 w-1/4">Recording</th>
                <th class="py-4 px-3 text-center border-b border-indigo-200 w-1/12">Download</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="call in calls" :key="call.callId" class="border-b border-indigo-100 hover:bg-indigo-50 transition-colors">
                <td class="py-4 px-3 align-top">
                  <div class="text-sm text-gray-900 break-all" :title="call.callId">
                    {{ call.callId }}
                  </div>
                </td>
                <td class="py-4 px-3 align-top">
                  <div class="text-sm text-gray-900 break-all" :title="call.agentId">
                    {{ call.agentId }}
                  </div>
                </td>
                <td class="py-4 px-3 align-top">
                  <div class="text-sm text-gray-900 whitespace-nowrap">
                    {{ call.startTime }}
                  </div>
                </td>
                <td class="py-4 px-3 text-center align-top">
                  <div class="text-sm text-gray-900">
                    {{ call.duration }} seconds
                  </div>
                </td>
                <td class="py-4 px-3 text-center align-top">
                  <span :class="[
                    'inline-block px-3 py-1 rounded-full text-xs font-semibold',
                    call.sentimentScore > 0.5 ? 'bg-green-100 text-green-700' :
                    call.sentimentScore < 0 ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  ]">
                    {{ call.sentimentScore }}
                  </span>
                </td>
                <td class="py-4 px-3 text-center align-top">
                  <template v-if="call.recordingUrl">
                    <audio :src="call.recordingUrl" controls class="w-full max-w-xs mx-auto" preload="none">
                      Your browser does not support the audio element.
                    </audio>
                  </template>
                  <template v-else>
                    <span class="text-gray-400 text-sm">No recording</span>
                  </template>
                </td>
                <td class="py-4 px-3 text-center align-top">
                  <template v-if="call.recordingUrl">
                    <a :href="call.recordingUrl" :download="'recording_' + call.callId + '.mp3'" 
                       class="text-indigo-600 hover:text-indigo-800 hover:underline text-sm font-medium">
                      Download
                    </a>
                  </template>
                  <template v-else>
                    <span class="text-gray-400 text-sm">No file</span>
                  </template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: 'default',
  name: 'DashboardPage',
  data() {
    return {
      // Core metrics
      successfulTransfers: 120,
      totalCalls: 500,
      routedSuccessRate: 85,
      avgCallDuration: '3:45',
      overallSatisfaction: 4.5,

      // New metrics
      outOfHoursCalls: 37,
      businessHoursStart: 9,
      businessHoursEnd: 18,
      mostRoutedContact: {
        name: 'Sarah Patel',
        department: 'Customer Support',
        extension: '3021'
      },

      // Example transactions (can be reused in other components)
      transactions: [
        {
          id: 1,
          date: 'April 15, 2024',
          payer: 'John Doe',
          amount: 250.0,
          status: 'Pending',
          sync: 'Not Synced',
        },
        {
          id: 2,
          date: 'April 14, 2024',
          payer: 'Jane Smith',
          amount: 100.0,
          status: 'Paid',
          sync: 'Success',
        },
        {
          id: 4,
          date: 'April 13, 2024',
          payer: 'Michael Johnson',
          amount: 160.0,
          status: 'Failed',
          sync: 'Not Synced',
        },
      ],

      // Call-related states
      calls: [],
      isLoading: false,
      error: null,
      noCallData: false,
    };
  },

  computed: {
    totalTransactions() {
      return this.transactions.length;
    },
    pendingAmount() {
      return this.transactions
        .filter((tx) => tx.status === 'Pending')
        .reduce((sum, tx) => sum + Number(tx.amount), 0);
    },
  },
  methods: {
    formatToCST(utcTimeString) {
      if (!utcTimeString) return '';
      
      const date = new Date(utcTimeString);
      
      // Convert to CST (Central Standard Time)
      const options = {
        timeZone: 'America/Chicago',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      
      return date.toLocaleString('en-US', options) + ' CST';
    },
    async fetchCalls() {
      this.isLoading = true;
      this.error = null;
      this.noCallData = false;
      try {
        const response = await this.$api.get('api/core/retell/list-calls');
        if (
          Array.isArray(response.data) &&
          response.data.length === 1 &&
          response.data[0].message === 'No call data found.'
        ) {
          this.noCallData = true;
          this.calls = [];
        } else {
          this.calls = response.data.map((call) => ({
            callId: call.call_id,
            agentId: call.agent_id,
            startTime: this.formatToCST(call.start_time),
            duration: call.duration,
            sentimentScore: call.sentiment_score,
            recordingUrl: call.retell_recording_url,
          }));
        }
      } catch (err) {
        this.error = 'Failed to load calls';
      } finally {
        this.isLoading = false;
      }
    },
  },
  mounted() {
    this.fetchCalls();
  },
};
</script>



<style scoped>

.info-icon {
  font-size: 1rem;
  cursor: pointer;
  color: #666;
}
.info-icon:hover {
  color: #f26b21;
}
</style>