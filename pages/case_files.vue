<template>
  <div class="container mx-auto max-w-6xl p-6">
    <div class="flex items-center justify-between gap-3 mb-4">
      <h1 class="text-2xl font-semibold">Case Files</h1>
      <input
        v-model="q"
        type="search"
        placeholder="Search cases..."
        class="w-full max-w-md px-3 py-2 rounded-lg border bg-white"
      />
    </div>

    <div v-if="filteredCases.length === 0" class="text-gray-500 py-16 text-center">
      No cases found.
    </div>

    <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="c in paginated"
        :key="c.id"
        class="rounded-xl border bg-white overflow-hidden hover:shadow transition"
      >
        <img
          class="w-full h-40 object-cover"
          :src="`https://picsum.photos/seed/${c.id}/600/400`"
          :alt="`Case ${c.title}`"
          loading="lazy"
        />
        <div class="p-4">
          <h3 class="font-medium text-gray-900 line-clamp-1">{{ c.title }}</h3>
          <p class="text-sm text-gray-500 mt-1">{{ formatDate(c.createdAt) }}</p>

          <!-- If you have routes for detail pages, use router-link -->
          <!-- <router-link :to="`/case-files/${c.id}`" class="text-blue-600 text-sm mt-3 inline-block">Open</router-link> -->
        </div>
      </article>
    </div>

    <!-- Pagination (simple) -->
    <div v-if="filteredCases.length > pageSize" class="flex items-center justify-center gap-2 mt-6">
      <button class="px-3 py-1 border rounded disabled:opacity-40" :disabled="page===1" @click="page--">Prev</button>
      <span class="text-sm text-gray-600">Page {{ page }} of {{ totalPages }}</span>
      <button class="px-3 py-1 border rounded disabled:opacity-40" :disabled="page===totalPages" @click="page++">Next</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "CaseFiles",
  data() {
    return {
      q: "",
      page: 1,
      pageSize: 9,
      cases: [
        { id: "CF-1001", title: "Breach of Contract – Acme vs. Globex", createdAt: "2023-01-03T15:00:00Z" },
        { id: "CF-1002", title: "Property Dispute – Rivera Estate", createdAt: "2023-02-10T11:20:00Z" },
        { id: "CF-1003", title: "IP Infringement – Nova Labs", createdAt: "2023-03-21T09:05:00Z" },
        { id: "CF-1004", title: "Employment Claim – Jane D.", createdAt: "2023-04-02T18:30:00Z" },
        { id: "CF-1005", title: "M&A Diligence – Orion-Helix", createdAt: "2023-05-14T07:45:00Z" },
        { id: "CF-1006", title: "Insurance Appeal – Patel vs. NorthStar", createdAt: "2023-06-01T12:10:00Z" },
        { id: "CF-1007", title: "Tax Advisory – Zenith Holdings", createdAt: "2023-07-08T14:55:00Z" },
        { id: "CF-1008", title: "Data Privacy Review – ByteBridge", createdAt: "2023-08-19T20:15:00Z" },
        { id: "CF-1009", title: "Vendor Dispute – Harbor & Co.", createdAt: "2023-09-05T05:40:00Z" },
        { id: "CF-1010", title: "Lease Renewal – Lakeside Plaza", createdAt: "2023-10-23T10:00:00Z" },
        { id: "CF-1011", title: "Compliance Audit – MapleCare", createdAt: "2023-11-11T16:25:00Z" },
        { id: "CF-1012", title: "NDA Violation – Project Falcon", createdAt: "2023-12-29T22:05:00Z" },
        { id: "CF-1013", title: "Loan Agreement – BlueRock", createdAt: "2024-01-15T08:00:00Z" },
        { id: "CF-1014", title: "Vendor Onboarding – Sunbeam", createdAt: "2024-02-18T13:35:00Z" },
        { id: "CF-1015", title: "Customer Complaint – SwiftShip", createdAt: "2024-03-02T17:50:00Z" },
        { id: "CF-1016", title: "Arbitration – Kairo vs. Orion", createdAt: "2024-04-25T04:10:00Z" },
        { id: "CF-1017", title: "Acquisition Review – TerraCore", createdAt: "2024-05-09T19:45:00Z" },
        { id: "CF-1018", title: "Trademark Filing – AlphaMark", createdAt: "2024-06-30T12:00:00Z" },
      ],
    };
  },
  computed: {
    filteredCases() {
      const q = this.q.trim().toLowerCase();
      const list = q
        ? this.cases.filter(
            (c) =>
              c.title.toLowerCase().includes(q) ||
              String(c.id).toLowerCase().includes(q)
          )
        : this.cases;
      // newest first
      return [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    totalPages() {
      return Math.max(1, Math.ceil(this.filteredCases.length / this.pageSize));
    },
    paginated() {
      const start = (this.page - 1) * this.pageSize;
      return this.filteredCases.slice(start, start + this.pageSize);
    },
  },
  watch: {
    q() {
      // reset to page 1 on new search
      this.page = 1;
    },
  },
  methods: {
    formatDate(iso) {
      const d = new Date(iso);
      let h = d.getHours();
      const m = String(d.getMinutes()).padStart(2, "0");
      const ampm = h >= 12 ? "pm" : "am";
      h = h % 12 || 12;
      const day = d.getDate();
      const monthNames = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December",
      ];
      const month = monthNames[d.getMonth()];
      const year = d.getFullYear();
      return `${h}:${m}${ampm} ${day} ${month}, ${year}`;
    },
  },
};
</script>

<style scoped>
/* optional: clamp one-line titles without adding a dependency */
.line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}
</style>
