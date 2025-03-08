import {ApiClient, ApiResponse} from "@src/types";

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
const handleResponse = async <T>(endpoint: string, options: {
    method: 'POST' | "PATCH" | "GET" | 'DELETE';
    data?: Record<string, unknown>;
}): Promise<ApiResponse<T>> => {
    try {
        const isGetRequest = options.method === 'GET';
        const url = isGetRequest && options.data && Object.keys(options.data).length > 0
            ? `${endpoint}?${toQueryString(options.data)}`
            : endpoint;

        const response = await window.electron.fetch(url, {
            method: options.method,
            ...(isGetRequest ? {} : {body: JSON.stringify(options.data)})
        });

        console.log(
            'url: ', url, '\n',
            'response: ', response, '\n',
            'options: ', options, '\n',
        )

        return {
            data: response as unknown as T,
            success: true
        };
    } catch (error) {
        return {
            data: null,
            error: error,
            success: false
        };
    }
};

const api: ApiClient = {
    get: async function <T>(endpoint: string, data: Record<string, unknown> = {}) {
        return handleResponse<T>(endpoint, {method: 'GET', data})
    },

    post: async function <T>(endpoint: string, data: Record<string, unknown> = {}) {
        return handleResponse<T>(endpoint, {method: 'POST', data})
    },

    delete: async function <T>(endpoint: string, data: Record<string, unknown> = {}) {
        return handleResponse<T>(endpoint, {method: 'DELETE', data})
    },

    patch: async function <T>(endpoint: string, data: Record<string, unknown> = {}) {
        return handleResponse<T>(endpoint, {method: 'PATCH', data})
    },
};

export default api;
