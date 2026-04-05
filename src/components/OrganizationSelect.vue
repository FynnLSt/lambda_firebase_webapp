<template>
  <div class="organization-select">
    <label for="organization">Organisation auswählen</label>

    <select id="organization" :value="modelValue ?? ''" @change="onChange">
      <option value="">Bitte auswählen</option>
      <option v-for="organization in organizations" :key="organization.id" :value="organization.id">
        {{ organization.name }}
      </option>
    </select>

    <p v-if="selectedOrganization?.description" class="organization-description">
      {{ selectedOrganization.description }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Organization } from '../services/api'

const props = defineProps<{
  organizations: Organization[]
  modelValue: number | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: number | null): void
}>()

function onChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value
  emit('update:modelValue', value ? Number(value) : null)
}

const selectedOrganization = computed(
  () => props.organizations.find((org) => org.id === props.modelValue) ?? null,
)
</script>
