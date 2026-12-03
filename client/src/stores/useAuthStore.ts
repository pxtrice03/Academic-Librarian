import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUser } from '@/types/auth';

type AuthState = {
    user: AuthUser | null; // null = visitor not connected
    token: string | null; // JWT sent with every API call
    login: (token: string, user: AuthUser) => void; // stores the session
    logout: () => void; // clears the session
};

/**
 * Authentication store shared by the whole app.
 * Persisted in the browser; the API interceptors read the token from here.
 */
const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null, // visitor by default
            token: null,
            login: (token, user) => set({ token, user }), // saves both together
            logout: () => set({ token: null, user: null }) // back to visitor
        }),
        {
            name: "auth", // localstorage key
            version: 1, // the old mock shape (version 0) is discarded below
            partialize: (state) => ({ user: state.user, token: state.token }), // persist data only, noy functions
            migrate: () => ({ user: null, token: null }), // old format cannot be reused: start clean
        }
    )
);

export default useAuthStore;
