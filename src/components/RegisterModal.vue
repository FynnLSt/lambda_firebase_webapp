<template>
  <div v-if="open" class="modal-backdrop">
    <div class="modal">
      <h2>Registrieren</h2>

      <form @submit.prevent="submitRegister" class="form-grid">
        <input v-model="username" type="text" placeholder="Benutzername" autocomplete="username" />
        <input v-model="email" type="email" placeholder="E-Mail" autocomplete="email" />
        <input v-model="password" type="password" placeholder="Passwort" autocomplete="new-password" />

        <button type="submit" class="primary-btn" :disabled="loading">
          {{ loading ? 'Registrieren...' : 'Registrieren' }}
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
import { registerWithEmail } from '../services/auth'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const username = ref('')
const email = ref('')
const password = ref('')
const message = ref('')
const error = ref('')
const loading = ref(false)

function resetForm() {
  username.value = ''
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

async function submitRegister() {
  message.value = ''
  error.value = ''

  if (!username.value || !email.value || !password.value) {
    error.value = 'Bitte alle Felder ausfüllen.'
    return
  }

  if (password.value.length < 8) {
    error.value = 'Das Passwort muss mindestens 8 Zeichen lang sein.'
    return
  }

  loading.value = true

  try {
    const user = await registerWithEmail(username.value, email.value, password.value)
    message.value = `Registrierung erfolgreich: ${user.email}`
    username.value = ''
    email.value = ''
    password.value = ''

    window.setTimeout(() => {
      emit('close')
    }, 500)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Registrierung fehlgeschlagen'
  } finally {
    loading.value = false
  }
}
</script>
