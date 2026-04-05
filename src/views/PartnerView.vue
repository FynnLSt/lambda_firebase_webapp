<template>
  <section class="section" aria-labelledby="partner-heading">
    <div class="section-header">
      <div class="section-eyebrow">Unser Netzwerk</div>
      <h1 id="partner-heading">Partner</h1>
      <p>
        Gemeinsam mit engagierten Unternehmen und Organisationen machen wir Spenden im Alltag
        sichtbarer und einfacher.
      </p>
    </div>

    <p v-if="loading" class="state-text" role="status" aria-live="polite">Lade Partner ...</p>
    <p v-else-if="error" class="error state-text" role="alert">{{ error }}</p>

    <div v-else class="grid" role="list" aria-label="Liste der Partnerunternehmen">
      <div v-for="partner in partners" :key="partner.id" role="listitem">
        <PartnerCard :item="partner" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchPartners, type PartnerItem } from '../services/api'
import PartnerCard from '../components/PartnerCard.vue'

const partners = ref<PartnerItem[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    partners.value = await fetchPartners()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Partner konnten nicht geladen werden.'
  } finally {
    loading.value = false
  }
})
</script>
