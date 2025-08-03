import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../store/Api";
import errorHandler from "../store/ErrorHandler";

export const resetPassWord = createAsyncThunk(
    'resetPassWord',
    async (userInput, { rejectWithValue }) => {
        try {
            const response = await api.post(`admin/reset-password`, userInput);
            if (response?.data?.status_code === 200) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.response);

            }
        } catch (err) {
            let errors = errorHandler(err?.response?.data);
            return rejectWithValue(errors);
        }

    }
)
const initialState = {
    loading: false,
    error: null,
    passwordReset: ""
}
const ResetPasswordSlice = createSlice(
    {
        name: "resetPasswords",
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(resetPassWord.pending, (state) => {
                    state.loading = true
                })
                .addCase(resetPassWord.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.error = null
                    state.passwordReset = payload
                })
                .addCase(resetPassWord.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
        }
    }
)
export default ResetPasswordSlice.reducer