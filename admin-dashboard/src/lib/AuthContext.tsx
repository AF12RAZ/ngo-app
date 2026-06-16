/**
 * Firebase Auth context for the admin dashboard.
 *
 * Subscribes to onAuthStateChanged once at the app root, exposes the current
 * `user`, a `loading` flag (so we can avoid flashing the login screen on
 * refresh), and `signIn` / `signOutUser` helpers.
 */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { auth } from './firebase';

/** Local `npm run dev` — no Firebase account required; README “mock data” workflow. */
const DEV_MOCK_USER = {
  uid: 'local-dev-mock',
  email: 'dev@local.ngoconnect',
} as User;

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<User>;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() =>
    import.meta.env.DEV ? DEV_MOCK_USER : null,
  );
  const [loading, setLoading] = useState(() => !import.meta.env.DEV);

  useEffect(() => {
    if (import.meta.env.DEV) return;
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      signIn: async (email, password) => {
        if (import.meta.env.DEV) {
          setUser(DEV_MOCK_USER);
          return DEV_MOCK_USER;
        }
        const cred = await signInWithEmailAndPassword(auth, email, password);
        return cred.user;
      },
      signOutUser: async () => {
        if (import.meta.env.DEV) {
          setUser(null);
          return;
        }
        await signOut(auth);
      },
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
