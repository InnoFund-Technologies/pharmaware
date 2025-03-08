import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IDrug} from "@src/types";
import api from "@lib/api";

export const fetchDrugs = createAsyncThunk(
    "drugs/fetchDrugs",
    async () => {
        try {
            const response = await api.get<IDrug[]>("drugs");
            if (response.data) {
                return response.data;
            }
            return []
        } catch (error) {
            console.log(error)
            return []
        }
    },
);

const initialState: {
    drugs: IDrug[] | [];
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    error?: string | null
} = {
    drugs: [],
    status: "idle",
    error: "",
};

const drugsSlice = createSlice({
    name: "drugs",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchDrugs.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchDrugs.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.drugs = action.payload;
            })
            .addCase(fetchDrugs.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message ?? null;
            });
    },
});

export default drugsSlice.reducer;
