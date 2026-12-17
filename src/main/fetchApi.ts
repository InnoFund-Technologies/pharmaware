import { getAuthToken } from "@main/getAuthToken";
import { refreshToken } from "@main/auth";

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

function buildOptions(token: string | null, options?: RequestInit): RequestInit {
   const defaultHeaders = {
      'Content-Type': 'application/json',
      ...(token ? {'Authorization': `Bearer ${token}`} : {})
   }

   return {
      method: options?.method || 'GET',
      headers: {...defaultHeaders, ...options?.headers},
      body: options?.body as string | null | undefined
   };
}

export default async function fetchApi(_: unknown, url: string, options?: RequestInit) {
   const baseUrl = `http://localhost:3000/api`;
   const fullUrl = cleanUrl(baseUrl, url);
   const send = async () => fetch(fullUrl, buildOptions(await getAuthToken(baseUrl), options));

   let response = await send();

   // The access token is short-lived: renew it once and try again
   if (response.status === 401 && (await refreshToken()).valid) {
      response = await send();
   }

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
