import { initializeApp, type FirebaseApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// True only when every key in .env.local has a value.
export const isFirebaseConfigured = Object.values(firebaseConfig).every(Boolean);

let db: Firestore | null = null;

function getDb(): Firestore {
  if (!isFirebaseConfigured) {
    const missing = Object.entries(firebaseConfig)
      .filter(([, v]) => !v)
      .map(([k]) => k)
      .join(", ");
    throw new Error(`Firebase is not configured. Add your keys to .env.local (missing: ${missing})`);
  }
  if (!db) {
    const app: FirebaseApp = initializeApp(firebaseConfig);
    db = getFirestore(app);
  }
  return db;
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

// Saves a contact-form message to the "messages" collection (matches firestore.rules).
export async function saveContactMessage(data: ContactMessage): Promise<void> {
  const save = addDoc(collection(getDb(), "messages"), {
    name: data.name.trim(),
    email: data.email.trim(),
    message: data.message.trim(),
    createdAt: serverTimestamp(),
  });

  // Firestore keeps retrying forever if it can't reach the database
  // (e.g. the database was never created), so give up after 15 seconds.
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new Error("Timed out reaching Firestore. Check that the Firestore database exists and you are online.")),
      15000
    );
  });

  try {
    await Promise.race([save, timeout]);
  } finally {
    clearTimeout(timer);
  }
}
