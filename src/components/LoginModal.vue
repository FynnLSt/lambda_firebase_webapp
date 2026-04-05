<template>
  <div v-if="open" class="modal-backdrop">
    <div class="modal">
      <h2>Login</h2>
      <form @submit.prevent="submitLogin" class="form-grid">
        <input v-model="email" type="email" placeholder="E-Mail" autocomplete="email" />
        <input v-model="password" type="password" placeholder="Passwort" autocomplete="current-password" />

        <button type="submit" class="primary-btn" :disabled="loading">
          {{ loading ? 'Einloggen...' : 'Einloggen' }}
        </button>

        <button type="button" class="primary-btn" :disabled="loading" @click="$emit('open-register')">
          Registrieren
        </button>

        <button type="button" class="primary-btn modal-link-btn" :disabled="loading" @click="$emit('open-forgot-password')">
          Passwort vergessen?
        </button>

        <button type="button" class="close_login_button" :disabled="loading" @click="$emit('close')">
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
import { loginWithEmail } from '../services/auth'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'open-register'): void
  (e: 'open-forgot-password'): void
}>()

const email = ref('')
const password = ref('')
const message = ref('')
const error = ref('')
const loading = ref(false)

function resetForm() {
  email.value = ''
  password.value = ''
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

async function submitLogin() {
  message.value = ''
  error.value = ''

  if (!email.value || !password.value) {
    error.value = 'Bitte E-Mail und Passwort eingeben.'
    return
  }

  loading.value = true

  try {
    const user = await loginWithEmail(email.value, password.value)
    message.value = `Willkommen, ${user.email}`
    email.value = ''
    password.value = ''

    window.setTimeout(() => {
      emit('close')
    }, 400)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Login fehlgeschlagen'
  } finally {
    loading.value = false
  }
}
</script>
