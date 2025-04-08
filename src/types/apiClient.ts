export interface ApiClient {
   get: (endpoint: string, data?: any) => Promise<Response>;
   post: (endpoint: string, data: any) => Promise<Response>;
   patch: (endpoint: string, data: any) => Promise<Response>;
   delete: (endpoint: string, data: any) => Promise<Response>;
   fetchFn: (input: RequestInfo, init?: RequestInit) => Promise<Response>;
}