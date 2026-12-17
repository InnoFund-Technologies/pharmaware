import {safeStorage, session} from 'electron';
import Store from 'electron-store';
import {getAuthToken} from '@main/getAuthToken';
import type {ISafeUser} from '@src/types';

// Define the store schema
interface StoreSchema {
   refreshToken?: string;
}

// Instantiate store with explicit typing
const store = new Store<StoreSchema>() as unknown as {
   set(key: keyof StoreSchema, value: StoreSchema[keyof StoreSchema]): void;
   get(key: keyof StoreSchema): StoreSchema[keyof StoreSchema] | undefined;
   delete(key: keyof StoreSchema): void;
};

// Base URL for API
const API_BASE_URL = 'http://localhost:3000';

const saveSession = async (tokens: { token: string; refreshToken: string }) => {
   // Store access token as HTTP-only cookie
   await session.defaultSession.cookies.set({
      url: API_BASE_URL,
      name: 'jwtToken',
      value: tokens.token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      expirationDate: Math.floor(Date.now() / 1000) + 1800, // 30 minutes
   });

   // Store refresh token encrypted
   if (safeStorage.isEncryptionAvailable()) {
      store.set('refreshToken', safeStorage.encryptString(tokens.refreshToken).toString('base64'));
   } else {
      store.set('refreshToken', tokens.refreshToken);
   }
};

const readRefreshToken = (): string | null => {
   const saved = store.get('refreshToken');
   if (!saved) return null;
   return safeStorage.isEncryptionAvailable()
      ? safeStorage.decryptString(Buffer.from(saved, 'base64'))
      : saved;
};

// Sign-in function
export const signIn = async (credentials: { email: string; password: string }) => {
   try {
      const response = await fetch(`${API_BASE_URL}/api/auth/sign-in`, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify(credentials),
      });

      if (!response.ok) {
         const errorData = await response.json();
         return {error: errorData.error || 'Sign-in failed'};
      }

      const data = await response.json();

      if (data.user && data.token && data.refreshToken) {
         await saveSession(data);

         return {user: data.user};
      }

      return data; // Fallback for unexpected response format
   } catch (error) {
      console.error('Sign-in failed:', error);
      return {error: error instanceof Error ? error.message : 'Network error'};
   }
};

// Verify token function
export const verifyToken = async () => {
   try {
      const token = await getAuthToken(API_BASE_URL);

      // Renew when the access token is gone or has less than 10 minutes left
      const expiryTime = token ? JSON.parse(atob(token.split('.')[1])).exp * 1000 : 0;
      if (!token || expiryTime - Date.now() < 10 * 60 * 1000) {
         return await refreshToken();
      }

      const response = await fetch(`${API_BASE_URL}/api/auth/verify`, {
         method: 'GET',
         headers: {
            Authorization: `Bearer ${token}`,
         },
      });

      if (!response.ok) {
         return {valid: false, error: 'Token verification failed'};
      }

      const data = await response.json();
      if (!data.user) {
         return {valid: false, error: 'No user data in response'};
      }

      return {valid: true, user: data.user};
   } catch (error) {
      console.error('Token verification failed:', error);
      return {valid: false, error: error instanceof Error ? error.message : 'Unknown error'};
   }
};

type RefreshResult = { valid: boolean; user?: ISafeUser; error?: string };

let pendingRefresh: Promise<RefreshResult> | null = null;

// Each refresh token works once, so requests that need a new session at the same time share one refresh
export const refreshToken = (): Promise<RefreshResult> => {
   pendingRefresh ??= requestRefresh().finally(() => {
      pendingRefresh = null;
   });
   return pendingRefresh;
};

const requestRefresh = async (): Promise<RefreshResult> => {
   try {
      const currentToken = readRefreshToken();
      if (!currentToken) {
         return {valid: false, error: 'Session expired'};
      }

      const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify({refreshToken: currentToken}),
      });

      if (!response.ok) {
         return {valid: false, error: 'Refresh request failed'};
      }

      const data = await response.json();
      if (!data.token || !data.refreshToken) {
         return {valid: false, error: 'Invalid refresh response'};
      }

      // Signed out while the request was in flight: do not bring the session back
      if (readRefreshToken() !== currentToken) {
         await revoke(data.refreshToken);
         return {valid: false, error: 'Signed out'};
      }

      await saveSession(data);
      return {valid: true, user: data.user};
   } catch (error) {
      console.error('Token refresh failed:', error);
      return {valid: false, error: error instanceof Error ? error.message : 'Unknown error'};
   }
};

const revoke = (token: string) => fetch(`${API_BASE_URL}/api/auth/sign-out`, {
   method: 'POST',
   headers: {
      'Content-Type': 'application/json',
   },
   body: JSON.stringify({refreshToken: token}),
});

// Sign out on this computer, then end the session on the server
export const clearToken = async () => {
   try {
      const currentToken = readRefreshToken();
      store.delete('refreshToken');
      await session.defaultSession.cookies.remove(API_BASE_URL, 'jwtToken');
      if (currentToken) {
         await revoke(currentToken);
      }
      return {success: true};
   } catch (error) {
      console.error('Failed to clear token:', error);
      return {success: false, error: error instanceof Error ? error.message : 'Unknown error'};
   }
};
