import { ref } from 'vue'
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth'
import { doc, getDoc, query, serverTimestamp, setDoc, where, getDocs, collection, limit } from 'firebase/firestore'
import { auth, db } from '../firebase/config'

export interface UserProfile {
  uid: string
  username: string
  usernameNormalized: string
  email: string
  createdAt?: unknown
}

export const currentUser = ref<User | null>(null)
export const currentUserProfile = ref<UserProfile | null>(null)
export const authReady = ref(false)

let initialized = false

function normalizeUsername(username: string) {
  return username.trim().toLowerCase()
}

export async function initAuth() {
  if (initialized) return
  initialized = true

  await setPersistence(auth, browserLocalPersistence)

  onAuthStateChanged(auth, async (user) => {
    currentUser.value = user
    currentUserProfile.value = user ? await fetchCurrentUserProfile(user.uid) : null
    authReady.value = true
  })
}

export async function fetchCurrentUserProfile(uid: string) {
  const snapshot = await getDoc(doc(db, 'users', uid))
  return snapshot.exists() ? (snapshot.data() as UserProfile) : null
}

async function ensureUsernameIsFree(username: string) {
  const usernameNormalized = normalizeUsername(username)
  const snapshot = await getDocs(
    query(collection(db, 'users'), where('usernameNormalized', '==', usernameNormalized), limit(1)),
  )

  if (!snapshot.empty) {
    throw new Error('Der Benutzername ist bereits vergeben.')
  }
}

export async function registerWithEmail(username: string, email: string, password: string) {
  await ensureUsernameIsFree(username)

  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password)
  const profile: UserProfile = {
    uid: credential.user.uid,
    username: username.trim(),
    usernameNormalized: normalizeUsername(username),
    email: email.trim(),
    createdAt: serverTimestamp(),
  }

  await setDoc(doc(db, 'users', credential.user.uid), profile)

  currentUserProfile.value = {
    ...profile,
    createdAt: new Date().toISOString(),
  }

  return credential.user
}

export async function loginWithEmail(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password)
  return credential.user
}

export async function sendReset(email: string) {
  await sendPasswordResetEmail(auth, email.trim())
}

export async function logout() {
  await signOut(auth)
}
