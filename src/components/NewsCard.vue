<template>
  <article class="card" :aria-labelledby="titleId">
    <img
      v-if="item.image_url"
      :src="item.image_url"
      :alt="item.image_alt || `Beitragsbild zu ${item.title}`"
      class="card-image"
      loading="lazy"
    />

    <div class="card-body">
      <h3 :id="titleId">{{ item.title }}</h3>
      <p class="meta">
        <span>{{ item.author }}</span>
        <span aria-hidden="true"> · </span>
        <time :datetime="item.published_at">{{
          formatDate(item.published_at).split(', ')[1].slice(0, 5)
        }}</time>
      </p>
      <p>{{ item.description }}</p>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const titleId = computed(() => `news-title-${props.item.id}`)

function formatDate(value) {
  return new Date(value).toLocaleString('de-DE')
}
</script>
