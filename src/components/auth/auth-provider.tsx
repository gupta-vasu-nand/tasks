'use client';

import { createContext, useContext, useEffect } from 'react';
import { onAuthStateChange } from '@/lib/firebase/auth';
import { useAuthStore } from '@/store/auth-store';
import { getUserDocument, createUserDocument } from '@/lib/firebase/firestore';

const AuthContext = createContext(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const { setFirebaseUser, setUserProfile, setLoading } = useAuthStore();

    useEffect(() => {
        const unsubscribe = onAuthStateChange(async (firebaseUser) => {
            if (firebaseUser) {
                setFirebaseUser(firebaseUser);
                await createUserDocument({
                    uid: firebaseUser.uid,
                    name: firebaseUser.displayName || '',
                    email: firebaseUser.email || '',
                    photoURL: firebaseUser.photoURL || '',
                });
                const userProfile = await getUserDocument(firebaseUser.uid);
                setUserProfile(userProfile);
            } else {
                setFirebaseUser(null);
                setUserProfile(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [setFirebaseUser, setUserProfile, setLoading]);

    return (
        <AuthContext.Provider value={null}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);