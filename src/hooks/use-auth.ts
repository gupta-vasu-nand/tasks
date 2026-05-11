'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { onAuthStateChange } from '@/lib/firebase/auth';
import { getUserDocument, createUserDocument } from '@/lib/firebase/firestore';

export function useAuth(requireAuth: boolean = false) {
    const {
        firebaseUser,
        userProfile,
        isAuthenticated,
        isLoading,
        setFirebaseUser,
        setUserProfile,
        setLoading,
    } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChange(async (user) => {
            if (user) {
                setFirebaseUser(user);

                await createUserDocument({
                    uid: user.uid,
                    name: user.displayName || '',
                    email: user.email || '',
                    photoURL: user.photoURL || '',
                });

                const profile = await getUserDocument(user.uid);
                setUserProfile(profile);
            } else {
                setFirebaseUser(null);
                setUserProfile(null);

                if (requireAuth) {
                    router.push('/');
                }
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [requireAuth, router, setFirebaseUser, setUserProfile, setLoading]);

    return {
        user: firebaseUser,
        profile: userProfile,
        isAuthenticated,
        isLoading,
    };
}