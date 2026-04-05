import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initAuth } from './services/auth'
import './style.css'

async function bootstrap() {
  try {
    await initAuth()
  } catch (error) {
    console.error('Fehler bei initAuth:', error)
  }

  createApp(App).use(router).mount('#app')
}

bootstrap()