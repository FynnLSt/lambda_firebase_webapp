<template>
  <article class="card" :aria-labelledby="titleId">
    <img
      v-if="item.image_url"
      :src="item.image_url"
      :alt="item.image_alt || `Bild von ${item.name}`"
      class="card-image"
      loading="lazy"
    />
    <div v-else class="card-image card-image-fallback" aria-hidden="true">
      <span>{{ initials }}</span>
    </div>

    <div class="card-body">
      <h3 :id="titleId">{{ item.name }}</h3>
      <p class="meta">Branche: {{ item.industry }}</p>
      <p class="meta">
        Dabei seit: <time :datetime="item.joined_since">{{ formatDate(item.joined_since) }}</time>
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

const titleId = computed(() => `partner-title-${props.item.id}`)
const initials = computed(() => {
  return String(props.item.name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
})

function formatDate(value) {
  return new Date(value).toLocaleDateString('de-DE')
}
</script>
