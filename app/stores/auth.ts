import { defineStore } from 'pinia';
import type { User } from '~/types/auth';

export const useAuthStore = defineStore('auth', () => {
    const user = useCookie<User | null>('auth_user', {
        maxAge: 60 * 60 * 24 * 7, // 1 week
        sameSite: 'lax',
    });

    const token = useCookie<string | null>('auth_token', {
        maxAge: 60 * 60 * 24 * 7, // 1 week
        sameSite: 'lax',
    });

    const isAuthenticated = computed(() => !!token.value);
    const hasUser = computed(() => !!user.value);

    const setUser = (userData: User | null, tokenData: string | null = null) => {
        user.value = userData;
        if (tokenData) {
            token.value = tokenData;
        }
    };

    const fetchUser = async () => {
        const { $api } = useNuxtApp();
        try {
            const userData = await $api<User>('/user');
            user.value = userData;
        } catch (e) {
            console.error('Failed to fetch user', e);
        }
    };

    const logout = async () => {
        const { $api } = useNuxtApp();
        
        // Clear state immediately to prevent other background requests from triggering more logouts
        user.value = null;
        token.value = null;

        try {
            await $api('/logout', { method: 'POST' });
        } catch (e) {
            console.error('Logout failed', e);
        } finally {
            navigateTo('/auth/login');
        }
    };

    return {
        user,
        token,
        isAuthenticated,
        hasUser,
        setUser,
        fetchUser,
        logout,
    };
});
