<template>
  <div class="bg-white p-6 rounded-xl shadow-lg">
    <h2 class="text-lg font-semibold text-emerald-800 mb-4">Your Rewards QR Code</h2>
    <div class="flex justify-center mb-4">
      <vue-qr
        :text="qrData"
        :size="200"
        :margin="0"
        :logoScale="0.2"
        :logoMargin="2"
        :logoCornerRadius="8"
        class="rounded-lg"
      />
    </div>
    <p class="text-sm text-emerald-600 text-center">
      Show this QR code to the shop to record your purchase
    </p>
  </div>
</template>

<script>
import VueQr from 'vue-qr'

export default {
  name: 'UserQRCode',
  components: {
    VueQr
  },
  props: {
    userId: {
      type: String,
      required: true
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
  }
}
</script> 