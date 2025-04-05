import {session} from "electron";
import {getAuthToken} from "@main/ipcHandlers/getAuthToken";

export const signIn = async (credentials: { email: string, password: string }) => {
   try {
      const response = await fetch('http://localhost:3001/api/auth/signIn', {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify(credentials),
      });

      const data = await response.json();
      // Check if this is a successful login response
      if (data.user && data.token) {
         // Store the JWT token securely in the cookie
         await session.defaultSession.cookies.set({
            url: 'http://localhost:3001',
            name: 'jwtToken',
            value: data.token,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            expirationDate: Math.floor(Date.now() / 1000) + 3600 // Current time + 1 hour
         });

         // Return only the user data, excluding the token
         return {user: data.user};
      }


      return data;
   } catch (error) {
      console.error('API request failed:', error);
      if (error instanceof Error)
         return {error: error.message || 'Request failed'};
   }
}

export const verifyToken = async () => {
   try {

      const token = await getAuthToken('http://localhost:3001');

      // Call your API to verify the token
      const response = await fetch('http://localhost:3001/api/auth/verify', {
         method: 'GET',
         headers: {
            'Authorization': `Bearer ${token}`
         }
      });

      const data = await response.json();

      // If token is valid and not expired
      if (response.ok && data.user && data.token) {
         // Check if the token is close to expiration (within 10 minutes)
         const tokenData = JSON.parse(Buffer.from(data.token, 'base64').toString());
         const expiryTime = tokenData.exp * 1000; // Convert to milliseconds
         const currentTime = Date.now();

         // If token expires in less than 10 minutes, refresh it
         if (expiryTime - currentTime < 10 * 60 * 1000) {
            // Refresh token
            const refreshResponse = await fetch('http://localhost:3001/api/auth/refresh', {
               method: 'POST',
               headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
               }
            });

            if (refreshResponse.ok) {
               const refreshData = await refreshResponse.json();

               // Update the token in cookie
               await session.defaultSession.cookies.set({
                  url: 'http://localhost:3001',
                  name: 'jwtToken',
                  value: refreshData.token,
                  httpOnly: true,
                  secure: process.env.NODE_ENV === 'production',
                  expirationDate: Math.floor(Date.now() / 1000) + 3600 // Current time + 1 hour
               });

               return {valid: true, user: refreshData.user};
            }
         }

         return {valid: true, user: data.user};
      }

      return {valid: false};
   } catch (error) {
      console.error('Token verification failed:', error);
      return {valid: false, error: error instanceof Error ? error.message : 'Unknown error'};
   }
};

export const refreshToken = async () => {
   try {

      const token = await getAuthToken('http://localhost:3001');

      const response = await fetch('http://localhost:3001/api/auth/refresh', {
         method: 'POST',
         headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
         }
      });

      if (response.ok) {
         const refreshData = await response.json();

         // Update the token in cookie
         await session.defaultSession.cookies.set({
            url: 'http://localhost:3001',
            name: 'jwtToken',
            value: refreshData.token,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            expirationDate: Math.floor(Date.now() / 1000) + 3600 // Current time + 1 hour
         });

         return {valid: true, user: refreshData.user};
      }
      return {valid: false};

   } catch (error) {
      console.error('Token verification failed:', error);
      return {valid: false, error: error instanceof Error ? error.message : 'Unknown error'};
   }
};

export const clearToken = async () => {
   try {
      await session.defaultSession.cookies.remove('http://localhost:3001', 'jwtToken');
      return {success: true};
   } catch (error) {
      console.error('Failed to clear token:', error);
      return {success: false, error: error instanceof Error ? error.message : 'Unknown error'};
   }
};
