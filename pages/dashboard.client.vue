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
        @click="openContactsModal"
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

    <!-- Contacts Management Modal -->
    <div v-if="showContactsModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <div class="p-8">
          <!-- Modal Header -->
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl sm:text-3xl font-bold text-indigo-800">Manage Contacts</h2>
            <div class="flex gap-4">
              <button
                @click="addNewContact"
                class="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2 rounded-lg shadow transition-all">
                Add Contact
              </button>
              <button
                @click="closeContactsModal"
                class="text-gray-500 hover:text-gray-700 font-medium px-4 py-2 rounded-lg border border-gray-300 hover:border-gray-400 transition-all">
                Close
              </button>
            </div>
          </div>

          <!-- Contacts Table -->
          <div class="overflow-x-auto max-h-[60vh] overflow-y-auto">
            <div v-if="contactsLoading" class="text-center py-8 text-indigo-600">Loading contacts...</div>
            <div v-else-if="contactsError" class="text-center py-8 text-red-600">{{ contactsError }}</div>
            <div v-else-if="contacts.length === 0 && !isAddingContact" class="text-center py-8 text-gray-500">No contacts found</div>
            <table v-else class="w-full text-left border-collapse">
              <thead>
                <tr class="text-indigo-700 font-semibold bg-indigo-50">
                  <th class="py-4 px-3 text-left border-b border-indigo-200">Name</th>
                  <th class="py-4 px-3 text-left border-b border-indigo-200">Job Title</th>
                  <th class="py-4 px-3 text-left border-b border-indigo-200">Search Term</th>
                  <th class="py-4 px-3 text-left border-b border-indigo-200">Phone Extension</th>
                  <th class="py-4 px-3 text-left border-b border-indigo-200">Email</th>
                  <th class="py-4 px-3 text-left border-b border-indigo-200">Notification Phone</th>
                  <th class="py-4 px-3 text-center border-b border-indigo-200">Actions</th>
                </tr>
              </thead>
              <tbody>
                <!-- Existing Contacts -->
                <tr v-for="contact in contacts" :key="contact.id" 
                    :class="[
                      'border-b border-indigo-100 transition-colors',
                      editingContactId === contact.id ? 'bg-yellow-50' : 'hover:bg-indigo-50'
                    ]">
                  
                  <!-- Name Column -->
                  <td class="py-4 px-3">
                    <template v-if="editingContactId === contact.id">
                      <input
                        v-model="editingContact.person_name"
                        type="text"
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </template>
                    <template v-else>
                      {{ contact.name }}
                    </template>
                  </td>
                  
                  <!-- Job Title Column -->
                  <td class="py-4 px-3">
                    <template v-if="editingContactId === contact.id">
                      <input
                        v-model="editingContact.job_title"
                        type="text"
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </template>
                    <template v-else>
                      {{ contact.jobTitle }}
                    </template>
                  </td>
                  
                  <!-- Search Term Column -->
                  <td class="py-4 px-3">
                    <template v-if="editingContactId === contact.id">
                      <input
                        v-model="editingContact.search_term"
                        type="text"
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </template>
                    <template v-else>
                      {{ contact.searchTerm }}
                    </template>
                  </td>
                  
                  <!-- Phone Extension Column -->
                  <td class="py-4 px-3">
                    <template v-if="editingContactId === contact.id">
                      <input
                        v-model="editingContact.phone_extension"
                        type="text"
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </template>
                    <template v-else>
                      {{ contact.phoneExtension }}
                    </template>
                  </td>
                  
                  <!-- Email Column -->
                  <td class="py-4 px-3">
                    <template v-if="editingContactId === contact.id">
                      <input
                        v-model="editingContact.email"
                        type="email"
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </template>
                    <template v-else>
                      {{ contact.email }}
                    </template>
                  </td>
                  
                  <!-- Notification Phone Column -->
                  <td class="py-4 px-3">
                    <template v-if="editingContactId === contact.id">
                      <input
                        v-model="editingContact.notification_phone"
                        type="text"
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </template>
                    <template v-else>
                      {{ contact.notificationPhone }}
                    </template>
                  </td>
                  
                  <!-- Actions Column -->
                  <td class="py-4 px-3 text-center">
                    <div class="flex justify-center gap-2">
                      <template v-if="editingContactId === contact.id">
                        <!-- Save/Cancel buttons when editing -->
                        <button
                          @click="saveEditContact"
                          :disabled="isSavingEdit"
                          class="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-3 py-1 rounded text-sm font-medium transition-all"
                        >
                          {{ isSavingEdit ? 'Saving...' : 'Save' }}
                        </button>
                        <button
                          @click="cancelEditContact"
                          class="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm font-medium transition-all"
                        >
                          Cancel
                        </button>
                      </template>
                      <template v-else>
                        <!-- Edit/Delete buttons when not editing -->
                        <button 
                          @click="startEditContact(contact)"
                          class="text-indigo-600 hover:text-indigo-800 p-1" 
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button 
                          @click="deleteContact(contact)"
                          class="text-red-600 hover:text-red-800 p-1" 
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </template>
                    </div>
                  </td>
                </tr>
                
                <!-- New Contact Row (when adding) -->
                <tr v-if="isAddingContact" class="border-b border-indigo-100 bg-green-50">
                  <td class="py-4 px-3">
                    <input
                      v-model="newContact.person_name"
                      type="text"
                      placeholder="Enter name"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </td>
                  <td class="py-4 px-3">
                    <input
                      v-model="newContact.job_title"
                      type="text"
                      placeholder="Enter job title"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </td>
                  <td class="py-4 px-3">
                    <input
                      v-model="newContact.search_term"
                      type="text"
                      placeholder="Enter search term"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </td>
                  <td class="py-4 px-3">
                    <input
                      v-model="newContact.phone_extension"
                      type="text"
                      placeholder="Enter extension"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </td>
                  <td class="py-4 px-3">
                    <input
                      v-model="newContact.email"
                      type="email"
                      placeholder="Enter email"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                  </td>
                  <td class="py-4 px-3">
                    <input
                      v-model="newContact.notification_phone"
                      type="text"
                      placeholder="Enter notification phone"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </td>
                  <td class="py-4 px-3 text-center">
                    <div class="flex justify-center gap-2">
                      <button
                        @click="saveNewContact"
                        :disabled="isSavingContact"
                        class="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-3 py-1 rounded text-sm font-medium transition-all"
                      >
                        {{ isSavingContact ? 'Saving...' : 'Save' }}
                      </button>
                      <button
                        @click="cancelAddContact"
                        class="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm font-medium transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Success/Error Notification -->
    <div v-if="notification.show" 
         class="fixed top-4 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg transition-all duration-300 transform"
         :class="[
           notification.type === 'success' ? 'bg-green-100 border border-green-400 text-green-700' : 'bg-red-100 border border-red-400 text-red-700'
         ]">
      <!-- Tick or X Icon -->
      <div class="flex-shrink-0">
        <svg v-if="notification.type === 'success'" 
             class="w-6 h-6 text-green-600" 
             fill="currentColor" 
             viewBox="0 0 20 20">
          <path fill-rule="evenodd" 
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" 
                clip-rule="evenodd" />
        </svg>
        <svg v-else 
             class="w-6 h-6 text-red-600" 
             fill="currentColor" 
             viewBox="0 0 20 20">
          <path fill-rule="evenodd" 
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" 
                clip-rule="evenodd" />
        </svg>
      </div>
      
      <!-- Message Text -->
      <span class="font-medium">{{ notification.message }}</span>
      
      <!-- Close Button -->
      <button @click="hideNotification" 
              class="flex-shrink-0 ml-4 text-gray-500 hover:text-gray-700 transition-colors">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" 
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" 
                clip-rule="evenodd" />
        </svg>
      </button>
    </div>

    <!-- Delete Confirmation Modal -->
    <div v-if="deleteConfirmation.show" 
         class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        <div class="text-center">
          <!-- Warning Icon -->
          <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <svg class="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          
          <!-- Title -->
          <h3 class="text-lg font-medium text-gray-900 mb-2">Delete Contact</h3>
          
          <!-- Message -->
          <p class="text-sm text-gray-500 mb-6">
            Are you sure you want to delete 
            <span class="font-semibold text-gray-900">{{ deleteConfirmation.contact?.name }}</span>?
            <br>This action cannot be undone.
          </p>
          
          <!-- Buttons -->
          <div class="flex gap-3 justify-center">
            <button
              @click="cancelDelete"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancel
            </button>
            <button
              @click="confirmDelete"
              :disabled="deleteConfirmation.isDeleting"
              class="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ deleteConfirmation.isDeleting ? 'Deleting...' : 'Delete' }}
            </button>
          </div>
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

      // Contacts modal states
      showContactsModal: false,
      contacts: [],
      contactsLoading: false,
      contactsError: null,
      isAddingContact: false,
      isSavingContact: false,
      newContact: {
        person_name: '',
        job_title: '',
        search_term: '',
        phone_extension: '',
        email: '',
        notification_phone: ''
      },
      // Edit contact states
      editingContactId: null,
      editingContact: {
        person_name: '',
        job_title: '',
        search_term: '',
        phone_extension: '',
        email: '',
        notification_phone: ''
      },
      isSavingEdit: false,
      
      // Notification system
      notification: {
        show: false,
        message: '',
        type: 'success' // 'success', 'error'
      },
      
      // Delete confirmation
      deleteConfirmation: {
        show: false,
        contact: null,
        isDeleting: false
      },
      
      // Cache system
      contactsCache: {
        data: null,
        timestamp: null,
        ttl: 300000 // 5 minutes in milliseconds
      },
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

    // Contacts Modal Methods
    openContactsModal() {
      this.showContactsModal = true;
      this.fetchContacts(); // Will use cache if valid
    },

    closeContactsModal() {
      this.showContactsModal = false;
      this.resetContactsForm();
    },

    async fetchContacts(forceRefresh = false) {
      // Check cache first (unless force refresh is requested)
      if (!forceRefresh && this.isCacheValid()) {
        this.contacts = this.contactsCache.data;
        return;
      }
      
      this.contactsLoading = true;
      this.contactsError = null;
      try {
        // Optimized API call with timeout
        const response = await Promise.race([
          this.$api.get('/api/core/retell/list_contacts'),
          new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Request timeout')), 10000)
          )
        ]);
        
        // Simplified mapping - backend now returns consistent structure
        const mappedContacts = (response.data || []).map(contact => ({
          id: contact.id,
          name: contact.person_name,
          jobTitle: contact.job_title,
          searchTerm: contact.search_term,
          phoneExtension: contact.phone_extension,
          email: contact.email,
          notificationPhone: contact.notification_contact
        }));
        
        // Update cache and contacts
        this.updateContactsCache(mappedContacts);
        this.contacts = mappedContacts;
        
      } catch (err) {
        this.contactsError = err.message === 'Request timeout' 
          ? 'Request timeout - please try again' 
          : 'Failed to load contacts';
        console.error('Error fetching contacts:', err);
      } finally {
        this.contactsLoading = false;
      }
    },

    // Cache helper methods
    isCacheValid() {
      if (!this.contactsCache.data || !this.contactsCache.timestamp) {
        return false;
      }
      const now = Date.now();
      return (now - this.contactsCache.timestamp) < this.contactsCache.ttl;
    },

    updateContactsCache(contacts) {
      this.contactsCache.data = [...contacts]; // Create a copy
      this.contactsCache.timestamp = Date.now();
    },

    invalidateContactsCache() {
      this.contactsCache.data = null;
      this.contactsCache.timestamp = null;
    },

    addNewContact() {
      this.isAddingContact = true;
      this.resetNewContactForm();
    },

    cancelAddContact() {
      this.isAddingContact = false;
      this.resetNewContactForm();
    },

    async saveNewContact() {
      if (!this.isValidNewContact()) {
        this.showNotification('Please fill in all required fields (Name, Job Title, Search Term)', 'error');
        return;
      }

      this.isSavingContact = true;
      try {
        const contactData = {
          person_name: this.newContact.person_name,
          job_title: this.newContact.job_title,
          search_term: this.newContact.search_term,
          phone_extension: this.newContact.phone_extension,
          email: this.newContact.email,
          notification_contact: this.newContact.notification_phone
        };

        const response = await this.$api.post('/api/core/retell/create_contact', contactData);
        
        console.log('Created contact response:', response.data);
        
        // Add the newly created contact to the list directly
        const newContact = {
          id: response.data.id,
          name: response.data.person_name,
          jobTitle: response.data.job_title,
          searchTerm: response.data.search_term,
          phoneExtension: response.data.phone_extension,
          email: response.data.email,
          notificationPhone: response.data.notification_contact
        };
        
        // Add to the beginning of the contacts array
        this.contacts.unshift(newContact);
        
        // Invalidate cache to ensure fresh data on next fetch
        this.invalidateContactsCache();
        
        // Reset form
        this.isAddingContact = false;
        this.resetNewContactForm();
        
        this.showNotification('Contact created successfully!', 'success');
      } catch (err) {
        console.error('Error creating contact:', err);
        this.showNotification('Failed to create contact. Please try again.', 'error');
      } finally {
        this.isSavingContact = false;
      }
    },

    resetContactsForm() {
      this.isAddingContact = false;
      this.isSavingContact = false;
      this.editingContactId = null;
      this.isSavingEdit = false;
      this.resetNewContactForm();
      this.resetEditContactForm();
    },

    resetNewContactForm() {
      this.newContact = {
        person_name: '',
        job_title: '',
        search_term: '',
        phone_extension: '',
        email: '',
        notification_phone: ''
      };
    },

    isValidNewContact() {
      return this.newContact.person_name.trim() && 
             this.newContact.job_title.trim() && 
             this.newContact.search_term.trim();
    },

    // Edit Contact Methods
    startEditContact(contact) {
      console.log('Starting edit for contact:', contact);
      
      if (!contact.id) {
        this.showNotification('Error: Contact ID is missing. Cannot edit this contact.', 'error');
        console.error('Contact object missing ID:', contact);
        return;
      }
      
      this.editingContactId = contact.id;
      this.editingContact = {
        person_name: contact.name,
        job_title: contact.jobTitle,
        search_term: contact.searchTerm,
        phone_extension: contact.phoneExtension,
        email: contact.email,
        notification_phone: contact.notificationPhone
      };
    },

    async saveEditContact() {
      if (!this.isValidEditContact()) {
        this.showNotification('Please fill in all required fields (Name, Job Title, Search Term)', 'error');
        return;
      }

      if (!this.editingContactId) {
        this.showNotification('Error: Contact ID is missing. Cannot save changes.', 'error');
        console.error('editingContactId is:', this.editingContactId);
        return;
      }

      console.log('Saving contact with ID:', this.editingContactId);
      this.isSavingEdit = true;
      try {
        const contactData = {
          person_name: this.editingContact.person_name,
          job_title: this.editingContact.job_title,
          search_term: this.editingContact.search_term,
          phone_extension: this.editingContact.phone_extension,
          email: this.editingContact.email,
          notification_contact: this.editingContact.notification_phone
        };

        const response = await this.$api.put(`/api/core/retell/edit_contact/${this.editingContactId}`, contactData);
        
        // Update the contact in the local array (no need to refetch)
        const contactIndex = this.contacts.findIndex(c => c.id === this.editingContactId);
        if (contactIndex !== -1) {
          this.contacts[contactIndex] = {
            ...this.contacts[contactIndex],
            name: this.editingContact.person_name,
            jobTitle: this.editingContact.job_title,
            searchTerm: this.editingContact.search_term,
            phoneExtension: this.editingContact.phone_extension,
            email: this.editingContact.email,
            notificationPhone: this.editingContact.notification_phone
          };
        }
        
        // Invalidate cache to ensure fresh data on next fetch
        this.invalidateContactsCache();
        
        // Reset edit state
        this.editingContactId = null;
        this.resetEditContactForm();
        
        this.showNotification('Contact updated successfully!', 'success');
      } catch (err) {
        console.error('Error updating contact:', err);
        this.showNotification('Failed to update contact. Please try again.', 'error');
      } finally {
        this.isSavingEdit = false;
      }
    },

    cancelEditContact() {
      this.editingContactId = null;
      this.resetEditContactForm();
    },

    resetEditContactForm() {
      this.editingContact = {
        person_name: '',
        job_title: '',
        search_term: '',
        phone_extension: '',
        email: '',
        notification_phone: ''
      };
    },

    isValidEditContact() {
      return this.editingContact.person_name.trim() && 
             this.editingContact.job_title.trim() && 
             this.editingContact.search_term.trim();
    },

    // Delete Contact Methods
    deleteContact(contact) {
      if (!contact.id) {
        this.showNotification('Error: Contact ID is missing. Cannot delete this contact.', 'error');
        console.error('Contact object missing ID:', contact);
        return;
      }

      // Show confirmation modal
      this.deleteConfirmation.show = true;
      this.deleteConfirmation.contact = contact;
      this.deleteConfirmation.isDeleting = false;
    },

    async confirmDelete() {
      const contact = this.deleteConfirmation.contact;
      this.deleteConfirmation.isDeleting = true;

      try {
        console.log('Deleting contact with ID:', contact.id);
        
        const response = await this.$api.delete(`/api/core/retell/delete_contact/${contact.id}`);
        
        // Remove the contact from the local array
        const contactIndex = this.contacts.findIndex(c => c.id === contact.id);
        if (contactIndex !== -1) {
          this.contacts.splice(contactIndex, 1);
        }
        
        // Invalidate cache to ensure fresh data on next fetch
        this.invalidateContactsCache();
        
        // Hide the modal
        this.deleteConfirmation.show = false;
        this.deleteConfirmation.contact = null;
        
        this.showNotification('Contact deleted successfully!', 'success');
      } catch (err) {
        console.error('Error deleting contact:', err);
        this.showNotification('Failed to delete contact. Please try again.', 'error');
        
        // Hide the modal even on error
        this.deleteConfirmation.show = false;
        this.deleteConfirmation.contact = null;
      } finally {
        this.deleteConfirmation.isDeleting = false;
      }
    },

    cancelDelete() {
      this.deleteConfirmation.show = false;
      this.deleteConfirmation.contact = null;
      this.deleteConfirmation.isDeleting = false;
    },

    // Notification Methods
    showNotification(message, type = 'success') {
      this.notification.show = true;
      this.notification.message = message;
      this.notification.type = type;
      
      // Auto-hide after 4 seconds
      setTimeout(() => {
        this.hideNotification();
      }, 4000);
    },

    hideNotification() {
      this.notification.show = false;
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