import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import api from "@renderer/lib/api";
import {ISafeUser} from "@src/types";
import {loadingState} from "@redux/types";

export const fetchUsers = createAsyncThunk(
   "users/fetchUsers",
   async () => {
      const response = await api.get("users");
      return response.json()
   }
);

// Works before sign-in, unlike fetchUsers
export const fetchSignInOptions = createAsyncThunk(
   "users/fetchSignInOptions",
   async () => {
      const response = await api.get("auth/sign-in-options");
      return response.json()
   }
);

const initialState: {
   users: ISafeUser[] | [];
   status: loadingState;
   error?: string | null;
} = {
   users: [],
   status: loadingState.idle,
   error: "",
};

const usersSlice = createSlice({
   name: "users",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchUsers.pending, (state) => {
            state.status = loadingState.loading;
         })
         .addCase(fetchUsers.fulfilled, (state, action) => {
            // action.payload is now properly typed as IUser[]
            state.status = loadingState.succeeded;
            state.users = action.payload as unknown as ISafeUser[];
         })
         .addCase(fetchUsers.rejected, (state, action) => {
            state.status = loadingState.failed;
            state.error = action.error.message ?? null;
         })
         .addCase(fetchSignInOptions.fulfilled, (state, action) => {
            state.users = action.payload as unknown as ISafeUser[];
         });
   },
});

export default usersSlice.reducer;
