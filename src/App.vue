<template>
  <a class="skip-link" href="#main-content">Zum Inhalt springen</a>

  <AppHeader
    :is-authenticated="Boolean(currentUser)"
    :display-name="currentUserProfile?.username || currentUser?.email || ''"
    @open-login="loginOpen = true"
    @logout="handleLogout"
  />

  <main id="main-content" class="page-content" tabindex="-1">
    <RouterView />
  </main>

  <AppFooter />

  <LoginModal
    :open="loginOpen"
    @close="loginOpen = false"
    @open-register="openRegister"
    @open-forgot-password="openForgotPassword"
  />
  <RegisterModal :open="registerOpen" @close="registerOpen = false" />
  <ForgotPasswordModal :open="forgotPasswordOpen" @close="forgotPasswordOpen = false" />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import LoginModal from './components/LoginModal.vue'
import RegisterModal from './components/RegisterModal.vue'
import ForgotPasswordModal from './components/ForgotPasswordModal.vue'
import { currentUser, currentUserProfile, logout } from './services/auth'

const loginOpen = ref(false)
const registerOpen = ref(false)
const forgotPasswordOpen = ref(false)

watch(currentUser, (user) => {
  if (user) {
    loginOpen.value = false
    registerOpen.value = false
    forgotPasswordOpen.value = false
  }
})

function openRegister() {
  loginOpen.value = false
  registerOpen.value = true
}

function openForgotPassword() {
  loginOpen.value = false
  forgotPasswordOpen.value = true
}

async function handleLogout() {
  await logout()
}
</script>
