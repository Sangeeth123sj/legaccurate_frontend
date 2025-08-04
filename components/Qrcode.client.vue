<!-- ComponentOne.vue -->
<template>
  <div>
    <section class="row container">
      <div class="row__left p-0">
        <p>Share the QR code</p>
      </div>
      <img v-if="qrCodeValue"
        :src="'data:image/png;base64,' + qrCodeValue"
        alt="QR Code"
        title="QR Code"
        class="qr-styling p-0"
      />
      <div v-else class="spinner-border" style="width: 6rem; height: 6rem;" role="status"></div>
    </section>
    <footer>
      <address>
        <!-- &copy; 2022. Built with Nuxt.js -->
      </address>
    </footer>
  </div>
</template>

<script>
import axios from "axios";
const baseUrl = import.meta.env.VITE_APP_API_BASE_URL;
export default {
  props: {
    qrCode: {
      type: String,
      default: "loading",
    },
  },
  data() {
    return {
      qrCodeValue: null, // QR code in base64 format
    };
  },
  async mounted() {
    // await this.fetchQRCode();
    this.qrCodeValue = 'hellooo';
  },
  methods: {
    async fetchQRCode() {
      // Encode the flyerUrl to ensure it's treated as a single query parameter
      const encodedUrl = encodeURIComponent(this.qrCode);

      try {
        const response = await axios.post(baseUrl+'/api/v1/org/event-qr?data='+ encodedUrl);
        this.qrCodeValue = response.data;
      } catch (error) {
        console.error("Failed to fetch QR code:", error);
      }
    },
  },
};
</script>

<style>
.qr-styling {
  height: 150px;
  width: 150px;
}
</style>
