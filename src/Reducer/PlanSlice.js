import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../store/Api";

export const planList = createAsyncThunk(
    'planList',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/admin/plan/list`, user_input);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const planDetails = createAsyncThunk(
    'planDetails',
    async (planid, { rejectWithValue }) => {
        try {
            const response = await api.post(`/admin/plan-details`, planid);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const updatePlan = createAsyncThunk(
    'updatePlan',
    async (input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/admin/update-subscripiton-plans`, input);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const planStatus = createAsyncThunk(
    'planStatus',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/admin/plan/status`, user_input);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const createPlans = createAsyncThunk(
    'createPlans',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/admin/plan/create`, user_input);
            if (response?.data?.status_code === 201) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)


export const updatePlans = createAsyncThunk(
    'updatePlans',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/admin/plan/update`, user_input);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const tokenList = createAsyncThunk(
    'tokenList',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/admin/plan/token-list`, user_input);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const updateTokenPlans = createAsyncThunk(
    'updateTokenPlans',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/admin/plan/token-update`, user_input);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)




const initialState = {
    loading: false,
    error: false,
    message: "",
    planListData: {},
    planDetailsData: {},
    loadingUpdatePlan: false,
    updatePlanData: {},
    planStatusData: "",
    addPlanData: "",
    updatePlanDatas: {},
    listOfToken: [],
    updateTokenData: {},

}

const PlanSlice = createSlice(
    {
        name: "plan",
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder

                .addCase(planList.pending, (state) => {
                    state.loading = true
                })
                .addCase(planList.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.error = false
                    state.planListData = payload
                })
                .addCase(planList.rejected, (state, { payload }) => {
                    state.loading = false;
                    state.error = true;
                    state.message =
                        payload !== undefined && payload.message
                            ? payload.message
                            : 'Something went wrong. Try again later.';
                })

                .addCase(planDetails.pending, (state) => {
                    state.loading = true
                })
                .addCase(planDetails.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.error = false
                    state.planDetailsData = payload
                })
                .addCase(planDetails.rejected, (state, { payload }) => {
                    state.loading = false;
                    state.error = true;
                    state.message =
                        payload !== undefined && payload.message
                            ? payload.message
                            : 'Something went wrong. Try again later.';
                })
                .addCase(planStatus.pending, (state, { payload }) => {
                    state.loading = true
                })
                .addCase(planStatus.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.planStatusData = payload
                    state.error = false
                })
                .addCase(planStatus.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(createPlans.pending, (state) => {
                    state.loading = true
                })
                .addCase(createPlans.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.addPlanData = payload
                    state.error = false
                })
                .addCase(createPlans.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(updatePlans?.pending, (state) => {
                    state.loading = true
                })
                .addCase(updatePlans?.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.updatePlanDatas = payload
                    state.error = false
                })
                .addCase(updatePlans.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(tokenList.pending, (state) => {
                    state.loading = true
                })
                .addCase(tokenList.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.listOfToken = payload
                    state.error = false
                })
                .addCase(tokenList.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })
                .addCase(updateTokenPlans.pending, (state) => {
                    state.loading = true
                })
                .addCase(updateTokenPlans.fulfilled, (state, { payload }) => {
                    state.loading = false
                    state.updateTokenData = payload
                    state.error = false
                })
                .addCase(updateTokenPlans.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload
                })



        }
    }
)
export default PlanSlice.reducer;