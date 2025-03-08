import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {ISafeUser} from "@src/types";

interface AuthState {
    user: ISafeUser | null;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    user: null,
    loading: false,
    error: null,
};

// Async Thunk for Signing In
export const signIn = createAsyncThunk(
    "auth/signIn",
    async (
        credentials: { email: string; password: string },
        {rejectWithValue}
    ) => {
        try {
            const response = await window.electron.login(credentials)

            if ('user' in response) {
                return response.user;
            }
            return null
        } catch (err) {
            const errorMessage =
                err instanceof Error ? err.message : "An error occurred";
            return rejectWithValue(errorMessage);
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        signOut(state) {
            state.user = null;
            state.error = null;
        },
        resetErrors(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Handle the `pending` state of the `signIn` thunk
            .addCase(signIn.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            // Handle the `fulfilled` state of the `signIn` thunk
            .addCase(signIn.fulfilled, (state, action) => {
                state.user = action.payload;
                state.loading = false;
            })
            // Handle the `rejected` state of the `signIn` thunk
            .addCase(signIn.rejected, (state, action) => {
                state.error = action.payload as string;
                state.loading = false;
            });
    },
});

export const {signOut, resetErrors} = authSlice.actions;

export default authSlice.reducer;
