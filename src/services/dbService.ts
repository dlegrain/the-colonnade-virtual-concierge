import { 
  collection, 
  addDoc, 
  setDoc, 
  doc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db, auth, ensureAuth } from '../lib/firebase';
import { Message } from '../types';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function createChatSession() {
  const path = 'chats';
  try {
    // Ensure auth is attempted before creating
    await ensureAuth();
    
    const docRef = await addDoc(collection(db, path), {
      startTime: serverTimestamp(),
      lastMessage: '',
      metadata: {
        userAgent: navigator.userAgent,
        language: navigator.language
      }
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
    return null;
  }
}

export async function saveMessage(chatId: string, message: Message) {
  const path = `chats/${chatId}/messages`;
  try {
    await addDoc(collection(db, path), {
      ...message,
      timestamp: serverTimestamp()
    });
    
    // Update last message in parent doc
    await setDoc(doc(db, 'chats', chatId), {
      lastMessage: message.content.substring(0, 100)
    }, { merge: true });
    
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
