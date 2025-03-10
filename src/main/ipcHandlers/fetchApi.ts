import { getAuthToken } from "@main/ipcHandlers/getAuthToken";

const cleanUrl = (baseUrl: string, url: string): string => {
   // Ensure baseUrl ends with a single slash and url starts without a slash
   const normalizedBaseUrl = baseUrl.replace(/\/+$/, ""); // Remove trailing slashes
   const normalizedUrl = url.replace(/^\/+/, ""); // Remove leading slashes

   // Combine baseUrl and url, then replace multiple slashes with a single slash
   return `${normalizedBaseUrl}/${normalizedUrl}`.replace(/\/+/g, "/");
};

// Helper function to convert Headers to a plain object
function headersToPlainObject(headers: Headers): Record<string, string> {
   const headersObj: Record<string, string> = {};
   headers.forEach((value, key) => {
      headersObj[key] = value;
   });
   return headersObj;
}

export default async function fetchApi(_: unknown, url: string, options?: RequestInit) {
   const baseUrl = `http://localhost:3001/api`;
   const fullUrl = cleanUrl(baseUrl, url);
   const token = await getAuthToken(baseUrl);

   const defaultHeaders = {
      'Content-Type': 'application/json',
      ...(token ? {'Authorization': `Bearer ${token}`} : {})
   }
   const headers = {...defaultHeaders, ...options?.headers};

   const fetchOptions: RequestInit = {
      method: options?.method || 'GET',
      headers,
      body: options?.body as string | null | undefined
   };

   const response = await fetch(fullUrl, fetchOptions);

   // Return response data in a format that can be serialized through IPC
   return {
      ok: response.ok,
      status: response.status,
      statusText: response.statusText,
      headers: headersToPlainObject(response.headers),
      // Pre-parse the body data so it can be transferred through IPC
      data: response.headers.get('content-type')?.includes('application/json')
         ? await response.json()
         : await response.text(),
   };
}