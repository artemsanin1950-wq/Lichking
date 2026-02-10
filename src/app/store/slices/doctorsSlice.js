import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchDoctors, fetchDoctor } from '../../../shared/api/doctors'

export const loadDoctors = createAsyncThunk(
  'doctors/loadDoctors',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchDoctors()
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const loadDoctorById = createAsyncThunk(
  'doctors/loadDoctorById',
  async (doctorId, { rejectWithValue }) => {
    try {
      const data = await fetchDoctor(doctorId)
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  items: [],
  selectedDoctor: null,
  loading: false,
  error: null,
}

const doctorsSlice = createSlice({
  name: 'doctors',
  initialState,
  reducers: {
    setSelectedDoctor: (state, action) => {
      state.selectedDoctor = action.payload
    },
    clearSelectedDoctor: (state) => {
      state.selectedDoctor = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadDoctors.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadDoctors.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(loadDoctors.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(loadDoctorById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadDoctorById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedDoctor = action.payload
      })
      .addCase(loadDoctorById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const {
  setSelectedDoctor,
  clearSelectedDoctor,
  clearError,
} = doctorsSlice.actions

export default doctorsSlice.reducer


