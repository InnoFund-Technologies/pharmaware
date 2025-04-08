import {safeStorage, session} from 'electron';
import Store from 'electron-store';
import {getAuthToken} from '@main/getAuthToken';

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
         // Store access token as HTTP-only cookie
         await session.defaultSession.cookies.set({
            url: API_BASE_URL,
            name: 'jwtToken',
            value: data.token,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            expirationDate: Math.floor(Date.now() / 1000) + 1800, // 30 minutes
         });

         // Store refresh token encrypted
         if (safeStorage.isEncryptionAvailable()) {
            const encrypted = safeStorage.encryptString(data.refreshToken);
            store.set('refreshToken', encrypted.toString('base64'));
         } else {
            store.set('refreshToken', data.refreshToken);
         }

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
      if (!token) {
         return {valid: false, error: 'No token found'};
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

      // Check token expiry and refresh if needed
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiryTime = payload.exp * 1000;
      const currentTime = Date.now();

      if (expiryTime - currentTime < 10 * 60 * 1000) { // Less than 10 minutes remaining
         const refreshed = await refreshToken();
         if (!refreshed.valid) {
            return {valid: false, error: 'Token refresh failed'};
         }
      }

      return {valid: true, user: data.user};
   } catch (error) {
      console.error('Token verification failed:', error);
      return {valid: false, error: error instanceof Error ? error.message : 'Unknown error'};
   }
};

// Refresh token function
export const refreshToken = async () => {
   try {
      const token = await getAuthToken(API_BASE_URL);
      if (!token) {
         return {valid: false, error: 'Session expired'};
      }

      // Retrieve refresh token
      let refreshToken: string | null = store.get('refreshToken') || null;
      if (refreshToken && safeStorage.isEncryptionAvailable()) {
         const buffer = Buffer.from(refreshToken, 'base64');
         refreshToken = safeStorage.decryptString(buffer);
      }

      if (!refreshToken) {
         return {valid: false, error: 'No refresh token found'};
      }

      const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify({refreshToken}), // Send refresh token in body
      });

      if (!response.ok) {
         return {valid: false, error: 'Refresh request failed'};
      }

      const refreshData = await response.json();
      if (!refreshData.token || !refreshData.refreshToken) {
         return {valid: false, error: 'Invalid refresh response'};
      }

      // Update access token in cookie
      await session.defaultSession.cookies.set({
         url: API_BASE_URL,
         name: 'jwtToken',
         value: refreshData.token,
         httpOnly: true,
         secure: process.env.NODE_ENV === 'production',
         expirationDate: Math.floor(Date.now() / 1000) + 1800, // 30 minutes
      });

      // Update refresh token in store
      if (safeStorage.isEncryptionAvailable()) {
         const encrypted = safeStorage.encryptString(refreshData.refreshToken);
         store.set('refreshToken', encrypted.toString('base64'));
      } else {
         store.set('refreshToken', refreshData.refreshToken);
      }

      return {valid: true};
   } catch (error) {
      console.error('Token refresh failed:', error);
      return {valid: false, error: error instanceof Error ? error.message : 'Unknown error'};
   }
};

// Clear token function
export const clearToken = async () => {
   try {
      await session.defaultSession.cookies.remove(API_BASE_URL, 'jwtToken');
      store.delete('refreshToken');
      return {success: true};
   } catch (error) {
      console.error('Failed to clear token:', error);
      return {success: false, error: error instanceof Error ? error.message : 'Unknown error'};
   }
};