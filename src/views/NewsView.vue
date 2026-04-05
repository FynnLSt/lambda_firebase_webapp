<template>
  <section class="section" aria-labelledby="news-heading">
    <div class="section-header">
      <div class="section-eyebrow">Aktuelles</div>
      <h1 id="news-heading">News</h1>
      <p>
        Neuigkeiten, Entwicklungen und relevante Informationen rund um Snap2Give und soziales
        Engagement.
      </p>
    </div>

    <p v-if="loading" class="state-text" role="status" aria-live="polite">Lade News ...</p>
    <p v-else-if="error" class="error state-text" role="alert">{{ error }}</p>

    <div v-else class="grid" role="list" aria-label="Liste der News-Beiträge">
      <div v-for="news in newsItems" :key="news.id" role="listitem">
        <NewsCard :item="news" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchNews, type NewsItem } from '../services/api'
import NewsCard from '../components/NewsCard.vue'

const newsItems = ref<NewsItem[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    newsItems.value = await fetchNews()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'News konnten nicht geladen werden.'
  } finally {
    loading.value = false
  }
})
</script>
