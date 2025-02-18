import {IUser} from "@src/types";

interface LoginCredentials {
    username: string;
    password: string;
}

interface LoginResponse {
    token: string;
    user: IUser;
}

export const authApi = {
    async login(credentials: LoginCredentials): Promise<LoginResponse> {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            // Convert HTTP errors into JavaScript errors
            const error = await response.json();
            throw new Error(error.message || 'Login failed');
        }

        return response.json();
    },

    // Protected route example
    async getCurrentUser(): Promise<IUser> {
        const token = localStorage.getItem('token');

        const response = await fetch('/api/users/me', {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch user');
        }

        return response.json();
    }
};