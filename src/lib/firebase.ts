import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInAnonymously, 
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence
} from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth();

/**
 * Handle anonymous authentication automatically.
 */
let authAttempted = false;
export async function ensureAuth() {
  if (auth.currentUser) return auth.currentUser;
  
  return new Promise((resolve, reject) => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      unsub();
      if (user) {
        resolve(user);
      } else {
        try {
          await setPersistence(auth, browserLocalPersistence);
          const cred = await signInAnonymously(auth);
          resolve(cred.user);
        } catch (err) {
          console.warn("Anonymous login failed. Ensure it's enabled in Firebase Console:", err);
          // Don't reject yet, maybe the rules allow public access
          resolve(null);
        }
      }
    });
  });
}

// Start auth process immediately
ensureAuth();

/**
 * Test the Firestore connection.
 */
async function testConnection() {
  try {
    // Wait for auth to settle (best effort)
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Attempt a simple read to verify permissions
    console.log("Verifying Firestore connection...");
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("Firestore connection verified.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('permission')) {
      console.warn("Firestore connection check: Missing or insufficient permissions. Check your security rules.");
    } else {
      console.error("Firestore connection check failed:", error);
    }
  }
}

// Initial test
testConnection();
