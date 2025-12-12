import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

const credential =
  process.env.FIREBASE_PROJECT_ID &&
  process.env.FIREBASE_CLIENT_EMAIL &&
  privateKey
    ? cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey,
      })
    : undefined;

let firestoreInstance = null;

if (credential) {
  const adminApp = getApps().length > 0 ? getApps()[0] : initializeApp({ credential });
  firestoreInstance = getFirestore(adminApp);
}

export const db = firestoreInstance;

