import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import api from "@renderer/lib/api";
import {IUser} from "@src/types";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const response = await api.get<Omit<IUser, 'password'>[]>("users");
    console.log(response)
    return response.data;
  }
);

const initialState: {
  users: Omit<IUser, 'password'>[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string | null;
} = {
  users: [],
  status: "idle",
  error: "",
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        // action.payload is now properly typed as IUser[]
        state.status = "succeeded";
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? null;
      });
  },
});

export default usersSlice.reducer;
