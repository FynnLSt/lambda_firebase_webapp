<template>
  <header class="header">
    <div class="header-inner">
      <RouterLink to="/snap" class="brand" aria-label="Zur Startseite von Lambda">
        <img src="/logo.png" alt="Lambda Logo" class="brand-logo" />
        <span class="brand-text">Lambda</span>
      </RouterLink>

      <nav class="nav" aria-label="Hauptnavigation">
        <RouterLink to="/snap">Snap2Give</RouterLink>
        <RouterLink to="/partner">Partner</RouterLink>
        <RouterLink to="/news">News</RouterLink>
      </nav>

      <div class="account-area">
        <span v-if="isAuthenticated" class="account-chip">{{ displayName }}</span>
        <button
          v-if="!isAuthenticated"
          class="account-btn"
          type="button"
          aria-label="Login öffnen"
          @click="$emit('open-login')"
        >
          Login
        </button>
        <button v-else class="account-btn" type="button" aria-label="Abmelden" @click="$emit('logout')">
          Logout
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  isAuthenticated: boolean
  displayName: string
}>()

defineEmits<{
  (e: 'open-login'): void
  (e: 'logout'): void
}>()
</script>
