import { ApiClient } from "@src/types/apiClient";

// Helper function to convert data object to query string
const toQueryString = (data: Record<string, unknown>): string => {
   const params = new URLSearchParams();
   Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
         params.append(key, String(value));
      }
   });
   return params.toString();
};

// Helper function to handle API responses consistently
const handleResponse = async (endpoint: string, options: {
   method: 'POST' | "PATCH" | "GET" | 'DELETE';
   data?: Record<string, unknown>;
}): Promise<Response> => {
   const isGetRequest = options.method === 'GET';
   const url = isGetRequest && options.data && Object.keys(options.data).length > 0
      ? `${endpoint}?${toQueryString(options.data)}`
      : endpoint;

   const response = await window.electron.fetch(url, {
      method: options.method,
      ...(isGetRequest ? {} : { body: JSON.stringify(options.data) })
   });

   if (!response.ok) {
      throw await response.json();
   }

   return response;
};

const api: ApiClient = {
   get: async function (endpoint: string, data: Record<string, unknown> = {}) {
      return handleResponse(endpoint, { method: 'GET', data })
   },

   post: async function (endpoint: string, data: Record<string, unknown> = {}) {
      return handleResponse(endpoint, { method: 'POST', data })
   },

   delete: async function (endpoint: string, data: Record<string, unknown> = {}) {
      return handleResponse(endpoint, { method: 'DELETE', data })
   },

   patch: async function (endpoint: string, data: Record<string, unknown> = {}) {
      return handleResponse(endpoint, { method: 'PATCH', data })
   },
   fetchFn: async (input: RequestInfo, init?: RequestInit): Promise<Response> => {
      // Extract the URL from input (which can be a string or Request object)
      const url = typeof input === 'string' ? input : input.url;

      try {
         // Use your electron fetch function
         const response = await window.electron.fetch(url, init);
         const data = response.json()
         // Create a fetch-compatible response object
         return {
            ok: response.ok,
            status: response.status,
            statusText: response.statusText || '',
            headers: new Headers(response.headers || {}),
            // Add the json method that returns the pre-parsed data
            json: () => Promise.resolve(data),

         } as Response;
      } catch (error) {
         // Create a Response representing a network error
         throw new Error(`Network error: ${error}`);
      }
   }
};

export default api;
