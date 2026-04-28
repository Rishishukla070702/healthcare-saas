import { create } from 'zustand';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../config/firebase';

interface AppUser {
  email: string | null;
  uid: string;
}

interface AuthState {
  user: AppUser | null;
  loading: boolean;
  error: string | null;
  initialized: boolean;
  isDemoMode: boolean;
  login: (email: string, password: string) => Promise<void>;
  demoLogin: () => void;
  logout: () => Promise<void>;
  clearError: () => void;
  initAuth: () => () => void;
}

const DEMO_USER: AppUser = {
  email: 'demo@medcare.com',
  uid: 'demo-user-001',
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,
  initialized: false,
  isDemoMode: !isFirebaseConfigured,

  login: async (email: string, password: string) => {
    if (!auth) {
      set({ error: 'Firebase is not configured. Use Demo Login instead.', loading: false });
      throw new Error('Firebase is not configured.');
    }

    set({ loading: true, error: null });
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      set({
        user: { email: result.user.email, uid: result.user.uid },
        loading: false,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Login failed. Please try again.';
      let friendlyMessage = message;

      if (message.includes('invalid-credential') || message.includes('wrong-password')) {
        friendlyMessage = 'Invalid email or password.';
      } else if (message.includes('user-not-found')) {
        friendlyMessage = 'No account found with this email.';
      } else if (message.includes('too-many-requests')) {
        friendlyMessage = 'Too many attempts. Please try again later.';
      } else if (message.includes('network-request-failed')) {
        friendlyMessage = 'Network error. Please check your connection.';
      } else if (message.includes('auth/configuration-not-found')) {
        friendlyMessage = 'Firebase project not found. Check your .env configuration.';
      }

      set({ error: friendlyMessage, loading: false });
      throw new Error(friendlyMessage);
    }
  },

  demoLogin: () => {
    set({ user: DEMO_USER, loading: false, error: null });
  },

  logout: async () => {
    try {
      if (auth) {
        await signOut(auth);
      }
      set({ user: null });
    } catch {
      set({ error: 'Failed to sign out.' });
    }
  },

  clearError: () => set({ error: null }),

  initAuth: () => {
    if (!auth) {
      // No Firebase configured — mark as initialized, user stays null (will see login)
      set({ initialized: true });
      return () => {};
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      set({
        user: firebaseUser
          ? { email: firebaseUser.email, uid: firebaseUser.uid }
          : null,
        initialized: true,
        loading: false,
      });
    });
    return unsubscribe;
  },
}));

// Helper: create a test user in Firebase (useful for initial setup)
export async function createFirebaseTestUser(email: string, password: string) {
  if (!auth) throw new Error('Firebase is not configured.');
  return createUserWithEmailAndPassword(auth, email, password);
}
