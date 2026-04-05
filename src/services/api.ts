import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { db, storage, auth } from '../firebase/config'

export interface Organization {
  id: string
  name: string
  description?: string | null
  logo_url?: string | null
}

export interface NewsItem {
  id: string
  title: string
  author: string
  published_at: string
  description: string
  image_url?: string | null
  image_alt?: string | null
}

export interface PartnerItem {
  id: string
  name: string
  industry: string
  joined_since: string
  description: string
  image_url?: string | null
  image_alt?: string | null
}

function timestampToIso(value: Timestamp | Date | string | null | undefined) {
  if (!value) return ''
  if (typeof value === 'string') return value
  if (value instanceof Date) return value.toISOString()
  return value.toDate().toISOString()
}

export async function fetchNews(): Promise<NewsItem[]> {
  const snapshot = await getDocs(query(collection(db, 'news'), orderBy('publishedAt', 'desc')))

  return snapshot.docs.map((item) => {
    const data = item.data()
    return {
      id: item.id,
      title: data.title ?? '',
      author: data.author ?? '',
      published_at: timestampToIso(data.publishedAt),
      description: data.description ?? '',
      image_url: data.imageUrl ?? null,
      image_alt: data.imageAlt ?? null,
    }
  })
}

export async function fetchPartners(): Promise<PartnerItem[]> {
  const snapshot = await getDocs(query(collection(db, 'partners'), orderBy('joinedSince', 'desc')))

  return snapshot.docs.map((item) => {
    const data = item.data()
    return {
      id: item.id,
      name: data.name ?? '',
      industry: data.industry ?? '',
      joined_since: timestampToIso(data.joinedSince),
      description: data.description ?? '',
      image_url: data.imageUrl ?? null,
      image_alt: data.imageAlt ?? null,
    }
  })
}

export async function fetchOrganizations(): Promise<Organization[]> {
  const snapshot = await getDocs(query(collection(db, 'organizations'), orderBy('name', 'asc')))

  return snapshot.docs
    .map((item) => {
      const data = item.data()
      return {
        id: item.id,
        name: data.name ?? '',
        description: data.description ?? null,
        logo_url: data.logoUrl ?? null,
        isActive: data.isActive ?? true,
      }
    })
    .filter((item) => item.isActive)
    .map(({ isActive, ...item }) => item)
}

export async function uploadSnap(file: File, organizationId: string) {
  const user = auth.currentUser

  if (!user) {
    throw new Error('Bitte zuerst einloggen, bevor du einen Beleg hochlädst.')
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const storagePath = `snaps/${user.uid}/${Date.now()}_${safeName}`
  const storageRef = ref(storage, storagePath)

  await uploadBytes(storageRef, file, {
    contentType: file.type,
  })

  const downloadUrl = await getDownloadURL(storageRef)
  const organizationSnapshot = await getDoc(doc(db, 'organizations', String(organizationId)))
  const organizationName = organizationSnapshot.exists()
    ? organizationSnapshot.data().name ?? 'Unbekannt'
    : 'Unbekannt'

  await addDoc(collection(db, 'snaps'), {
    userId: user.uid,
    organizationId: String(organizationId),
    organizationName,
    originalFilename: file.name,
    mimeType: file.type,
    filePath: storagePath,
    downloadUrl,
    uploadedAt: serverTimestamp(),
  })

  return {
    file: {
      organization_name: organizationName,
      download_url: downloadUrl,
    },
  }
}
