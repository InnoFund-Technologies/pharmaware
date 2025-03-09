import {session} from "electron";

const cleanUrl = (baseUrl: string, url: string): string => {
   // Ensure baseUrl ends with a single slash and url starts without a slash
   const normalizedBaseUrl = baseUrl.replace(/\/+$/, ""); // Remove trailing slashes
   const normalizedUrl = url.replace(/^\/+/, ""); // Remove leading slashes

   // Combine baseUrl and url, then replace multiple slashes with a single slash
   return `${normalizedBaseUrl}/${normalizedUrl}`.replace(/\/+/g, "/");
};

export const fetchApi = async (_: unknown, url: string, options?: RequestInit) => {
   const baseUrl = `http://localhost:3001/api`;
   const fullUrl = cleanUrl(baseUrl, url);
   const [token] = await session.defaultSession.cookies.get({name: 'jwtToken'});
   const defaultHeaders = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token?.value}`
   }
   const headers = {...defaultHeaders, ...options?.headers};

   const fetchOptions: RequestInit = {
      method: options?.method || 'GET',
      headers,
      body: options?.body as string | null | undefined
   };

   try {
      const response = await fetch(fullUrl, fetchOptions);

      return response.json();
   } catch (error) {
      console.error('API request failed:', error);
      if (error instanceof Error)
         return {error: error.message || 'Request failed'};
   }
}