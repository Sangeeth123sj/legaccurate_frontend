<template>
  <div class="bg-white p-6 rounded-xl shadow-lg">
    <h2 class="text-lg font-semibold text-emerald-800 mb-4">Scan Member QR Code</h2>
    <div class="relative">
      <qrcode-stream @decode="onDecode" @init="onInit">
        <div class="absolute inset-0 flex items-center justify-center" v-if="error">
          <span class="text-red-500">{{ error }}</span>
        </div>
      </qrcode-stream>
    </div>
  </div>
</template>

<script>
import { QrcodeStream } from 'vue-qrcode-reader'

export default {
  name: 'QRScanner',
  components: {
    QrcodeStream
  },
  data() {
    return {
      error: ''
    }
  },
  methods: {
    async onInit(promise) {
      try {
        await promise
      } catch (error) {
        if (error.name === 'NotAllowedError') {
          this.error = 'ERROR: Camera access denied'
        } else if (error.name === 'NotFoundError') {
          this.error = 'ERROR: No camera found'
        } else {
          this.error = 'ERROR: Camera error'
        }
      }
    },
    onDecode(decodedString) {
      try {
        const data = JSON.parse(decodedString)
        this.$emit('member-scanned', data.id)
      } catch (error) {
        console.error('Invalid QR code:', error)
      }
    }
  }
}
</script> 