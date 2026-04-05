<template>
  <section class="section">
    <div class="hero">
      <div class="hero-copy">
        <div class="section-eyebrow">Einfach spenden mit dem Kassenzettel</div>
        <h1>Scan it. Give it.</h1>
        <p>
          Lade deinen Kassenzettel hoch und spende einen kleinen Teil des Nettobetrags an eine
          Organisation deiner Wahl.
        </p>
        <p>
          Schnell, verständlich und modern – damit Spenden im Alltag so einfach wie möglich wird.
        </p>

        <div class="hero-actions">
          <a href="#upload" class="primary-btn" @click.prevent="highlightUploadSection">Jetzt scannen</a>
          <RouterLink to="/partner" class="secondary-btn">Partner ansehen</RouterLink>
        </div>
      </div>
    </div>

    <div class="feature-strip">
      <article class="feature-item">
        <h3>1. Kassenbon auswählen</h3>
        <p>Einfach Foto auswählen oder direkt mit dem Smartphone aufnehmen.</p>
      </article>

      <article class="feature-item">
        <h3>2. Organisation wählen</h3>
        <p>Unterstütze genau das Projekt, das dir wichtig ist.</p>
      </article>

      <article class="feature-item">
        <h3>3. Vorgang abschließen</h3>
        <p>Bild und Auswahl werden gemeinsam verarbeitet.</p>
      </article>
    </div>

    <div id="upload" class="section upload-layout">
      <div class="info-card">
        <div class="section-header">
          <div class="section-eyebrow">Upload2Give</div>
          <h2>Beleg hochladen</h2>
          <p>
            Wähle zuerst ein Bild aus. Danach kannst du eine Organisation auswählen und den Vorgang
            abschließen.
          </p>
        </div>

        <p v-if="!currentUser" class="state-text warning-text">
          Für den Upload musst du eingeloggt sein.
        </p>

        <div>
          <form class="upload-box" @submit.prevent="submitUpload">
            <div class="file-input-wrap">
              <label for="receipt-upload" class="file-input-label-text">Datei auswählen</label>
              <input
                class="file-input-hidden"
                id="receipt-upload"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/heic,image/heif"
                capture="environment"
                @change="onFileChange"
                aria-label="Kassenzettel hochladen"
                tabindex="-1"
                aria-hidden="true"
              />
              <button type="button" class="file-input-btn" @click="openFilePicker">
                {{ selectedFile ? 'Datei: ' + selectedFile.name : 'Datei auswählen' }}
              </button>
            </div>

            <OrganizationSelect
              v-if="selectedFile"
              v-model="selectedOrganizationId"
              :organizations="organizations"
            />

            <button
              v-if="selectedFile"
              type="submit"
              :disabled="!selectedFile || !selectedOrganizationId || uploading || !currentUser"
            >
              {{ uploading ? 'Vorgang wird abgeschlossen ...' : 'Vorgang abschließen' }}
            </button>

            <p v-if="loadingOrganizations && selectedFile" class="state-text">
              Organisationen werden geladen ...
            </p>

            <p v-if="success" class="success state-text">{{ success }}</p>
            <p v-if="error" class="error state-text">{{ error }}</p>
          </form>

          <div v-if="previewUrl" class="preview-panel preview-wrapper">
            <h3>Vorschau</h3>
            <img :src="previewUrl" alt="Vorschau des hochgeladenen Belegs" class="preview-image" />
          </div>
        </div>

        <p><strong>Erlaubte Formate:</strong> PNG, JPG, WEBP, HEIC, HEIF</p>
        <p><strong>Hinweis:</strong> Ein klar lesbares Foto verbessert die Auswertung deutlich.</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import OrganizationSelect from '../components/OrganizationSelect.vue'
import { fetchOrganizations, uploadSnap, type Organization } from '../services/api'
import { currentUser } from '../services/auth'
import heic2any from 'heic2any'

const selectedFile = ref<File | null>(null)
const selectedOrganizationId = ref<string | null>(null)
const previewUrl = ref('')
const uploading = ref(false)
const loadingOrganizations = ref(false)
const success = ref('')
const error = ref('')
const organizations = ref<Organization[]>([])
const highlightTimeout = ref<number | null>(null)

async function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  let file = input.files?.[0] || null

  if (!file) return

  if (file.type === 'image/heic' || file.type === 'image/heif') {
    const convertedBlob = (await heic2any({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.9,
    })) as Blob

    file = new File([convertedBlob], `${file.name}.jpg`, {
      type: 'image/jpeg',
    })
  }

  selectedFile.value = file

  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
  }

  previewUrl.value = URL.createObjectURL(file)
}

function openFilePicker() {
  const input = document.getElementById('receipt-upload') as HTMLInputElement | null
  if (input) input.click()
}

function highlightUploadSection() {
  const uploadSection = document.getElementById('upload')
  if (!uploadSection) return

  const infoCard = uploadSection.querySelector('.info-card') as HTMLElement | null
  if (!infoCard) return

  uploadSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
  infoCard.classList.add('highlight')

  if (highlightTimeout.value) {
    window.clearTimeout(highlightTimeout.value)
  }

  highlightTimeout.value = window.setTimeout(() => {
    infoCard.classList.remove('highlight')
    highlightTimeout.value = null
  }, 320)
}

async function loadOrganizations() {
  loadingOrganizations.value = true
  try {
    organizations.value = await fetchOrganizations()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Organisationen konnten nicht geladen werden'
  } finally {
    loadingOrganizations.value = false
  }
}

async function submitUpload() {
  if (!currentUser.value) {
    error.value = 'Bitte zuerst einloggen, bevor du einen Beleg hochlädst.'
    return
  }

  if (!selectedFile.value || !selectedOrganizationId.value) return

  uploading.value = true
  success.value = ''
  error.value = ''

  try {
    const result = await uploadSnap(selectedFile.value, selectedOrganizationId.value)
    success.value = `Vorgang erfolgreich abgeschlossen. Organisation: ${result.file.organization_name}`

    selectedFile.value = null
    selectedOrganizationId.value = null

    if (previewUrl.value) {
      URL.revokeObjectURL(previewUrl.value)
      previewUrl.value = ''
    }

    const input = document.getElementById('receipt-upload') as HTMLInputElement | null
    if (input) input.value = ''
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Upload fehlgeschlagen'
  } finally {
    uploading.value = false
  }
}

onMounted(() => {
  loadOrganizations()
})

onUnmounted(() => {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
  }

  if (highlightTimeout.value) {
    window.clearTimeout(highlightTimeout.value)
  }
})
</script>
