<template>
  <div class="min-h-screen bg-white text-gray-800">
    <!-- Hero -->
    <section class="border-b bg-gray-50">
      <div class="max-w-6xl mx-auto px-6 py-12">
        <h1 class="text-3xl font-bold">Security at Legally</h1>
        <p class="mt-3 text-gray-600 max-w-3xl">
          We take security seriously. This page outlines how we protect your data across
          infrastructure, encryption, access controls, monitoring, and incident response.
        </p>

        <div class="mt-6 flex flex-wrap gap-3 text-sm">
          <a href="#data" class="chip">Data Handling</a>
          <a href="#encryption" class="chip">Encryption</a>
          <a href="#hosting" class="chip">Hosting</a>
          <a href="#access" class="chip">Access Control</a>
          <a href="#backups" class="chip">Backups</a>
          <a href="#compliance" class="chip">Compliance</a>
          <a href="#logging" class="chip">Logging</a>
          <a href="#incident" class="chip">Incident Response</a>
          <a href="#disclosure" class="chip">Responsible Disclosure</a>
          <a href="#faqs" class="chip">FAQs</a>
        </div>
      </div>
    </section>

    <!-- Content -->
    <main class="max-w-6xl mx-auto px-6 py-10 space-y-12">
      <!-- Data Handling -->
      <section id="data" class="section-card">
        <h2 class="section-title">Data Handling</h2>
        <ul class="list-disc ml-5 space-y-1 text-gray-700">
          <li>We collect only what is necessary to provide the service.</li>
          <li>Customer content is logically isolated per tenant/project.</li>
          <li>Temporary processing data is purged after job completion.</li>
          <li>PII is handled under least-privilege principles.</li>
        </ul>
      </section>

      <!-- Encryption -->
      <section id="encryption" class="section-card">
        <h2 class="section-title">Encryption</h2>
        <ul class="list-disc ml-5 space-y-1 text-gray-700">
          <li>In transit: TLS 1.2+ across all public endpoints.</li>
          <li>At rest: Managed disk/database encryption using cloud KMS.</li>
          <li>Secrets: Stored in a dedicated secrets manager; never in code or images.</li>
        </ul>
      </section>

      <!-- Hosting -->
      <section id="hosting" class="section-card">
        <h2 class="section-title">Hosting & Network</h2>
        <ul class="list-disc ml-5 space-y-1 text-gray-700">
          <li>Containerized services behind an Application Load Balancer.</li>
          <li>Separate public/private subnets; databases in private subnets.</li>
          <li>WAF + security groups restrict ingress/egress.</li>
        </ul>
      </section>

      <!-- Access Control -->
      <section id="access" class="section-card">
        <h2 class="section-title">Access Control</h2>
        <ul class="list-disc ml-5 space-y-1 text-gray-700">
          <li>Role-based access (RBAC) with least privilege.</li>
          <li>MFA enforced for admin and production access.</li>
          <li>All access is logged and periodically reviewed.</li>
        </ul>
      </section>

      <!-- Backups -->
      <section id="backups" class="section-card">
        <h2 class="section-title">Backups & DR</h2>
        <ul class="list-disc ml-5 space-y-1 text-gray-700">
          <li>Automated daily backups with retention policies.</li>
          <li>Point-in-time recovery for primary databases where supported.</li>
          <li>Runbooks for restore drills and disaster scenarios.</li>
        </ul>
      </section>

      <!-- Compliance -->
      <section id="compliance" class="section-card">
        <h2 class="section-title">Compliance & Privacy</h2>
        <ul class="list-disc ml-5 space-y-1 text-gray-700">
          <li>Data processing addendum (DPA) available upon request.</li>
          <li>Regional data residency available for select workloads.</li>
          <li>Sub-processors are vetted and contractually bound to security standards.</li>
        </ul>
      </section>

      <!-- Logging -->
      <section id="logging" class="section-card">
        <h2 class="section-title">Monitoring, Logging & Alerting</h2>
        <ul class="list-disc ml-5 space-y-1 text-gray-700">
          <li>Centralized logs with retention and audit trails.</li>
          <li>Real-time alerting on critical events and anomalies.</li>
          <li>SLOs and dashboards for availability and error rates.</li>
        </ul>
      </section>

      <!-- Incident Response -->
      <section id="incident" class="section-card">
        <h2 class="section-title">Incident Response</h2>
        <ul class="list-disc ml-5 space-y-1 text-gray-700">
          <li>24×7 on-call rotation for production incidents.</li>
          <li>Documented triage, communication, and remediation steps.</li>
          <li>Post-incident reviews and preventive action tracking.</li>
        </ul>
      </section>

      <!-- Responsible Disclosure -->
      <section id="disclosure" class="section-card">
        <h2 class="section-title">Responsible Disclosure</h2>
        <p class="text-gray-700">
          If you believe you’ve found a security vulnerability, please email
          <a href="mailto:security@legally.app" class="text-blue-600 underline">security@legally.app</a>
          with details and steps to reproduce. We aim to acknowledge within 72 hours.
        </p>
      </section>

      <!-- FAQs -->
      <section id="faqs" class="section-card">
        <h2 class="section-title">FAQs</h2>
        <div class="space-y-3">
          <details class="faq">
            <summary>Where is data stored?</summary>
            <p>Data is stored in our primary cloud region with encrypted backups in a secondary region.</p>
          </details>
          <details class="faq">
            <summary>Do you support SSO?</summary>
            <p>Yes—OIDC/SAML-based SSO for enterprise plans. Contact us to enable.</p>
          </details>
          <details class="faq">
            <summary>How long do you retain logs?</summary>
            <p>Application logs are retained per policy (typically 30–90 days); audit logs longer where required.</p>
          </details>
        </div>
      </section>

      <p class="text-xs text-gray-400 text-right">Last updated: {{ lastUpdated }}</p>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '#imports'

// SEO / Head
useHead({
  title: 'Security at Legally',
  meta: [
    { name: 'description', content: 'How Legally protects your data: encryption, hosting, access control, monitoring, and incident response.' },
  ],
})

// show a nice date like "3:00pm 3 January, 2023"
const lastUpdated = computed(() => {
  const d = new Date()
  let h = d.getHours()
  const m = String(d.getMinutes()).padStart(2, '0')
  const ampm = h >= 12 ? 'pm' : 'am'
  h = h % 12 || 12
  const day = d.getDate()
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December']
  const month = monthNames[d.getMonth()]
  const year = d.getFullYear()
  return `${h}:${m}${ampm} ${day} ${month}, ${year}`
})

// Optional: FAQ rich results
useHead({
  script: [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          name: 'Where is data stored?',
          acceptedAnswer: { '@type': 'Answer', text: 'Data is stored in our primary cloud region with encrypted backups in a secondary region.' }
        },
        {
          '@type': 'Question',
          name: 'Do you support SSO?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes—OIDC/SAML-based SSO for enterprise plans. Contact us to enable.' }
        },
        {
          '@type': 'Question',
          name: 'How long do you retain logs?',
          acceptedAnswer: { '@type': 'Answer', text: 'Application logs are retained per policy (typically 30–90 days); audit logs longer where required.' }
        }
      ]
    })
  }]
})
</script>

<style scoped>
.section-card {
  @apply rounded-xl border bg-white p-6;
}
.section-title {
  @apply text-xl font-semibold mb-3;
}
.chip {
  @apply inline-block px-3 py-1 rounded-full border bg-white hover:bg-blue-50 hover:text-blue-700;
}
.faq summary {
  @apply cursor-pointer select-none font-medium;
}
.faq > * + * {
  @apply mt-2;
}
</style>
