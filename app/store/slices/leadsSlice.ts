import { LeadsApi } from "@/app/services/api/leadsApi";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface LeadState {
  leads: any[];
  loading: boolean;
  error: string | null;
}

const initialState: LeadState = {
  leads: [],
  loading: false,
  error: null,
};

// ===== GET Leads =====
export const getLeads = createAsyncThunk(
  "leads/getLeads",
  async (_, { rejectWithValue }) => {
    try {
      const res = await LeadsApi.getLeads();
      return res.data;
    } catch (err: any) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to fetch leads"
      );
    }
  }
);

// ===== CREATE Lead =====
export const createLead = createAsyncThunk(
  "leads/createLead",
  async (data: any, { rejectWithValue }) => {
    try {
      const res = await LeadsApi.createLead(data);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to create lead"
      );
    }
  }
);

const leadsSlice = createSlice({
  name: "leads",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // ===== GET Leads =====
      .addCase(getLeads.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLeads.fulfilled, (state, action) => {
        state.loading = false;
        state.leads = action.payload?.data || action.payload;
      })
      .addCase(getLeads.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ===== CREATE Lead =====
      .addCase(createLead.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createLead.fulfilled, (state, action) => {
        state.loading = false;
        state.leads.unshift(action.payload?.data || action.payload);
      })
      .addCase(createLead.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default leadsSlice.reducer;
