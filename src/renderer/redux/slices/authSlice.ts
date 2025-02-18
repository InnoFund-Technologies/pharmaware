import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import api from "@renderer/lib/api";
import { IUser } from "@src/types";

interface AuthState {
  user: IUser | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

type loginReturnType = {
  message: string;
  token: string;
  user: IUser;
};

// Async Thunk for Signing In
export const signIn = createAsyncThunk(
  "auth/signIn",
  async (
    credentials: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const { user } = await api.post<loginReturnType>(
        "action",
        "auth/login",
        credentials
      );
      return user;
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
      .addCase(signIn.fulfilled, (state, action: PayloadAction<IUser>) => {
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

export const { signOut, resetErrors } = authSlice.actions;

export default authSlice.reducer;
