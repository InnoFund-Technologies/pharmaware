import { ApiClient } from "@src/types";

// Helper function to handle API responses consistently
const handleResponse = async <T>(promise: Promise<unknown>): Promise<T> => {
  try {
    const response = await promise;

    // Add runtime type checking for better error messages
    if (response === undefined) {
      throw new Error("Received undefined response from server");
    }

    // If the response is already the expected type, return it
    if (Array.isArray(response) || typeof response === "object") {
      return response as unknown as T;
    }

    throw new Error(`Unexpected response format: ${typeof response}`);
  } catch (error) {
    // Convert all errors to a consistent format
    if (error instanceof Error) {
      console.error(error);
      throw new Error(`API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred");
  }
};

const api: ApiClient = {
  // GET request - can fetch either a list or a single item
  get: async <T>(endpoint: string, id?: string): Promise<T> => {
    const url = id ? `${endpoint}/${id}` : endpoint;
    return handleResponse<T>(window.electron.fetch(`read-${url}`));
  },

  // POST request - creates a new resource
  post: async <T>(
    method: "create" | "read" | "update" | "delete" | "action",
    endpoint: string,
    data: Record<string, unknown>
  ): Promise<T> => {
    return handleResponse<T>(
      window.electron.fetch(`${method}-${endpoint}`, data)
    );
  },

  // PATCH request - updates an existing resource
  patch: async <T>(
    endpoint: string,
    data: Record<string, unknown>
  ): Promise<T> => {
    if (!data.id) {
      throw new Error("ID is required for update operations");
    }
    return handleResponse<T>(window.electron.fetch(`update-${endpoint}`, data));
  },

  // DELETE request - removes a resource
  delete: async <T>(endpoint: string, id: string): Promise<T> => {
    if (!id) {
      throw new Error("ID is required for delete operations");
    }
    return handleResponse<T>(
      window.electron.fetch(`delete-${endpoint}`, { id })
    );
  },
};

export default api;
