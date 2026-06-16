/**
 * Firebase Web SDK initialization for the admin dashboard.
 *
 * Config is read from Vite env variables (VITE_FIREBASE_*) so we never commit
 * keys to source control. Values come from Firebase Console → Project
 * Settings → Your apps → Web app.
 *
 * NOTE: The Firebase Web "API key" is a public client identifier, not a
 * secret. Real protection lives in Firestore / Storage security rules.
 */
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

/* Avoid double-initialisation under Vite HMR */
const app: FirebaseApp = getApps()[0] ?? initializeApp(firebaseConfig);

export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);

/**
 * Analytics needs `window` + a measurementId, and it'll throw in some
 * environments (incognito, ad-blockers, dev SSR). Resolve it asynchronously
 * and silently no-op if unsupported.
 */
export const analytics: Promise<Analytics | null> = isSupported()
  .then((ok) => (ok ? getAnalytics(app) : null))
  .catch(() => null);

export default app;
