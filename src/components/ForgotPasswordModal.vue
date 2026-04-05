<template>
  <div v-if="open" class="modal-backdrop">
    <div class="modal">
      <h2>Passwort vergessen</h2>

      <form @submit.prevent="submitReset" class="form-grid">
        <input v-model="email" type="email" placeholder="E-Mail" autocomplete="email" />

        <button type="submit" class="primary-btn" :disabled="loading">
          {{ loading ? 'Sende Link...' : 'Reset-Link senden' }}
        </button>

        <button type="button" class="close_login_button" @click="$emit('close')" :disabled="loading">
          Schließen
        </button>
      </form>

      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { sendReset } from '../services/auth'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const email = ref('')
const message = ref('')
const error = ref('')
const loading = ref(false)

function resetForm() {
  email.value = ''
  message.value = ''
  error.value = ''
  loading.value = false
}

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) resetForm()
  },
)

async function submitReset() {
  message.value = ''
  error.value = ''

  if (!email.value) {
    error.value = 'Bitte gib deine E-Mail-Adresse ein.'
    return
  }

  loading.value = true

  try {
    await sendReset(email.value)
    message.value = 'Wenn die Adresse existiert, wurde ein Reset-Link versendet.'
    email.value = ''
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Reset konnte nicht gesendet werden.'
  } finally {
    loading.value = false
  }
}
</script>
